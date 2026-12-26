# Flovioo Skills

Give your coding agent real screens to study before it designs your next app or website. [Flovioo](https://flovioo.alexandruharuta-18.workers.dev/) brings together mobile flows, web and desktop apps, and websites captured at desktop and mobile sizes.

## Install

Run this from your project folder. Choose the skills and agents you want when prompted.

```sh
npx skills@latest add alexandruharuta/flovioo-skills
```

Then open a new agent session in the project. With Node.js and network access, you can start looking up screenshots right away.

**Codex only, with both skills selected**

```sh
npx skills@latest add alexandruharuta/flovioo-skills -a codex -y
```

**Claude Code and Cursor**

```sh
npx skills@latest add alexandruharuta/flovioo-skills -a claude-code -a cursor -y
```

**All your projects**

```sh
npx skills@latest add alexandruharuta/flovioo-skills -g
```

The [skills CLI](https://github.com/vercel-labs/skills) uses Git and a recent version of Node.js. If several agents share a skills directory, a skill installed there can be visible to each of them.

## Pick a skill

| Skill | What it does |
| --- | --- |
| [Flovioo Research](skills/flovioo-research/SKILL.md) | Finds real interfaces, opens the images and links directly to the screens behind its recommendations. |
| [Flovioo Design](skills/flovioo-design/SKILL.md) | Turns a brief or references into an original interface, then checks the main interaction and edge cases. Works independently of the library. |

To install just one, choose the corresponding command.

```sh
npx skills@latest add alexandruharuta/flovioo-skills --skill flovioo-research
```

```sh
npx skills@latest add alexandruharuta/flovioo-skills --skill flovioo-design
```

## Try it

**Understand a flow**

> Use Flovioo to inspect the first two screens of Strava onboarding. What can I do before the permission prompt appears? Link both screens and recommend when a hiking app should ask for notifications.

Check the result against the [welcome screen](https://flovioo.alexandruharuta-18.workers.dev/apps/strava#screen=s10) and [notification request](https://flovioo.alexandruharuta-18.workers.dev/apps/strava#screen=s01).

**Design an app**

> Use Flovioo to compare how fitness apps show weekly progress. Build a reading tracker in this project with a useful first day, a halfway state and a one-tap way to resume my book.

**Build a responsive website**

> Study Linear’s project board and compare the desktop and mobile versions of its website hero. Design an original landing page for a film production planner. Let me move a scene from rehearsal to filming in the hero.

## How lookup works

Flovioo Research uses native Flovioo MCP tools when connected. Otherwise the [included helper](skills/flovioo-research/scripts/lookup.mjs) calls the same read-only endpoint with Node.js 18 or newer. It sends the lookup arguments to Flovioo and writes image previews to a temporary folder. Use public keywords and keep confidential details out of searches. Your agent needs permission to reach Flovioo and an image viewer to inspect previews.

Installing the skills leaves your MCP configuration unchanged. For direct tool access in Codex, you can optionally register the server and start a new session.

```sh
codex mcp add flovioo --url https://flovioo.alexandruharuta-18.workers.dev/mcp
```

For other clients choose Streamable HTTP and use the same URL. The public library currently requires no API key.

<details>
<summary>Manual installation and updates</summary>

Download the [repository ZIP](https://github.com/alexandruharuta/flovioo-skills/archive/refs/heads/main.zip) and extract it. Copy the complete folders you want from `skills/` into your project's `.agents/skills/` for Codex or Cursor, or `.claude/skills/` for Claude Code. Keep the `scripts` folder inside `flovioo-research`.

For CLI installations, run `npx skills@latest list` to check installed skills. To refresh just Flovioo, repeat your original install command. Reopen the agent session after changing skills.

</details>
