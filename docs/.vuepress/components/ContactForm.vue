<script setup>
// Contact form for /contact.html.
// Posts to /api/contact, a Cloudflare Worker (workers/contact/) that checks
// the Turnstile token and then saves the message to ClickUp.
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

// Turnstile site keys are public. On localhost, Cloudflare's test key
// always passes, so the form can be tried with `npm run dev`.
const SITE_KEY = '0x4AAAAAAG8-gWkqzJ9x4WG9'
const TEST_SITE_KEY = '1x00000000000000000000AA'
const SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'

const topics = [
  { value: 'role', label: 'Hiring for an architecture or technical leadership role' },
  { value: 'project', label: 'A project or agency partnership' },
  { value: 'other', label: 'Something else' },
]

const form = ref({ topic: '', name: '', email: '', organization: '', phone: '', callTime: '', message: '' })
const wantsCall = computed(() => form.value.phone.trim() !== '')
const state = ref('idle') // idle | sending | sent | error
const errorMessage = ref('')
const widgetEl = ref(null)
let widgetId = null
let token = ''

function loadTurnstile() {
  if (window.turnstile) return Promise.resolve(window.turnstile)
  return new Promise((resolve, reject) => {
    let script = document.querySelector(`script[src="${SCRIPT_SRC}"]`)
    if (!script) {
      script = document.createElement('script')
      script.src = SCRIPT_SRC
      script.async = true
      document.head.appendChild(script)
    }
    script.addEventListener('load', () => resolve(window.turnstile))
    script.addEventListener('error', reject)
  })
}

onMounted(async () => {
  const local = ['localhost', '127.0.0.1'].includes(window.location.hostname)
  try {
    const turnstile = await loadTurnstile()
    if (!widgetEl.value) return // left the page while the script loaded
    widgetId = turnstile.render(widgetEl.value, {
      sitekey: local ? TEST_SITE_KEY : SITE_KEY,
      action: 'contact',
      callback: (value) => { token = value },
      'expired-callback': () => { token = '' },
      'error-callback': () => { token = '' },
    })
  } catch {
    state.value = 'error'
    errorMessage.value = 'The spam check couldn’t load. Please refresh the page, or message me on LinkedIn.'
  }
})

onBeforeUnmount(() => {
  if (widgetId !== null && window.turnstile) window.turnstile.remove(widgetId)
})

async function submit() {
  if (!token) {
    state.value = 'error'
    errorMessage.value = 'Please wait for the spam check to finish, then send again.'
    return
  }

  state.value = 'sending'
  errorMessage.value = ''
  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form.value,
        // Hidden without a phone number, so don't send a leftover value.
        callTime: wantsCall.value ? form.value.callTime : '',
        token,
      }),
    })
    const result = await response.json().catch(() => null)
    if (!response.ok || !result?.success) throw new Error(result?.error || response.status)
    // The form (and the widget's element) goes away on success.
    window.turnstile?.remove(widgetId)
    widgetId = null
    state.value = 'sent'
  } catch {
    state.value = 'error'
    errorMessage.value = 'Your message didn’t go through. Please try again, or message me on LinkedIn.'
  } finally {
    // Each token works once, so get a fresh one for any retry.
    token = ''
    if (state.value !== 'sent' && widgetId !== null) window.turnstile?.reset(widgetId)
  }
}
</script>

<template>
  <div class="contact-form">
    <div v-if="state === 'sent'" class="contact-form__done" role="status">
      <p class="contact-form__done-title">Thanks for getting in touch.</p>
      <p>Your message is on its way. I’ll {{ wantsCall ? 'call you or reply by email' : 'reply by email' }}.</p>
    </div>

    <form v-else @submit.prevent="submit">
      <label for="cf-topic">What can I help with?</label>
      <select id="cf-topic" v-model="form.topic" required>
        <option value="" disabled>Choose one</option>
        <option v-for="topic in topics" :key="topic.value" :value="topic.value">
          {{ topic.label }}
        </option>
      </select>

      <label for="cf-name">Your name</label>
      <input id="cf-name" v-model="form.name" type="text" autocomplete="name" maxlength="200" required>

      <label for="cf-email">Your email</label>
      <input id="cf-email" v-model="form.email" type="email" autocomplete="email" maxlength="254" required>

      <label for="cf-organization">Organization <span class="contact-form__optional">(optional)</span></label>
      <input id="cf-organization" v-model="form.organization" type="text" autocomplete="organization" maxlength="200">

      <label for="cf-phone">Phone <span class="contact-form__optional">(optional)</span></label>
      <p id="cf-phone-hint" class="contact-form__hint">Leave a number if you’d like me to call you.</p>
      <input id="cf-phone" v-model="form.phone" type="tel" autocomplete="tel" maxlength="50" aria-describedby="cf-phone-hint">

      <template v-if="wantsCall">
        <label for="cf-call-time">Best time to call <span class="contact-form__optional">(optional)</span></label>
        <p id="cf-call-time-hint" class="contact-form__hint">Please include your time zone, like “weekday mornings, Eastern”.</p>
        <input id="cf-call-time" v-model="form.callTime" type="text" maxlength="200" aria-describedby="cf-call-time-hint">
      </template>

      <label for="cf-message">Message</label>
      <textarea id="cf-message" v-model="form.message" rows="7" maxlength="5000" required></textarea>

      <div ref="widgetEl" class="contact-form__turnstile"></div>

      <p v-if="state === 'error'" class="contact-form__error" role="alert">{{ errorMessage }}</p>

      <button type="submit" :disabled="state === 'sending'">
        {{ state === 'sending' ? 'Sending…' : 'Send message' }}
      </button>
    </form>
  </div>
</template>

<style scoped>
.contact-form {
  max-width: 36rem;
  margin: 1.5rem 0 2rem;
}

form {
  display: flex;
  flex-direction: column;
}

label {
  margin: 1rem 0 0.35rem;
  font-weight: 600;
}

label:first-child {
  margin-top: 0;
}

.contact-form__optional {
  font-weight: 400;
  color: var(--vp-c-text-mute);
}

.contact-form__hint {
  margin: 0 0 0.35rem;
  font-size: 0.9rem;
  color: var(--vp-c-text-mute);
}

input,
select,
textarea {
  width: 100%;
  box-sizing: border-box;
  padding: 0.6rem 0.75rem;
  border: 1px solid var(--vp-c-border-hard);
  border-radius: 6px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text);
  font: inherit;
}

textarea {
  resize: vertical;
}

input:focus,
select:focus,
textarea:focus {
  outline: 2px solid var(--vp-c-accent);
  outline-offset: 1px;
  border-color: var(--vp-c-accent);
}

.contact-form__turnstile {
  margin-top: 1.25rem;
  min-height: 65px;
}

.contact-form__error {
  margin: 0.75rem 0 0;
  color: var(--vp-c-red-text);
}

button {
  align-self: flex-start;
  margin-top: 1rem;
  padding: 0.65rem 1.4rem;
  border: 0;
  border-radius: 6px;
  background: var(--vp-c-accent-bg);
  color: var(--vp-c-accent-text);
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}

button:hover {
  background: var(--vp-c-accent-hover);
}

button:disabled {
  opacity: 0.6;
  cursor: wait;
}

.contact-form__done {
  padding: 1.25rem 1.5rem;
  border: 1px solid var(--vp-c-accent);
  border-radius: 8px;
  background: var(--vp-c-accent-soft);
}

.contact-form__done p {
  margin: 0;
}

.contact-form__done-title {
  margin-bottom: 0.35rem !important;
  font-weight: 600;
}
</style>
