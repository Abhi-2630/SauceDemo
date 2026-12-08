import { readFileSync } from 'node:fs';
import path from 'node:path';

const TEST_DATA_DIRECTORY = path.resolve(process.cwd(), 'test-data');

export function readTestData(fileName) {
  if (path.basename(fileName) !== fileName || path.extname(fileName) !== '.json') {
    throw new TypeError(`Expected a JSON file name without a directory path; received "${fileName}".`);
  }

  const filePath = path.join(TEST_DATA_DIRECTORY, fileName);
  const contents = readFileSync(filePath, 'utf8');

  try {
    return JSON.parse(contents);
  } catch (error) {
    throw new Error(`Unable to parse test data file "${fileName}".`, { cause: error });
  }
}
