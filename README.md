# ADK Workspace

My workspace for learning Google's [Agent Development Kit (ADK)](https://google.github.io/adk-docs/) in TypeScript, as part of Google's GEAR program ([learning path on Google Skills](https://www.skills.google/paths/3545/course_templates/1563/html_bundles/687397)).

I'm working through the first lessons, so the project is small for now. It will grow as the course goes on.

## What's here

So far there is one agent, defined in [`agent.ts`](agent.ts):

```ts
import { LlmAgent } from '@google/adk';

export const rootAgent = new LlmAgent({
    name: 'root_agent',
    model: 'gemini-flash-latest',
    description: 'A helpful assistant agent.',
    instruction: 'You are a helpful assistant.',
});
```

It's a plain LLM agent backed by Gemini Flash: no tools and no sub-agents yet, only a system instruction. It's the starting point the lessons build on.

## Tech stack

- **TypeScript** (ES modules)
- **[`@google/adk`](https://www.npmjs.com/package/@google/adk)**: the Agent Development Kit
- **[`@google/adk-devtools`](https://www.npmjs.com/package/@google/adk-devtools)**: the `adk` CLI and the local dev web UI
- **pnpm** as the package manager
- **Gemini** models, through a Google AI Studio API key

## Getting started

### Prerequisites

- Node.js
- pnpm (the version is pinned in `package.json`)
- A Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey)

### Setup

```bash
pnpm install
```

Create a `.env` file in the project root:

```env
GOOGLE_GENAI_USE_VERTEXAI=FALSE
GOOGLE_API_KEY=your-api-key-here
```

`.env` is in `.gitignore`. Don't commit your key.

### Run the agent

Chat with it in the terminal:

```bash
pnpm exec adk run agent.ts
```

Or open the ADK dev UI in the browser, where you can chat with the agent and inspect events, state and traces:

```bash
pnpm exec adk web
```

## Progress

- [x] Set up an ADK TypeScript project
- [x] Create a first `LlmAgent` running on Gemini
- [ ] Add tools
- [ ] Multi-agent setups
- [ ] More to come as the course goes on

## Resources

- [ADK documentation](https://google.github.io/adk-docs/)
- [ADK for TypeScript on GitHub](https://github.com/google/adk-js)
- [GEAR learning path on Google Skills](https://www.skills.google/paths/3545/course_templates/1563/html_bundles/687397)
