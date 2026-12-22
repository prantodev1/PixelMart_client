import assert from "node:assert/strict";
import test from "node:test";
import { parseContentDispositionFileName } from "../src/lib/download-filename.ts";

test("parseContentDispositionFileName prefers RFC 5987 UTF-8 filenames", () => {
  assert.equal(
    parseContentDispositionFileName(
      `attachment; filename="fallback.zip"; filename*=UTF-8''My%20Design%20Kit.zip`,
      "default.zip"
    ),
    "My Design Kit.zip"
  );
  assert.equal(
    parseContentDispositionFileName(
      `attachment; filename*=utf-8''caf%C3%A9-template.pdf`,
      "default.pdf"
    ),
    "café-template.pdf"
  );
});

test("parseContentDispositionFileName handles quoted and bare filenames", () => {
  assert.equal(
    parseContentDispositionFileName(
      `attachment; filename="starter-kit.zip"`,
      "fallback.zip"
    ),
    "starter-kit.zip"
  );
  assert.equal(
    parseContentDispositionFileName(
      "attachment; filename=ui-kit.fig; size=1234",
      "fallback.fig"
    ),
    "ui-kit.fig"
  );
});

test("parseContentDispositionFileName falls back safely for missing or malformed headers", () => {
  assert.equal(parseContentDispositionFileName(null, "fallback.zip"), "fallback.zip");
  assert.equal(parseContentDispositionFileName("inline", "fallback.zip"), "fallback.zip");
  assert.equal(parseContentDispositionFileName("", "  "), "pixelmart-asset");
  assert.equal(
    parseContentDispositionFileName(
      `attachment; filename*=UTF-8''bad%ZZname.zip`,
      "fallback.zip"
    ),
    "bad%ZZname.zip"
  );
});
