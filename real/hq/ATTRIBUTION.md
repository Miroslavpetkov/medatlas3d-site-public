# public/real/hq — baked bones

`<region>-<level>.glb`: light bone meshes with baked colour, normal and ORM maps, made by
`scripts/skeleton-hq/` (bake.py → pack.mjs) from Z-Anatomy's `Startup.blend`
(github.com/Z-Anatomy/Models-of-human-anatomy).

- Source: **Z-Anatomy**, CC BY-SA 4.0, based on **BodyParts3D** © The Database Center for Life
  Science (DBCLS), CC BY 4.0.
- These files are adaptations (decimated meshes, baked maps) and are shared under the same
  licence, **CC BY-SA 4.0**, with the same attribution as `public/body/ATTRIBUTION.md`.
- Open question before charging money: Z-Anatomy's `License.txt` now points to a separate
  "Z-LICENSE" document with options for commercial use; the 2023 `Startup.blend` was published
  under CC BY-SA 4.0. To be checked.

Loaded by `src/core/bakedBones.ts` at Auto (`*-auto.glb`) and High (`*-high.glb`); never at Low or `?fx=0`.
