---
name: flovioo-design
description: Design, implement or refine original mobile apps, web and desktop interfaces, and responsive websites using the Flovioo design workflow. Use for product design tasks that benefit from translating real examples or a supplied brief into a working interface.
---

# Flovioo design

Identify the user's most important action and the information needed to take it. Match the deliverable to the request. When implementing, inspect the current route, components, type, layout and running product before choosing a direction. Preserve established behavior and the project's visual identity.

## Choose a pattern

When examples would resolve a design decision, use the user's references or the companion `flovioo-research` skill if available. With just Flovioo MCP, search the pattern with `search_screens` or `search_websites`, then pass selected result IDs to `get_screens`. Keep private project details out of public search queries. Without a lookup tool, work directly from the brief and available materials.

Compare what people see before acting, what the action changes and how they can recover. Separate the interaction worth borrowing from another product's branding, illustrations, layout and copy. For instance, a fitness app's weekly progress ring might inspire a reading app to show five book spines filling a shelf, with a single action to resume the current chapter.

## Shape the interface around the task

- **Mobile apps.** Work through the first useful action with the keyboard open and one hand on the device. Let safe areas and platform navigation set the edges. Time a permission request to the action it enables. Give a useful path when access is declined.
- **Web and desktop products.** Start with the user's working object, such as a note, timeline or project. Decide what must stay visible as selection changes. Preserve scroll position, filters and focus when opening and closing detail. Make frequent actions easy to reach from the keyboard.
- **Websites.** Give the opening view a concrete promise and show what using the product looks like. If the hero has a demo, let its first interaction demonstrate the promise. Recompose the story on a narrow screen, keeping the message and next action together.

Use representative content to choose density, line breaks and visual hierarchy. Check long names and real ranges of values. Give empty states a useful next step and preserve input on errors. Choose motion that clarifies a transition, with a reduced-motion alternative.

## Verify the result

For implementation, run the relevant checks and inspect the rendered interface on the target sizes when possible. Follow the main action through to its result and back. Check the most likely failure or interruption, plus focus, contrast, overflow and touch or keyboard operation. Fix observed problems and repeat the affected check. For a design proposal, explain the key states and trade-off without implying a build was tested.

Keep the handoff brief. Say what changed, which references influenced it when used, and what you could verify.
