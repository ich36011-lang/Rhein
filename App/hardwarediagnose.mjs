import {detectHardware} from './geraeteerkennung.mjs';import {join,dirname} from 'node:path';
const root=dirname(import.meta.dirname);const binary=join(root,'vulkan',process.platform==='win32'?'llama-server.exe':'llama-server');console.log(JSON.stringify(await detectHardware({binary}),null,2));
