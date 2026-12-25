#!/usr/bin/env bun

/** Exit codes, as SPEC.md defines them. */
export const EXIT_OK = 0;
export const EXIT_CANNOT_RUN = 1;
export const EXIT_BAD_USAGE = 2;

/** What one run of `tally` produces. */
export interface Outcome {
	readonly exitCode: number;
	readonly stdout: string;
	readonly stderr: string;
}

function failure(exitCode: number, message: string): Outcome {
	return { exitCode, stdout: "", stderr: `tally: ${message}\n` };
}

/** Counts one file. `args` is the command line after the program name. */
export function run(args: readonly string[]): Outcome {
	const file = args[0];
	if (file === undefined || file.trim() === "")
		return failure(EXIT_BAD_USAGE, "missing file");
	return failure(EXIT_CANNOT_RUN, "not implemented");
}

if (import.meta.main) {
	const outcome = run(process.argv.slice(2));
	process.stdout.write(outcome.stdout);
	process.stderr.write(outcome.stderr);
	process.exit(outcome.exitCode);
}
