---
title: "Work: Open-Source Projects and Experiments"
description: "Open-source side projects and experiments by Stephanie Fuda, built to try out new tools and ideas."
breadcrumb: Work
# CASE STUDIES HIDDEN until the details are ready. To bring them back:
#   1. Swap the title and description above for these two:
# title: "Work: Case Studies in Web Platform Architecture, Drupal Development and Performance"
# description: "Case studies in web platform architecture, Drupal development, CMS migrations, APIs and performance, plus open-source side projects by Stephanie Fuda."
#   2. Put these three items back at the top of itemListElement below, renumber
#      the side projects 4 to 8, and set "name" to "Work: case studies and side projects":
# { "@type": "ListItem", "position": 1, "item": { "@type": "CreativeWork", "name": "Cutting server costs and technical debt for a specialty publisher", "about": "Web performance and refactoring", "author": { "@id": "https://www.stephanie.codes/#person" } } },
# { "@type": "ListItem", "position": 2, "item": { "@type": "CreativeWork", "name": "A full-stack web platform for a financial services company", "about": "Full-stack web development and release management", "author": { "@id": "https://www.stephanie.codes/#person" } } },
# { "@type": "ListItem", "position": 3, "item": { "@type": "CreativeWork", "name": "Drupal platforms, migrations and APIs for nonprofit and commercial clients", "about": "Drupal architecture, data migration and API development", "author": { "@id": "https://www.stephanie.codes/#person" } } },
#   3. Remove the comment markers around the case studies in the page content.
#   4. Restore the links to this page in index.md (main button) and services.md (last line).
#   5. Mention the case studies again in README.md (Content Strategy, Project Structure, Key Pages).
head:
  - - script
    - type: application/ld+json
    - |
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "@id": "https://www.stephanie.codes/projects.html#webpage",
        "name": "Work: open-source side projects",
        "url": "https://www.stephanie.codes/projects.html",
        "isPartOf": { "@id": "https://www.stephanie.codes/#website" },
        "author": { "@id": "https://www.stephanie.codes/#person" },
        "mainEntity": {
          "@type": "ItemList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "item": { "@type": "SoftwareSourceCode", "name": "Donkey Kong (Atari 2600)", "codeRepository": "https://github.com/StephanieF/DonkeyKong", "author": { "@id": "https://www.stephanie.codes/#person" } } },
            { "@type": "ListItem", "position": 2, "item": { "@type": "SoftwareSourceCode", "name": "Pac-Man (Atari 2600)", "codeRepository": "https://github.com/StephanieF/Pac-Man", "author": { "@id": "https://www.stephanie.codes/#person" } } },
            { "@type": "ListItem", "position": 3, "item": { "@type": "SoftwareSourceCode", "name": "Blackjack (Atari 2600)", "codeRepository": "https://github.com/StephanieF/Blackjack", "author": { "@id": "https://www.stephanie.codes/#person" } } },
            { "@type": "ListItem", "position": 4, "item": { "@type": "SoftwareSourceCode", "name": "Synthwave Ipsum", "codeRepository": "https://github.com/StephanieF/synthwave-lorem", "author": { "@id": "https://www.stephanie.codes/#person" } } },
            { "@type": "ListItem", "position": 5, "item": { "@type": "SoftwareSourceCode", "name": "VSCode PHP through Docker", "codeRepository": "https://github.com/StephanieF/vscode-php", "author": { "@id": "https://www.stephanie.codes/#person" } } }
          ]
        }
      }
---

# Work

<!-- CASE STUDIES HIDDEN: remove this line and the matching end line to show them.

A few projects that show how I work: the problem, what I built, and what changed. Client names stay private, so each one is described by the type of organization. After the case studies you'll find the Lab, where I build things to try out new tools.

## Case studies

### Cutting server costs and technical debt for a specialty publisher

- **Organization:** a specialty magazine and book publisher.
- **The problem:** [PLACEHOLDER: what was slow, costly or hard to change on the site].
- **What I built:** [PLACEHOLDER: the code and infrastructure changes you made].
- **What changed:** server CPU costs dropped by 40% and technical debt by 30%.

### A full-stack web platform for a financial services company

- **Organization:** a large financial services company.
- **The problem:** [PLACEHOLDER: what the platform needed to do, or what wasn't working].
- **What I built:** full-stack web solutions, from databases and services to the user interface, and I led development and release cycles from start to finish.
- **What changed:** the platform served more than 600,000 page views a month. [PLACEHOLDER: any other result you can share].

### Drupal platforms, migrations and APIs for nonprofit and commercial clients

- **Organization:** nonprofit and commercial organizations, through my own practice from 2007 to 2019, often three to five projects at once.
- **The problem:** [PLACEHOLDER: a typical starting point, for example an older site that editors struggled with or data spread across systems].
- **What I built:** Drupal architecture, custom modules, data migrations and custom APIs.
- **What changed:** delivery became 15% more efficient, and the sites improved in performance, ease of editing and accessibility compliance. [PLACEHOLDER: one specific example, if you have one].

### [PLACEHOLDER: a recent project, by type]

- **Organization:** [PLACEHOLDER: type of organization only].
- **The problem:** [PLACEHOLDER].
- **What I built:** [PLACEHOLDER].
- **What changed:** [PLACEHOLDER: a result you can stand behind].

END OF HIDDEN CASE STUDIES -->

## Lab

These are personal projects where I try new tools and ideas. They're all open source, so feel free to fork them or leave a comment.

### 2026

**Atari 2600 games.** Classic games rebuilt for fun and simplicity with React, Node and Cloudflare.

- [Play Donkey Kong](https://donkeykong.stephanie-fuda.workers.dev/) ([code](https://github.com/StephanieF/DonkeyKong))
- [Play Pac-Man](https://pac-man.stephanie-fuda.workers.dev/) ([code](https://github.com/StephanieF/Pac-Man))
- Blackjack ([code](https://github.com/StephanieF/Blackjack))

**In progress:**

- **Local Lore:** a privacy-focused documentation engine that uses a local LLM for domain-specific information.
- **Lector:** an AI-powered ePub reader for Linux that pronounces technical terms, math notation and domain vocabulary.
  <!-- HIDDEN until it has a description:
  - **Arbor:** [PLACEHOLDER: one-line description].
  -->
- **Heat Lens:** an AI-powered heatmap and clickmap analytics tool that works with Google Analytics.

### 2025

**Synthwave Ipsum.** A lorem ipsum generator with an API, built on Cloudflare Workers. This one was purely an experiment: I wanted to try vibe coding firsthand on something small and low-cost. It's not part of my normal workflow, but trying new approaches is what the Lab is for. [Visit the site](https://loremipsumawesome.com/), [see the code](https://github.com/StephanieF/synthwave-lorem) or [read how I built it](https://medium.com/@stephaniefuda/from-zero-to-deployed-my-first-vibe-coding-experiment-cbf533c5f609).

**Visual Detective.** An experiment in the ChatGPT ecosystem that checks whether AI has manipulated an image, shows where and how, and lets you know. [Try Visual Detective](https://chatgpt.com/g/g-DhaGfosbH-visual-detective).

### 2024

**This site.** Built with VuePress. [See the code](https://github.com/StephanieF/stephanief.github.io).

### 2022

**VSCode PHP through Docker.** As a Linux user, I needed VSCode, Terminus and other apps to find a PHP executable without a full local PHP install. This Docker image, with steps to set up and remove the container, works as that local executable. [See the code](https://github.com/StephanieF/vscode-php).

## Want something like this built?

See [the services I offer](/services.html) or [get in touch](/contact.html).
