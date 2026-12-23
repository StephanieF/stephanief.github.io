---
title: "Drupal 10 to 11 and 12 Upgrades"
description: "Drupal 10 no longer gets security fixes. I plan and carry out upgrades to Drupal 11, and to Drupal 12 for sites that are ready, for nonprofits and healthcare teams."
breadcrumb: Drupal upgrades
head:
  - - script
    - type: application/ld+json
    - |
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": "https://www.stephanie.codes/drupal-upgrades.html#webpage",
            "url": "https://www.stephanie.codes/drupal-upgrades.html",
            "name": "Drupal 10 to 11 and 12 Upgrades",
            "description": "Drupal 10 no longer gets security fixes. I plan and carry out upgrades to Drupal 11, and to Drupal 12 for sites that are ready, for nonprofits and healthcare teams.",
            "isPartOf": { "@id": "https://www.stephanie.codes/#website" },
            "mainEntity": { "@id": "https://www.stephanie.codes/drupal-upgrades.html#service" }
          },
          {
            "@type": "Service",
            "@id": "https://www.stephanie.codes/drupal-upgrades.html#service",
            "name": "Drupal 10 to 11 and 12 upgrades",
            "serviceType": "Drupal upgrade and migration",
            "description": "Planning and carrying out upgrades from Drupal 7 and Drupal 10 to Drupal 11, and to Drupal 12 for sites that are ready.",
            "url": "https://www.stephanie.codes/drupal-upgrades.html",
            "provider": { "@id": "https://www.stephanie.codes/#person" }
          }
        ]
      }
---

# Drupal 10 to Drupal 11 and 12 upgrades

Drupal 10 reached its end of life in December 2026. Your site will keep running, but Drupal 10 no longer gets security fixes, so each new problem that's found stays open.

I'm a Drupal expert and contributor. I've been part of the Drupal community for more than 16 years, and I [maintain modules on Drupal.org](https://www.drupal.org/u/stephaniefuda). I plan and carry out upgrades to a supported version of Drupal for nonprofits, healthcare organizations and commercial teams, and for the agencies that serve them. [Ask about your upgrade](/contact.html).

## Which version should you move to?

| If you have | Move to | Why |
| --- | --- | --- |
| Drupal 10 | Drupal 11 now, then Drupal 12 when you're ready | You can't go straight from 10 to 12. Drupal 11 is supported until December 2028. |
| Drupal 11 | Drupal 12, if your modules and hosting are ready | Drupal 12 is supported until December 2030. |
| Drupal 7 | Drupal 11, then Drupal 12 | This is a migration to a new site. Drupal's own tools for moving from Drupal 7 stop at Drupal 11. |
| Plans for a new site | Drupal 12, in most cases | You start on the newest version and put off the next major upgrade. |

## Is your site a candidate for Drupal 12?

Drupal 12 was released in December 2026, and it's ready for live sites. Yours may be a good candidate if:

- it already runs Drupal 11 and can be updated to version 11.5, which Drupal 12 requires as a starting point
- the modules and theme it depends on have versions that work with Drupal 12
- its custom code doesn't use anything Drupal 12 removed
- your hosting offers PHP 8.5

If some of these aren't true yet, Drupal 11 is a sound place to be. It's supported until December 2028, which leaves time to prepare. New Drupal features will only be added to version 12, so it's still worth planning for.

As a Drupal contributor, I've already tested Drupal 12. I'll tell you whether your site is ready for it and, if it isn't, exactly what has to change first.

## What makes an upgrade harder

- **Modules with no new version.** Each one has to be replaced, updated or removed.
- **Custom code.** Older code may depend on features that newer versions of Drupal no longer have.
- **Features that left Drupal itself.** Each major version drops some built-in modules. Drupal 12, for example, no longer includes the Contact module.
- **Hosting.** Drupal 12 needs PHP 8.5, and a hosting change can take longer to arrange than the code.

## How I run an upgrade

1. **Review.** I start with your contributed (add-on) modules and custom code, because each one has to work with the new version. Then I look at your theme and hosting, and tell you what's ready and what isn't.
2. **Plan.** You get a written plan with the version I recommend, the reason for it, and the decisions I need from you.
3. **Upgrade and test.** The work happens on a copy of your site, with test runs before launch day.
4. **Launch.** We agree on a time when editors pause their changes, so nothing gets lost in the switch. I take a full backup, then launch when your site is quietest.
5. **Hand over.** I leave documentation behind so your team can run the site and prepare for the next version.

## Common questions

### Is my Drupal 10 site unsafe right now?

It didn't become unsafe overnight. The risk builds over time, because security problems found in Drupal from now on won't be fixed in version 10. If your site handles donations, accounts or health information, I'd plan the upgrade now.

### Should I wait and go straight to Drupal 12?

Not from Drupal 10. You have to go through Drupal 11 either way, so waiting adds risk without saving a step.

### Can you work with our agency or in-house team?

Yes. I can lead the upgrade, work alongside your developers, or do the work under your agency's name.

## Find out where your site stands

Tell me which version of Drupal you're on and what your site does, and I'll tell you what I'd look at first. [Get in touch](/contact.html), or see [my other services](/services.html).
