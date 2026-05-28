# AI Ticket Triage Demo

An interactive Design Ops demo that turns messy creative requests into structured production tickets using simple AI-inspired logic.

This project is designed as a portfolio demo for a creative agency context. It demonstrates how Design Ops, AI-assisted workflows, ticketing, creative production, QA review, and simple web implementation can help turn unclear requests into practical next steps.

Important: this is a simulated AI-assisted workflow using keyword-based JavaScript logic. It is not a real AI model, does not use APIs, and does not connect to external services.

## Why This Project Exists

Creative teams often receive requests through messages, emails, chats, or quick comments. Those requests can be useful but messy: deadlines may be unclear, deliverables may be missing, and the right owner or review process may not be obvious.

This demo shows how a structured triage step can help organize that information before work moves into production.

## Problem

Messy creative requests can create production issues:

- The task type is unclear.
- Deliverables are not fully listed.
- Deadlines are vague or missing.
- Assets and brand guidelines may not be available.
- QA expectations are not defined early.
- Teams lose time rewriting the same ticket structure manually.

## Solution

The demo uses simple keyword-based logic to analyze a rough request and generate a Jira-style production ticket. It identifies task type, priority, deliverables, suggested tools, possible risks, and a recommended next step.

The goal is not to replace human judgment. The goal is to show how AI-assisted workflows and Design Ops thinking can support clearer creative production.

## Functional Demo

Open the demo locally:

`examples/ticket-triage.html`

The demo includes:

- A textarea for messy creative requests.
- Sample request buttons.
- Keyword-based request analysis.
- Jira-style ticket output.
- Copy ticket button.
- QA checklist panel.
- Design Ops summary.

## How It Works

The JavaScript checks the request text for keywords related to task type, priority, deliverables, tools, risks, and missing information.

Examples:

- Words like "landing", "hero", or "web page" suggest a `Landing Page` task.
- Words like "urgent", "ASAP", or "today" suggest a higher priority.
- Missing deadline language creates an `unclear deadline` risk.
- Missing brand or asset language creates brand and asset risks.

This is intentionally simple so the logic remains transparent, easy to review, and easy to adapt.

## Tools Used

- Design Ops
- AI-assisted workflows
- Ticketing
- Jira-style workflows
- Creative production
- QA review
- HTML
- CSS
- JavaScript

## What This Project Demonstrates

- Shows how unclear creative requests can become structured tickets.
- Demonstrates how task type, priority, deliverables, risks, and next steps can be organized.
- Shows how missing information can be identified before production starts.
- Demonstrates how QA thinking can be included before work moves into production.
- Simulates an AI-assisted workflow without using real client data, private tools, or external APIs.
- Shows a small functional demo built with HTML, CSS, and JavaScript.
- Highlights why human review is still required before sending work into production.

## Disclaimer

This is a fictional demo project using sample requests. It does not include private client data, confidential brand material, private assets, or real API integrations.

## Contact

LinkedIn: [https://www.linkedin.com/in/elian-wussler-92088622a/](https://www.linkedin.com/in/elian-wussler-92088622a/)

GitHub: [https://github.com/Hakuroo](https://github.com/Hakuroo)

Email: wusslerelian@gmail.com
