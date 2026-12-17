---
title: "Chicken Coop Door"
section: hacking
summary: "A light in the house that says whether the chicken coop is open, closed, or not answering."
year: 2026
tags: [Hardware, Arduino, MCP]
links:
  - label: "Code"
    url: https://github.com/efatsi/chicken-coop-monitor
---

Two Arduino boards talk to each other directly by radio, with no router in between.

- **At the coop:** a magnetic switch on the door. The board sleeps until the door moves, and checks in every five minutes.
- **In the house:** a red LED. Off means closed, blinking means open, and a third pattern means the coop has gone quiet.

The house unit also reports to Arduino Cloud. A small MCP server reads from there, so an AI assistant can answer “is the coop closed?”
