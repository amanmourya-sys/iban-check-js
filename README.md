# IBAN validator with country length checks

An IBAN check you can run in the browser or on the server, with the length rule for the country it names.

## Try it

Needs Node 18 or newer, no dependencies. From the repository folder:

```bash
cd iban-check-js
npm test
```

## Usage

```js
import { validateIban } from "./src/index.js";

const result = validateIban("GB82 WEST 1234 5698 7654 32");
console.log(result);
```

Result:

```json
{
  "valid": true,
  "country": "GB",
  "length_ok": true,
  "reason": null,
  "formatted": "GB82 WEST 1234 5698 7654 32"
}
```

Or from the command line:

```bash
node bin/cli.js 'GB82 WEST 1234 5698 7654 32'
```

## API

- `validateIban(value)`

## Under the hood

- Removes spaces, upper-cases the input and checks the characters and the 15 to 34 length range.
- Moves the first four characters to the end, turns letters into numbers (A = 10 to Z = 35) and computes the remainder modulo 97 in small steps, so it never needs big integers.
- Compares the length with the country table for about fifty countries.
- Returns the number grouped in fours for display.

## Caveats

- Country-specific formats inside the account number (bank code checks, for instance) are not verified.
- Countries missing from the length table are checked with mod 97 only, and the result says so.
- A valid IBAN may be closed or may not belong to the person who typed it.

## Tests

There are no test dependencies. Run `node --test`; the cases are data in `test/cases.json`, so adding one is a few lines of JSON.

## When you outgrow this

For onboarding that has to confirm who is behind the account, FaceOnLive's ID document recognition and liveness detection SDKs cover the identity side.

[FaceOnLive](https://faceonlive.com) · [GitHub](https://github.com/FaceOnLive)

## License

MIT, see [LICENSE](LICENSE).
