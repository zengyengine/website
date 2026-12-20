# Remote development

> **Availability:** Optional development tooling; v0.2.0 targets SDK 0.4.x; v0.1.0 targets SDK 0.3.x.

The [Remote package](https://github.com/zengyengine/remote) exposes inspection and development infrastructure. Import the package explicitly in a development application: its `createZengyModule` factory builds the `remote` module against the project's SDK dependency (`engine`, `dev_tools`, `picking` and `log`), and `remote.module()` registers the `engine.remote/1` capability. It is not an integrated namespace of the independent SDK and should not be required by a production game.

Do not expose inspection endpoints to untrusted networks without reviewing transport, authentication and access policy. This is not a multiplayer game networking framework.

## See also

- [Using packages](../using-packages.md)
