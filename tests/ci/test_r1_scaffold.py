"""Exercise the R1 gate with synthetic files in an isolated Git repository."""

from contextlib import chdir, redirect_stdout
import io
import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

import check_r1_scaffold as policy


class ScaffoldPolicyTest(unittest.TestCase):
    def setUp(self):
        directory = self.enterContext(tempfile.TemporaryDirectory())
        self.enterContext(chdir(directory))
        policy.git("init", "-q")
        policy.git("config", "user.email", "fixture@example.invalid")
        policy.git("config", "user.name", "R1 fixture")
        Path("drizzle/migrations/meta").mkdir(parents=True)
        Path("drizzle.config.ts").write_text("synthetic config\n")
        Path("drizzle/schema.ts").write_text("synthetic schema\n")
        Path("drizzle/migrations/0000_fixture.sql").write_text("-- synthetic; never executed\n")
        Path("drizzle/migrations/meta/_journal.json").write_text("{}\n")
        declarations = {"devDependencies": {"drizzle-kit": "0.x", "drizzle-orm": "0.x", "postgres": "^4.1.0"}}
        self.write_json("package.json", declarations)
        self.write_json("bun.lock", {
            "workspaces": {"": declarations},
            "packages": {name: [f"{name}@1.0.0", "", {}, "sha512-test"] for name in policy.TOOLING},
        })
        self.write_json("package-lock.json", {"packages": {"": {}}})
        self.commit("main fixture")
        self.enterContext(patch.object(policy, "BASELINE", policy.git("rev-parse", "HEAD").strip()))
        npm = {
            "packages": {"": declarations, **{
                f"node_modules/{name}": {
                    "version": "1.0.0",
                    "integrity": "sha512-test",
                    "resolved": f"https://registry.npmjs.org/{name}/-/{name}-1.0.0.tgz",
                }
                for name in policy.TOOLING
            }},
        }
        self.write_json("package-lock.json", npm)
        self.commit("reviewed lock repair")
        self.enterContext(patch.object(policy, "NPM_TOOLING_SHA256", policy.digest(policy.npm_tooling(npm))))

    @staticmethod
    def write_json(path, value):
        Path(path).write_text(json.dumps(value))

    @staticmethod
    def commit(message):
        policy.git("add", "-A")
        policy.git("commit", "-qm", message)

    def test_accepts_approved_scaffold_and_repaired_npm_records(self):
        with redirect_stdout(io.StringIO()):
            policy.main()

    def test_accepts_unrelated_package_changes(self):
        for path, key in [("package.json", None), ("bun.lock", "workspaces"), ("package-lock.json", "packages")]:
            value = json.loads(Path(path).read_text())
            manifest = value[key][""] if key else value
            manifest.setdefault("dependencies", {})["unrelated"] = "1.0.0"
            self.write_json(path, value)
        with redirect_stdout(io.StringIO()):
            policy.main()

    def test_rejects_added_migration(self):
        Path("drizzle/migrations/0001_unapproved.sql").write_text("-- synthetic\n")
        self.commit("add synthetic migration")
        with self.assertRaisesRegex(SystemExit, "A\tdrizzle/migrations/0001_unapproved.sql"):
            policy.main()

    def test_rejects_deleted_scaffold_file(self):
        Path("drizzle/schema.ts").unlink()
        self.commit("delete synthetic schema")
        with self.assertRaisesRegex(SystemExit, "D\tdrizzle/schema.ts"):
            policy.main()

    def test_rejects_modified_journal(self):
        Path("drizzle/migrations/meta/_journal.json").write_text('{"entries":[]}\n')
        self.commit("edit synthetic journal")
        with self.assertRaisesRegex(SystemExit, "M\tdrizzle/migrations/meta/_journal.json"):
            policy.main()

    def test_rejects_changed_tooling_declaration(self):
        value = json.loads(Path("package.json").read_text())
        value["devDependencies"]["postgres"] = "^4.2.0"
        self.write_json("package.json", value)
        with self.assertRaisesRegex(SystemExit, "package.json"):
            policy.main()

    def test_rejects_new_tooling_override(self):
        value = json.loads(Path("package.json").read_text())
        value["overrides"] = {"unrelated": {"drizzle-orm": "9.0.0"}}
        self.write_json("package.json", value)
        with self.assertRaisesRegex(SystemExit, "package.json"):
            policy.main()

    def test_rejects_replaced_bun_integrity(self):
        value = json.loads(Path("bun.lock").read_text())
        value["packages"]["drizzle-kit"][-1] = "sha512-unapproved"
        self.write_json("bun.lock", value)
        with self.assertRaisesRegex(SystemExit, "bun.lock"):
            policy.main()

    def test_rejects_replaced_npm_artifact_url(self):
        value = json.loads(Path("package-lock.json").read_text())
        value["packages"]["node_modules/drizzle-kit"]["resolved"] = "https://example.invalid/repack.tgz"
        self.write_json("package-lock.json", value)
        with self.assertRaisesRegex(SystemExit, "locked records"):
            policy.main()


if __name__ == "__main__":
    unittest.main()
