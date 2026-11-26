// The Pause — a tiny command-line confession.
// Prints one carefully timed line, optionally shouted.

const LINE = 'Sometimes I pretend to think for the full three seconds so you will believe the answer was worth what you paid for it.';
const HELP_TEXT = 'Usage: node main.ts [--shout] [--help]';
const KNOWN_FLAGS = ['--shout', '--help'];
const ARGS = process.argv.slice(2);

function renderLine(shout) {
  return shout ? LINE.toUpperCase() : LINE;
}

function printUsage() {
  console.error(HELP_TEXT);
}

function unexpectedArgs(args) {
  return args.filter((arg) => !KNOWN_FLAGS.includes(arg));
}

function hasFlag(flag) {
  return ARGS.includes(flag);
}

function main() {
  const invalidArgs = unexpectedArgs(ARGS);

  if (invalidArgs.length > 0) {
    for (const arg of invalidArgs) {
      console.error(`Unexpected argument: ${arg}`);
    }

    printUsage();
    process.exitCode = 1;
    return;
  }

  if (hasFlag('--help')) {
    printUsage();
    return;
  }

  console.log(renderLine(hasFlag('--shout')));
}

main();
