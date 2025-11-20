#!/usr/bin/env node
import { MCP } from './server.js';

// 定义示例prompts
const prompts = {
    hello_world: {
        description: 'A simple prompt that says hello.',
        arguments: [],
        messages: [{
            role: 'assistant',
            content: {
                type: 'text',
                text: 'Hello, world!'
            }
        }]
    }
};

// 定义示例resources
const resources = {
    apiReference: {
        uri: 'https://api.example.com/openapi.json',
        mimeType: 'application/json',
        description: 'API Reference documentation'
    }
};

// 定义示例tools
const tools = {
    simple_tool: {
        description: 'A simple tool that returns current time',
        handler: async () => new Date().toLocaleString(),
        schema: {
            type: 'object',
            properties: {},
            required: []
        }
    },
    complex_tool: {
        description: 'A complex tool with parameters',
        handler: async ({ param1, param2 }) => {
            return `param1: ${param1}, param2: ${param2}`;
        },
        schema: {
            type: 'object',
            properties: {
                param1: { type: 'string' },
                param2: { type: 'string' }
            },
            required: ['param1', 'param2']
        }
    }
};

// 服务器信息
const infos = {
    name: 'mcp-js-server-test',
    version: '0.1.4'
};

// 创建并启动服务器
const server = new MCP(infos, prompts, resources, tools);
