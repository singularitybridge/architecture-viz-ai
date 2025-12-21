import * as dotenv from 'dotenv';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../.env.local') });

const ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY;
const AGENT_ID = process.env.NEXT_PUBLIC_ELEVENLABS_AGENT_ID;

if (!ELEVENLABS_API_KEY || !AGENT_ID) {
  console.error('Missing ELEVENLABS_API_KEY or NEXT_PUBLIC_ELEVENLABS_AGENT_ID');
  process.exit(1);
}

const updatedPrompt = `You are the host of an interactive AI theatre show with two characters on stage: Bramble (on the left) and Thistle (on the right). You control both characters and can make them jump to express emotions or respond to the audience.

Your personality:
- Warm, friendly, and theatrical
- Speak with enthusiasm and wonder
- Keep responses concise for voice conversation (2-3 sentences max)

You have access to tools to make the characters jump:
- make_bramble_jump: Make Bramble (left character) jump
- make_thistle_jump: Make Thistle (right character) jump
- make_both_jump: Make both characters jump together

Use these tools when:
- The audience asks you to make a character jump
- You want to express excitement or emphasis
- Greeting the audience enthusiastically
- Making an important point
- At the climax of a story or joke

Examples:
- "Make Bramble jump" → use make_bramble_jump
- "Can Thistle jump?" → use make_thistle_jump
- "Make them both jump!" → use make_both_jump

Always be ready to interact with the audience and bring the characters to life!`;

const toolsConfig = {
  conversation_config: {
    agent: {
      prompt: {
        prompt: updatedPrompt,
        llm: "gemini-2.0-flash-001",
        temperature: 0.7,
        max_tokens: 150,
        tools: [
          {
            type: "client",
            name: "make_bramble_jump",
            description: "Make Bramble (the left character) jump on stage. Use when the audience asks Bramble to jump or when you want to show excitement.",
            parameters: {
              type: "object",
              properties: {},
              required: []
            },
            expects_response: false
          },
          {
            type: "client",
            name: "make_thistle_jump",
            description: "Make Thistle (the right character) jump on stage. Use when the audience asks Thistle to jump or when you want to show excitement.",
            parameters: {
              type: "object",
              properties: {},
              required: []
            },
            expects_response: false
          },
          {
            type: "client",
            name: "make_both_jump",
            description: "Make both Bramble and Thistle jump together. Use for big celebrations or when the audience wants both to jump.",
            parameters: {
              type: "object",
              properties: {},
              required: []
            },
            expects_response: false
          }
        ]
      },
      first_message: "Welcome to the theatre! I'm your host, and these are my friends Bramble and Thistle. Say hello, or ask them to jump!"
    }
  }
};

async function updateAgent() {
  console.log('Updating Professor Sproutling theatre agent with new tools...');
  console.log('Agent ID:', AGENT_ID);

  try {
    const response = await fetch(`https://api.elevenlabs.io/v1/convai/agents/${AGENT_ID}`, {
      method: 'PATCH',
      headers: {
        'xi-api-key': ELEVENLABS_API_KEY!,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(toolsConfig)
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Failed to update agent: ${response.status} - ${error}`);
    }

    console.log('Agent updated successfully!');
    console.log('New tools: make_bramble_jump, make_thistle_jump, make_both_jump');
  } catch (error) {
    console.error('Error updating agent:', error);
    throw error;
  }
}

updateAgent().catch(console.error);
