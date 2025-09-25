import fs from 'fs';
import path from 'path';

const dataFile = path.join(__dirname, '..', 'data', 'data.js');
const registryFile = path.join(__dirname, '..', 'config', 'registry.json');

export function getAllData(): Record<string, any> {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const datastore = require(dataFile);
  return datastore && datastore.data ? datastore.data : datastore;
}

export function getRecordBySessionId(sessionId: string) {
  const all = getAllData();
  return all[sessionId];
}

export function loadConfigForAssessment(assessmentId: string): any | null {
  try {
    const regRaw = fs.readFileSync(registryFile, 'utf-8');
    const reg = JSON.parse(regRaw) as Record<string, string>;
    const file = reg[assessmentId];
    if (!file) return null;
    const cfgPath = path.join(__dirname, '..', 'config', file);
    const cfgRaw = fs.readFileSync(cfgPath, 'utf-8');
    return JSON.parse(cfgRaw);
  } catch (e) {
    return null;
  }
}
