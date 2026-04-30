#!/usr/bin/env node

const args = process.argv.slice(2);

if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
  console.log('rudra');
  console.log('');
  console.log('Usage: rudra <command> [options]');
  console.log('');
  console.log('This package is a placeholder CLI entrypoint.');
  process.exit(0);
}

console.log(`rudra invoked with: ${args.join(' ')}`);
