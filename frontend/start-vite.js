
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const wasmRollup = require('@rollup/wasm-node');

const originalRollup = require('rollup');

console.log('WASM Rollup version:', wasmRollup.VERSION);
console.log('Vite launcher initialized.');
