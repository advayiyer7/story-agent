import { openai } from '@ai-sdk/openai';
import { generateText } from 'ai';
import { tool } from 'ai';
import { z } from 'zod';
import * as fs from 'fs';

import * as path from 'path';

const storytool=tool({
    description: 'Read story from the stories folder',
    inputSchema: z.object({
        filename: z.string().describe('The story filename to read'),
    }),
    execute: async ({ filename }) => {
    const location = path.join('./stories', filename);
    return fs.readFileSync(location, 'utf-8');
  },
    
});

const result = await generateText({
  model: openai('gpt-5.2'),
  tools: { readstory: storytool},
  prompt:  'Read story1.txt from the stories folder, then continue it in 2-3 paragraphs'',
});

