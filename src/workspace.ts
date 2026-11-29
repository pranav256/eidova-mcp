import {sha256Hex} from './hash.js';

export function workspaceId(key?: string, local = false) {
  if (local && !key) return 'local';
  if (!key) return undefined;
  if (!/^[A-Za-z0-9_-]{43,128}$/.test(key)) throw new Error('Workspace key must be 43–128 base64url characters. Generate it from 32 random bytes.');
  return sha256Hex(key);
}
