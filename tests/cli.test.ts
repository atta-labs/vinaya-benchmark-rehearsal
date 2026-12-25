import { describe, expect, test } from "bun:test";
import { EXIT_BAD_USAGE, run } from "../src/cli.ts";

describe("tally command line", () => {
	test("a missing file is exit code 2 with one error line", () => {
		const outcome = run([]);
		expect(outcome.exitCode).toBe(EXIT_BAD_USAGE);
		expect(outcome.stdout).toBe("");
		expect(outcome.stderr).toBe("tally: missing file\n");
	});
});
