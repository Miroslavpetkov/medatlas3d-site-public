`studio.exr` — „Studio Small 08“ by Sergej Majboroda from [Poly Haven](https://polyhaven.com/a/studio_small_08), CC0 (public domain): a small studio lit by large softboxes and an octabox. The 1k (1024×512) file, re-saved as half-float EXR with DWAA compression (276 KB). Used as the image-based light of every 3D screen on quality Auto/High (src/core/hq.ts `studioEnv`, settings in src/core/lightRig.ts); on Low the generated RoomEnvironment stands in.

Earlier file (until Dec 2026): a 512×256 studio HDRI from Poly Haven via the `@pmndrs/assets` package (CC0).

For comparisons, `?env=<name>` loads `public/env/<name>.exr` instead (the file is not shipped; copy it there locally).
