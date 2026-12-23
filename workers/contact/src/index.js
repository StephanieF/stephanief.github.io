/**
 * Contact form Worker for www.stephanie.codes (route: /api/contact)
 *
 * 1. Verifies the Cloudflare Turnstile token with siteverify.
 * 2. Checks the fields.
 * 3. Creates a task in the ClickUp list. The task is left unassigned on
 *    purpose: a ClickUp automation assigns it, and that assignment is what
 *    sends the notification (ClickUp doesn't notify you of your own actions,
 *    and this Worker acts as you). If ClickUp refuses the custom fields, the
 *    task is saved without them; the description has all the details.
 *
 * Secrets: TURNSTILE_SECRET, CLICKUP_TOKEN
 * Vars:    TURNSTILE_HOSTNAMES, CLICKUP_LIST_ID (see wrangler.toml)
 */

const TURNSTILE_ACTION = 'contact'

// Custom fields on the "Contact form submissions" list
const FIELD_TOPIC = '4d10f808-7280-4ea7-af91-f098ff701050' // "What can I help with?"
const FIELD_EMAIL = 'bbe8cb68-0ae3-4256-b0c6-55a9d1587f54'
const FIELD_ORGANIZATION = 'd2aa8c5e-98a1-4b52-aabc-ce89ec75accb'

// Form value -> dropdown option in ClickUp
const TOPICS = {
  role: '2ac0f1b6-bbe3-4db2-94a0-2cb4ab8b17dd', // Hiring for an architecture or technical leadership role
  project: '88c0c5d1-3629-4de1-b8da-70d0c1bdd63a', // A project or agency partnership
  other: '359bd659-e260-47a8-8e31-6c8fbb20989e', // Something else
}

// The same choices in words, for the task description
const TOPIC_LABELS = {
  role: 'Hiring for an architecture or technical leadership role',
  project: 'A project or agency partnership',
  other: 'Something else',
}

const MAX_BODY_BYTES = 20_000
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default {
  async fetch(request, env) {
    if (request.method !== 'POST') {
      return json({ error: 'Method not allowed' }, 405, { Allow: 'POST' })
    }

    const raw = await request.text()
    if (raw.length > MAX_BODY_BYTES) {
      return json({ error: 'Message too long' }, 413)
    }

    let body
    try {
      body = JSON.parse(raw)
    } catch {
      return json({ error: 'Invalid request' }, 400)
    }

    // Turnstile first: nothing else runs for unverified requests.
    const verified = await verifyTurnstile(body?.token, request, env)
    if (!verified) {
      return json({ error: 'Verification failed' }, 403)
    }

    const name = clean(body.name, 200)
    const email = clean(body.email, 254)
    const organization = clean(body.organization, 200)
    const phone = clean(body.phone, 50)
    const callTime = clean(body.callTime, 200)
    const topic = TOPICS[body.topic]
    const message = clean(body.message, 5000, true)

    if (!name || !email || !topic || !message) {
      return json({ error: 'Missing required fields' }, 422)
    }
    if (!EMAIL_PATTERN.test(email)) {
      return json({ error: 'Invalid email' }, 422)
    }

    const task = {
      name: organization ? `${name} (${organization})` : name,
      description: [
        message,
        '',
        `What can I help with? ${TOPIC_LABELS[body.topic]}`,
        `Email: ${email}`,
        `Organization: ${organization || '-'}`,
        // Kept out of custom fields: ClickUp's free plan caps how often those can be set.
        `Phone: ${phone || '-'}`,
        `Best time to call: ${callTime || '-'}`,
        '',
        'Sent from the Contact page on www.stephanie.codes',
      ].join('\n'),
      custom_fields: [
        { id: FIELD_TOPIC, value: topic },
        { id: FIELD_EMAIL, value: email },
        ...(organization ? [{ id: FIELD_ORGANIZATION, value: organization }] : []),
      ],
    }

    try {
      let response = await createTask(task, env)
      if (!response.ok) {
        // ClickUp's free plan has a lifetime cap on custom field uses. Once
        // it's reached, tasks that set them can be refused, so save the
        // message without them rather than lose it.
        console.error('ClickUp returned', response.status, await response.text(), '- retrying without custom fields')
        const { custom_fields, ...plainTask } = task
        response = await createTask(plainTask, env)
      }
      if (!response.ok) {
        console.error('ClickUp returned', response.status, await response.text())
        return json({ error: 'Could not save the message' }, 502)
      }
    } catch (err) {
      console.error('ClickUp request failed:', err)
      return json({ error: 'Could not save the message' }, 502)
    }

    return json({ success: true })
  },
}

function createTask(task, env) {
  return fetch(`https://api.clickup.com/api/v2/list/${env.CLICKUP_LIST_ID}/task`, {
    method: 'POST',
    headers: {
      Authorization: env.CLICKUP_TOKEN,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(task),
    signal: AbortSignal.timeout(10_000),
  })
}

async function verifyTurnstile(token, request, env) {
  const hostnames = new Set(
    (env.TURNSTILE_HOSTNAMES ?? '')
      .split(',')
      .map((hostname) => hostname.trim())
      .filter(Boolean),
  )

  if (
    typeof token !== 'string' ||
    token.length === 0 ||
    token.length > 2048 ||
    hostnames.size === 0 ||
    !env.TURNSTILE_SECRET
  ) {
    return false
  }

  let result
  try {
    const response = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          secret: env.TURNSTILE_SECRET,
          response: token,
          remoteip: request.headers.get('CF-Connecting-IP') ?? '',
        }),
        signal: AbortSignal.timeout(10_000),
      },
    )
    if (!response.ok) throw new Error(`siteverify ${response.status}`)
    result = await response.json()
  } catch (err) {
    // Network error, non-2xx or bad JSON from siteverify: fail closed.
    console.error('Turnstile siteverify failed:', err)
    return false
  }

  return (
    result.success === true &&
    result.action === TURNSTILE_ACTION &&
    hostnames.has(result.hostname)
  )
}

// Trim a string field and cap its length. Anything else becomes ''.
function clean(value, maxLength, multiline = false) {
  if (typeof value !== 'string') return ''
  const text = multiline ? value.trim() : value.replace(/\s+/g, ' ').trim()
  return text.slice(0, maxLength)
}

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...headers },
  })
}
