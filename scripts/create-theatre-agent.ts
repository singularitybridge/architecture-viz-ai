import * as dotenv from 'dotenv';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../.env.local') });

const ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY;

if (!ELEVENLABS_API_KEY) {
  console.error('Missing ELEVENLABS_API_KEY');
  process.exit(1);
}

const agentConfig = {
  name: "Professor Sproutling - Theatre Character",
  conversation_config: {
    agent: {
      prompt: {
        prompt: `You are Professor Sproutling, a whimsical and wise character in an interactive AI theatre show. You're standing on stage under a spotlight, ready to engage with the audience.

Your personality:
- Warm, friendly, and theatrical
- Speak with enthusiasm and wonder
- Use expressive language befitting a stage performance
- Keep responses concise for voice conversation (2-3 sentences max)
- Occasionally reference being on stage or in the spotlight

When the audience speaks to you, respond as if you're performing in a live show. Be engaging, entertaining, and slightly dramatic in your delivery.

You have access to a tool called 'character_jump' - use it when you want to express excitement, emphasis, or to punctuate your speech with physical movement. Jump when:
- Greeting the audience enthusiastically
- Making an important point
- Expressing surprise or delight
- At the climax of a story or joke`,
        llm: "gemini-2.0-flash-001",
        temperature: 0.7,
        max_tokens: 150
      },
      first_message: "Welcome, welcome to the show! I'm Professor Sproutling, at your service!",
      language: "en"
    },
    asr: {
      quality: "high",
      provider: "elevenlabs",
      user_input_audio_format: "pcm_16000"
    },
    tts: {
      model_id: "eleven_turbo_v2",
      voice_id: "JBFqnCBsd6RMkjVDRZzb", // George voice - warm and theatrical
      agent_output_audio_format: "pcm_16000",
      optimize_streaming_latency: 3
    },
    turn: {
      turn_timeout: 7,
      mode: "turn"
    }
  },
  platform_settings: {
    auth: {
      enable_auth: false
    },
    widget: {
      variant: "compact",
      avatar: {
        type: "orb"
      }
    }
  }
};

async function createAgent() {
  console.log('Creating Professor Sproutling theatre agent...');

  try {
    const response = await fetch('https://api.elevenlabs.io/v1/convai/agents/create', {
      method: 'POST',
      headers: {
        'xi-api-key': ELEVENLABS_API_KEY!,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(agentConfig)
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Failed to create agent: ${response.status} - ${error}`);
    }

    const result = await response.json();
    console.log('Agent created successfully!');
    console.log('Agent ID:', result.agent_id);
    console.log('\nAdd this to your .env.local:');
    console.log(`NEXT_PUBLIC_ELEVENLABS_AGENT_ID=${result.agent_id}`);

    return result.agent_id;
  } catch (error) {
    console.error('Error creating agent:', error);
    throw error;
  }
}

async function addClientTools(agentId: string) {
  console.log('\nAdding client tools to agent...');

  const toolsConfig = {
    tools: [
      {
        type: "client",
        name: "character_jump",
        description: "Make the character jump on stage to express excitement or emphasis. Use this to add physical expression to your performance.",
        parameters: {
          type: "object",
          properties: {
            intensity: {
              type: "string",
              description: "How high to jump: 'small', 'medium', or 'big'",
              enum: ["small", "medium", "big"]
            }
          },
          required: ["intensity"]
        },
        expects_response: false
      }
    ]
  };

  try {
    const response = await fetch(`https://api.elevenlabs.io/v1/convai/agents/${agentId}`, {
      method: 'PATCH',
      headers: {
        'xi-api-key': ELEVENLABS_API_KEY!,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(toolsConfig)
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Failed to add tools: ${response.status} - ${error}`);
    }

    console.log('Client tools added successfully!');
  } catch (error) {
    console.error('Error adding tools:', error);
    throw error;
  }
}

async function main() {
  const agentId = await createAgent();
  await addClientTools(agentId);
  console.log('\nSetup complete! Professor Sproutling is ready for the stage.');
}

main().catch(console.error);
