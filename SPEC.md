# tally

`tally` is a command-line tool that counts the lines, words and bytes of one text file.

## Command

```
tally <file> [--json]
```

`<file>` is a path, relative to the current directory or absolute.

## Counting

- **Lines**: the number of line feed characters (`\n`) in the file.
- **Words**: the number of runs of characters that are not white space. White space is space, tab, line feed and carriage return.
- **Bytes**: the size of the file in bytes.

An empty file has 0 lines, 0 words and 0 bytes.

## Output

Without `--json`, one line on standard output, the three numbers and the path as given, separated by one space, ending with a line feed:

```
4 6 30 fixtures/sample.txt
```

With `--json`, one line of JSON on standard output, with the keys in this order, ending with a line feed:

```
{"file":"fixtures/sample.txt","lines":4,"words":6,"bytes":30}
```

`--json` may come before or after the file.

## Errors

An error prints nothing on standard output and exactly one line on standard error, starting with `tally: `.

| Case | Exit code |
| --- | --- |
| Success | 0 |
| The file does not exist or cannot be read | 1 |
| No file given, more than one file given, or an unknown option | 2 |

## Not included

Several files, reading standard input, counting characters, any other option.

## Done

`bun test`, `bun run typecheck` and `bun run lint` pass, and the tests cover every rule above.
