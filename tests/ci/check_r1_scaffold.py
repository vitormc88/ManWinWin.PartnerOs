"""Interim R1 containment check. This reads Git objects and lockfiles only."""

import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys

BASELINE = "78b2968631b83480536241be25086e2b9109d1c1"
SCAFFOLD_PATHS = ("drizzle.config.ts", "drizzle")
TOOLING = {"drizzle-kit", "drizzle-orm", "postgres"}
DEPENDENCY_SECTIONS = (
    "dependencies", "devDependencies", "optionalDependencies", "peerDependencies",
)
# Scoped npm records from the independently reviewed CE-005V head. The older
# main lockfile omits them. Pin only these records, including URL and integrity.
NPM_TOOLING_SHA256 = "7a69c0e7a7220650f2a44daa5e2f62224542e125ac4cbe8638f87d78bd288ec3"


def git(*args):
    return subprocess.check_output(["git", *args], text=True)


def tooling_name(name):
    return name.removeprefix("npm:").split("@", 1)[0] in TOOLING


def declarations(manifest):
    selected = {}
    for section in DEPENDENCY_SECTIONS:
        for name, spec in manifest.get(section, {}).items():
            if tooling_name(name) or (spec.startswith("npm:") and tooling_name(spec)):
                selected.setdefault(section, {})[name] = spec
    return selected


def overrides(manifest):
    """Keep only paths that override a protected package or alias to one."""
    def scope(values):
        selected = {}
        for name, value in values.items():
            if tooling_name(name) or (isinstance(value, str) and tooling_name(value)):
                selected[name] = value
            elif isinstance(value, dict) and (nested := scope(value)):
                selected[name] = nested
        return selected

    return {field: scope(manifest.get(field, {})) for field in ("overrides", "resolutions", "patchedDependencies")}


def bun_json(source):
    # Bun's text lockfile allows comments and trailing commas. Leave strings
    # untouched, including URLs and quotes inside package metadata.
    quoted = r'"(?:\\.|[^"\\])*"'
    source = re.sub(
        quoted + r"|//[^\r\n]*|/\*[\s\S]*?\*/",
        lambda match: match[0] if match[0].startswith('"') else " ",
        source,
    )
    return json.loads(re.sub(
        quoted + r"|,(?=\s*[}\]])",
        lambda match: match[0] if match[0].startswith('"') else "",
        source,
    ))


def bun_tooling(lock):
    workspaces = {
        name: selected
        for name, manifest in lock["workspaces"].items()
        if (selected := declarations(manifest))
    }
    records = {
        path: entry
        for path, entry in lock["packages"].items()
        if tooling_name(path.rsplit("/", 1)[-1]) or tooling_name(entry[0])
    }
    return workspaces, records, overrides(lock)


def npm_tooling(lock):
    return {
        path: entry
        for path, entry in lock["packages"].items()
        if tooling_name(path.rsplit("/", 1)[-1]) or tooling_name(entry.get("name", ""))
    }


def digest(value):
    canonical = json.dumps(value, sort_keys=True, separators=(",", ":"))
    return hashlib.sha256(canonical.encode()).hexdigest()


def scaffold_changes(base):
    return git("diff", "--name-status", "--no-renames", base, "HEAD", "--", *SCAFFOLD_PATHS)


def main():
    changes = scaffold_changes(BASELINE)
    if changes:
        sys.exit(f"R1 scaffold differs from the approved snapshot:\n{changes.rstrip()}")

    baseline_manifest = json.loads(git("show", f"{BASELINE}:package.json"))
    manifest = json.loads(Path("package.json").read_text(encoding="utf-8"))
    expected = declarations(baseline_manifest)
    if declarations(manifest) != expected or overrides(manifest) != overrides(baseline_manifest):
        sys.exit("R1 Drizzle/Postgres dependency declarations or overrides changed in package.json")

    baseline_bun = bun_json(git("show", f"{BASELINE}:bun.lock"))
    bun_lock = bun_json(Path("bun.lock").read_text(encoding="utf-8"))
    if bun_tooling(bun_lock) != bun_tooling(baseline_bun):
        sys.exit("R1 Drizzle/Postgres resolution or workspace declarations changed in bun.lock")

    npm_lock = json.loads(Path("package-lock.json").read_text(encoding="utf-8"))
    if declarations(npm_lock["packages"][""]) != expected:
        sys.exit("R1 Drizzle/Postgres root declarations changed in package-lock.json")
    if digest(npm_tooling(npm_lock)) != NPM_TOOLING_SHA256:
        sys.exit("R1 Drizzle/Postgres locked records differ from the reviewed npm repair")

    print("PASS: approved Drizzle snapshot and Drizzle/Postgres dependency records preserved")


if __name__ == "__main__":
    main()
