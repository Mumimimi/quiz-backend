import 'reflect-metadata';
import * as path from 'path';
import 'reflect-metadata';

async function main() {
  const name = process.argv[2];

  if (!name) {
    console.error('Usage: yarn db:script <name>');
    process.exit(1);
  }

  const scriptAbsPath = path.resolve('db-scripts', `${name}.ts`);

  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const mod = require(scriptAbsPath);
  const run = mod.default || mod.run || mod;

  if (typeof run !== 'function') {
    throw new Error(
      `File must export default async (qr)=>{...}: ${scriptAbsPath}`,
    );
  }

  try {
    await run();

    console.log('✅ Script executed successfully');
  } catch (e) {
    console.error('❌ Script failed:', e);
    process.exitCode = 1;
  }
}

main();
