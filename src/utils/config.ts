import path from 'path';
import os from 'os';

export function getDbPath(): string {
  const homeDir = os.homedir();
  const dbDir = path.join(homeDir, '.openapi-collector');
  return path.join(dbDir, 'apis.json');
}

export function getDataDir(): string {
  const homeDir = os.homedir();
  return path.join(homeDir, '.openapi-collector');
}
