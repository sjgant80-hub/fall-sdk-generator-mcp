#!/usr/bin/env node
// fall-sdk-generator-mcp · MCP stdio server wrapping fall-sdk-generator-sdk · MIT · AI-Native Solutions
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';

const server = new Server({ name: 'fall-sdk-generator-mcp', version: '1.0.0' }, { capabilities: { tools: {} } });

const TOOLS = [
  {
    name: 'fall-sdk-generator_mark_step',
    description: 'markStep · from fall-sdk-generator-sdk',
    inputSchema: { type: 'object', properties: {} },
    handler: async (args) => {
      const { markStep } = await import('@ai-native-solutions/fall-sdk-generator-sdk');
      return typeof markStep === 'function' ? await markStep(args) : { error: 'markStep not callable' };
    }
  },
  {
    name: 'fall-sdk-generator_set_status',
    description: 'setStatus · from fall-sdk-generator-sdk',
    inputSchema: { type: 'object', properties: {} },
    handler: async (args) => {
      const { setStatus } = await import('@ai-native-solutions/fall-sdk-generator-sdk');
      return typeof setStatus === 'function' ? await setStatus(args) : { error: 'setStatus not callable' };
    }
  },
  {
    name: 'fall-sdk-generator_set_progress',
    description: 'setProgress · from fall-sdk-generator-sdk',
    inputSchema: { type: 'object', properties: {} },
    handler: async (args) => {
      const { setProgress } = await import('@ai-native-solutions/fall-sdk-generator-sdk');
      return typeof setProgress === 'function' ? await setProgress(args) : { error: 'setProgress not callable' };
    }
  },
  {
    name: 'fall-sdk-generator_log',
    description: 'log · from fall-sdk-generator-sdk',
    inputSchema: { type: 'object', properties: {} },
    handler: async (args) => {
      const { log } = await import('@ai-native-solutions/fall-sdk-generator-sdk');
      return typeof log === 'function' ? await log(args) : { error: 'log not callable' };
    }
  },
  {
    name: 'fall-sdk-generator_render_files',
    description: 'renderFiles · from fall-sdk-generator-sdk',
    inputSchema: { type: 'object', properties: {} },
    handler: async (args) => {
      const { renderFiles } = await import('@ai-native-solutions/fall-sdk-generator-sdk');
      return typeof renderFiles === 'function' ? await renderFiles(args) : { error: 'renderFiles not callable' };
    }
  },
  {
    name: 'fall-sdk-generator_refresh_tier_status',
    description: 'refreshTierStatus · from fall-sdk-generator-sdk',
    inputSchema: { type: 'object', properties: {} },
    handler: async (args) => {
      const { refreshTierStatus } = await import('@ai-native-solutions/fall-sdk-generator-sdk');
      return typeof refreshTierStatus === 'function' ? await refreshTierStatus(args) : { error: 'refreshTierStatus not callable' };
    }
  }
];

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: TOOLS.map(({ handler, ...rest }) => rest)
}));

server.setRequestHandler(CallToolRequestSchema, async (req) => {
  const t = TOOLS.find(x => x.name === req.params.name);
  if (!t) throw new Error('unknown tool: ' + req.params.name);
  const result = await t.handler(req.params.arguments || {});
  return { content: [{ type: 'text', text: JSON.stringify(result) }] };
});

await server.connect(new StdioServerTransport());
console.error('fall-sdk-generator-mcp v1.0.0 · stdio ready');
