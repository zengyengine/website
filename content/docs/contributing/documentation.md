# Documentation contributions

Write in English, start with a practical task, show commands and public APIs that exist, and link to the reference and source. Mark partial and provider-dependent behavior. Use Zig Build for current project instructions; keep the Zengy 0.3 CLI guide in the versioned archive and do not present it as the current setup flow.

Keep architecture plans, audits, and temporary handoffs out of the user documentation. Update the central manual and keep directory indexes short. Check links and execute complete examples when possible; identify code fragments that are not standalone.

When a change touches a public SDK declaration or its behavior, update its `///` doc comments in the engine and run `zig build docs -Dzengy-profile=headless` and `zig build docs-check -Dzengy-profile=headless`. The generated API reference (`zig-out/docs/`) is the source for signatures; do not copy generated signatures into hand-written pages.
