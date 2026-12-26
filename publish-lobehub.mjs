import { execFileSync } from "node:child_process";
import { createInterface } from "node:readline/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { readFileSync, mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { pathToFileURL } from "node:url";
import process from "node:process";

const repository = "https://github.com/plastorium/aiready-plugins";

// All CLI arguments are constants. Keep OAuth prompts attached to the terminal.
function lhm(args, capture = false, cwd) {
  return execFileSync(
    process.platform === "win32" ? "npx.cmd" : "npx",
    ["--yes", "--package=@lobehub/market-cli@0.4.4", "lhm", ...args],
    {
      cwd,
      shell: process.platform === "win32",
      encoding: "utf8",
      stdio: ["inherit", capture ? "pipe" : "inherit", "inherit"],
    },
  );
}

async function confirmWrite(action) {
  const terminal = createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  try {
    const answer = await terminal.question(
      `Ready to ${action} aiready with the connected GitHub account? Type yes to proceed: `,
    );

    return answer.trim() === "yes";
  } finally {
    terminal.close();
  }
}

export async function publish(manifest, lhm, confirm) {
  if (manifest.identifier !== "aiready") {
    throw new Error("Expected the AIReady release manifest.");
  }

  lhm(["login"]);

  lhm(["github", "connect"]);

  const { data } = JSON.parse(
    lhm(["plugin", "list", "--output", "json"], true),
  );

  if (
    !Array.isArray(data) ||
    data.some(
      (item) =>
        !item?.identifier?.trim() || item.identifier.trim() !== item.identifier,
    )
  ) {
    throw new Error("Unexpected LobeHub plugin list.");
  }

  const matches = data.filter(
    (item) => item.identifier === manifest.identifier,
  );

  if (matches.length > 1) throw new Error("Multiple aiready listings.");
  const [owned] = matches;

  if (owned) {
    if (
      owned.repositoryUrl?.toLowerCase().replace(/(\.git)?\/$|\.git$/, "") !==
      repository
    ) {
      throw new Error("Check the repository for the existing aiready listing.");
    }
  }

  const args = owned
    ? ["plugin", "update"]
    : ["plugin", "publish", repository, "--output", "json"];

  if (!(await confirm(args[1]))) throw new Error("Submission cancelled.");
  // The CLI reads from disk after login. Isolate the validated release from checkout changes.
  const cwd = mkdtempSync(join(tmpdir(), "aiready-lhm-"));

  try {
    writeFileSync(join(cwd, "lhm.plugin.json"), JSON.stringify(manifest));
    lhm(args, false, cwd);
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  await publish(
    JSON.parse(readFileSync("lhm.plugin.json", "utf8")),
    lhm,
    confirmWrite,
  );
}
