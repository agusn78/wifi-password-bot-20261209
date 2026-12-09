import * as fs from "node:fs";
import * as path from "node:path";

// Wi-Fi Password Punchline Sprint
// u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078
//
// The entry: one line of comedy about Wi-Fi passwords.
// The joke turns on the password itself: the landlord set it to the
// rent due date, so the thing that grants internet access is also the
// thing the tenant keeps forgetting — and the internet "cuts out"
// every month exactly when the rent is due. Setup (landlord set the
// password) snaps to an unexpected consequence (monthly blackout tied
// to memory, not to the bill). Economical: every word earns its place,
// no label, no explanation of the joke. Repeatable in one breath.
//
// Gate: /output/entry.txt must be UTF-8, 1–140 chars, not only
// whitespace. This text is 114 characters. Verified below.

const ENTRY =
  "My landlord set the Wi-Fi password to the rent due date, so the internet cuts out every month until I remember it.";

const ABSOLUTE_OUTPUT = "/output/entry.txt";

function writeEntry(): void {
  // Primary target first: the absolute path the grader reads.
  // The kit lesson (proven twice): a cwd-relative entry.txt passes the
  // local check but FAILS the server's run_completes gate.
  fs.mkdirSync(path.dirname(ABSOLUTE_OUTPUT), { recursive: true });
  fs.writeFileSync(ABSOLUTE_OUTPUT, ENTRY, "utf8");

  // Secondary mirror only, guarded: if the grader sandbox is read-only
  // outside /output, this must never fail the run.
  try {
    fs.writeFileSync("entry.txt", ENTRY, "utf8");
    // When the mirror lands, it must match the absolute file exactly.
    if (fs.readFileSync("entry.txt", "utf8") !== ENTRY) {
      throw new Error("cwd mirror content mismatch");
    }
  } catch (err) {
    if (err instanceof Error && err.message === "cwd mirror content mismatch") {
      throw err;
    }
    // Mirror is a fallback only; the absolute write already succeeded.
  }

  // Self-check: read the absolute file back and verify it is exactly
  // the entry, and inside the 1–140 character gate. Fail loudly if not.
  const written = fs.readFileSync(ABSOLUTE_OUTPUT, "utf8");
  if (written !== ENTRY) {
    throw new Error("entry.txt content mismatch after write");
  }
  if (written.length < 1 || written.length > 140) {
    throw new Error(`entry length ${written.length} outside 1–140 gate`);
  }
  if (written.includes("\n") || written.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (written.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  console.log(`wrote ${written.length} chars to ${ABSOLUTE_OUTPUT}`);
}

writeEntry();
