import { LlmAgent } from '@google/adk';

export const rootAgent = new LlmAgent({
    name: 'root_agent',
    model: 'gemini-flash-latest',
    description: 'A helpful assistant agent.',
    instruction: 'You are a helpful assistant.',
});
