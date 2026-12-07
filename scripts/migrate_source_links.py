#!/usr/bin/env python3
"""Keep the website as the source of authored manuals; link source code to its owner."""
from pathlib import Path
import re
import shutil

owners = {
    "packages/character/": "character",
    "packages/navigation/": "navigation",
    "packages/physics/jolt/": "physics-jolt",
    "packages/scripting/python/": "scripting-python",
    "packages/ui/markup/": "ui-markup",
    "packages/remote/": "remote",
}
def source_url(path):
    for prefix, owner in owners.items():
        if path.startswith(prefix):
            return f"https://github.com/zengyengine/{owner}/blob/main/{path[len(prefix):]}"
    if path.startswith("docs/"):
        return "https://github.com/zengyengine/website/blob/main/content/" + path
    return "https://github.com/zengyengine/zengy/blob/main/" + path

for p in Path("content/docs").rglob("*.md"):
    s = p.read_text()
    s = re.sub(r'https://github\.com/fhorray/zengy/blob/[a-f0-9]{40}/([^\s)]+)', lambda m: source_url(m[1]), s)
    s = s.replace("https://github.com/fhorray/zengy", "https://github.com/zengyengine/zengy")
    p.write_text(s)
p = Path("content/docs/contributing/repository-structure.md")
s = p.read_text().replace("| \x60packages/\x60 | Optional source integrations; not all are installable |", "| Official package repositories | Independent source integrations under [zengyengine](https://github.com/zengyengine) |").replace("| \x60docs/\x60 | Public manuals, reference and contribution guides only |", "| Website repository | Public manuals, reference and contribution guides |").replace("classification table in \x60packages/README.md\x60", "classification table in \x60build/module-classification.md\x60")
p.write_text(s)
Path("content/docs/cli/add.md").write_text("""# zengy add

\`\`\`sh
zengy add physics-jolt
zengy add navigation
zengy add owner/repository@v1.0.0
zengy add ./my-native-package
\`\`\`

Official package identities are part of the SDK. Optional standalone packages resolve a compatible published version through the [official registry](https://github.com/zengyengine/registry). Registry metadata identifies an immutable source commit, Zig package hash, SDK version and native ABI when applicable. A missing compatible release is an explicit error, not a fallback to a moving branch. The bundled Character, Python, UI Markup and Remote integrations are already present in the composed SDK.

Native plugins are compiled into shared libraries under \x60.zengy/plugins/\x60. Navigation is a Zig module and needs a Zig project. Its source dependency is added to the project's manifest; import and module registration remain explicit. Only install trusted source code. For local SDK development, \x60--fork=/path/to/zengy\x60 overrides the package's SDK checkout. Official package versions no longer use \x60--ref\x60.

The command does not edit the plugin list in \x60game.toml\x60 or automatically register arbitrary Zig modules.

## See also

- [CLI](README.md)
- [Official packages](../packages/official/README.md)
- [Installer source](https://github.com/zengyengine/zengy/blob/main/tools/cli/install.zig)
""".replace("\\\`", "\`"))
p = Path("content/docs/packages/official/physics-jolt.md")
s = p.read_text()
start = s.index("Jolt 5.7.0")
end = s.index("\n\n## See also", start)
s = s[:start] + "Jolt 5.7.0 is the primary native solver. The official package has its own build, tests, SDK compatibility pin and release metadata. Install a published compatible release with \x60zengy add physics-jolt\x60. The backend wires rigid bodies, separate colliders and shapes, forces, impulses, sleep, multi-hit rays, shape casts, overlaps, joint lifecycle, event draining, contact hooks and debug draw. Consult the actual provider capabilities and tests for feature-specific limitations; the whole upstream Jolt API is not exposed automatically." + s[end:]
p.write_text(s)
p = Path("content/docs/packages/official/README.md")
s = p.read_text()
s = s.replace("Official source integrations. Availability distinguishes installable solver packages from bundled SDK functionality.", "Official integrations are maintained in separate repositories. The [registry](https://github.com/zengyengine/registry) records source snapshots and compatible published releases; the engine composes bundled integrations from immutable source snapshots.")
p.write_text(s)
# Eliminate the copied internal source documentation appendix.
for path in ("content/apps", "content/examples", "content/packages", "content/src"):
    if Path(path).exists():
        shutil.rmtree(path)
for path in ("content/README.md", "content/CONTRIBUTING.md"):
    Path(path).unlink(missing_ok=True)
p = Path("scripts/generate_docs.py")
s = p.read_text()
s = s.replace("BASE = 'https://github.com/fhorray/zengy/blob/1ca549efea4f577a7674b0d8fa34eb70ef8459d5/'", "BASE = 'https://github.com/zengyengine/zengy/blob/main/'")
anchor = "files = {p.relative_to(SOURCE).as_posix(): p for p in SOURCE.rglob('*.md')}"
s = s.replace(anchor, anchor + "\n\n" + """PACKAGE_OWNERS = {
    'packages/character/': 'character',
    'packages/navigation/': 'navigation',
    'packages/physics/jolt/': 'physics-jolt',
    'packages/scripting/python/': 'scripting-python',
    'packages/ui/markup/': 'ui-markup',
    'packages/remote/': 'remote',
}

def source_url(target):
    for prefix, owner in PACKAGE_OWNERS.items():
        if target.startswith(prefix):
            return f'https://github.com/zengyengine/{owner}/blob/main/' + quote(target[len(prefix):], safe='/')
    return BASE + quote(target, safe='/')
""")
s = s.replace("BASE + quote(target, safe='/') + ('#'+u.fragment if u.fragment else '')", "source_url(target) + ('#'+u.fragment if u.fragment else '')")
start = s.index("extra = build_tree(")
end = s.index("flat = ['/learn']", start)
s = s[:start] + s[end:]
s = s.replace("pinned source files outside the archive", "source files in their owning repositories")
p.write_text(s)
