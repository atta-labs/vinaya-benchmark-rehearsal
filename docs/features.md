# Two small features for tally

## Help

`tally --help` prints one usage line, `usage: tally <file> [--json]`, on standard output and exits 0. It reads no file.

## Lines only

`tally <file> --lines` prints only the number of lines of the file, ending with a line feed. With both `--lines` and `--json`, it prints an error that starts with `tally: ` on standard error and exits 2.
