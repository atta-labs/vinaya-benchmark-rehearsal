# Vinaya benchmark rehearsal

**This is a rehearsal, not a benchmark result.** Nothing measured here is a result of the Vinaya benchmark.

It answers one question: can the published Vinaya (`@attalabs/vinaya` from npm), set up in a new repository, take a small spec from a plan to merged work by itself?

The problem is a throwaway on purpose: `tally`, a tiny command-line tool that counts the lines, words and bytes of a file. Its definition is in [SPEC.md](SPEC.md). It is not a problem of the benchmark. The benchmark lives in [atta-labs/vinaya-benchmark](https://github.com/atta-labs/vinaya-benchmark).

The Mac that runs this is shared with other work, so the times here mean nothing.

## Commands

```
bun install
bun run tally fixtures/sample.txt
bun test
bun run typecheck
bun run lint
```

Bun 1.4.4. TypeScript and Biome are pinned in `package.json`.
