# Flovioo for AI

[Explore the library](https://flovioo.alexandruharuta-18.workers.dev/) · [Connect an assistant](#connect-an-assistant) · [Add project skills](#add-project-skills)

**How does a product become a landing page?** Ask your assistant to open the same product in two contexts. Here’s one comparison you can run with Flovioo.

| Inside Linear | On Linear’s website |
| --- | --- |
| [![A workspace with three columns of issues](https://flovioo.alexandruharuta-18.workers.dev/platform-media/web/linear/live-main-thumb.webp)](https://flovioo.alexandruharuta-18.workers.dev/web-apps/linear#screen=live-main) | [![A headline above a close crop of the product](https://flovioo.alexandruharuta-18.workers.dev/sites-media/linear/hero.webp)](https://flovioo.alexandruharuta-18.workers.dev/sites/linear/hero) |
| A working board groups tasks by stage. | The opening view gives a single project the spotlight. |

> Use Flovioo to inspect Linear’s board and website hero. What did the website leave out? Design an original hero for a film planner where I can move one scene from rehearsal to filming. Link the screens behind your decisions.

## Connect an assistant

Flovioo MCP gives your assistant read-only access to screenshots, website sections and step-by-step flows. Pick your workspace below. You can use the connector on its own.

### Claude on the web or desktop

1. Open [Claude’s connectors](https://claude.ai/customize/connectors) and choose **+ Add → Add custom connector**.
2. Paste the address below and select **Continue**.
3. Confirm the name **Flovioo** and choose **No sign-in**. Click **Add** and enable Flovioo in a new chat.

```text
https://flovioo.alexandruharuta-18.workers.dev/mcp
```

A workspace owner may need to enable custom connectors for a team. See [Claude’s connector guide](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp).

### Claude Code

Run this in the project where you want the connection.

```sh
claude mcp add --transport http flovioo https://flovioo.alexandruharuta-18.workers.dev/mcp
```

Check the connection with `claude mcp get flovioo`. In a new session, open `/mcp` to see available tools. [Claude Code configuration](https://code.claude.com/docs/en/mcp)

### Codex

```sh
codex mcp add flovioo --url https://flovioo.alexandruharuta-18.workers.dev/mcp
```

Start a new session and check `/mcp`. If you prefer the desktop settings, choose **MCP servers → Add server → Streamable HTTP** and enter the same address. [Codex configuration](https://developers.openai.com/codex/mcp/)

### Other MCP clients

Use the server address above with Streamable HTTP. The public catalog needs no API key. Use short, public search terms and keep confidential project details out of queries.

## Add project skills

For Codex, Claude Code, Cursor and other compatible coding agents, run the following in your project folder. Choose the agents and workflows to install, then open a fresh session.

```sh
npx skills@latest add alexandruharuta/flovioo-skills
```

| Workflow | What to ask |
| --- | --- |
| [Research](skills/flovioo-research/SKILL.md) | “Compare Strava’s first two screens. What does the permission prompt obscure? Link both captures.” |
| [Design](skills/flovioo-design/SKILL.md) | “Adapt the idea of weekly fitness progress to a reading tracker. Show the first day, a week in progress and how I return to my book.” |

Use a recent Node.js release and Git. The [skills CLI](https://github.com/vercel-labs/skills) accepts `-a codex`, `-a claude-code` or `-a cursor` to target one agent. Add `-g` to make your selection available across projects.

Installing skills leaves your MCP settings unchanged. Research uses a connected Flovioo server first. With permission to use Node and the network, its [lookup helper](skills/flovioo-research/scripts/lookup.mjs) can also query the same public catalog directly. It sends only the supplied tool arguments and stores previews in a temporary folder. Design can work entirely from your brief.

## Check your first result

Ask the assistant to inspect and link both Strava screens in the Research example. Compare its answer with the [welcome screen](https://flovioo.alexandruharuta-18.workers.dev/apps/strava#screen=s10) and the [permission prompt](https://flovioo.alexandruharuta-18.workers.dev/apps/strava#screen=s01). If it can list titles but misses visual details, check that it called `get_screens` and can view images.
