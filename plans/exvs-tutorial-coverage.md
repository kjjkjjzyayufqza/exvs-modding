# EXVS Mod Project tutorial completion plan

## Baseline and scope

- Editor: [v0.1.18 source](https://github.com/kjjkjjzyayufqza/exvs-mod-project/tree/bfa501ad9b49e449606a7f27e405e5a41ba29dac). Inventory: [16 sidebar routes](https://github.com/kjjkjjzyayufqza/exvs-mod-project/blob/bfa501ad9b49e449606a7f27e405e5a41ba29dac/src/router/sidebarRouteUrls.ts), top-bar controls, nested editor tabs and menu actions.
- Documentation baseline: `95dad0f`, 21 pages per language, of which 8 are in Tutorials. Coverage is measured per usable workflow rather than per page or screenshot.
- Scope: the editor's offline support for MBON, GVS, EXVS2, EXVS2XB and EXVS2OB. Keep current live editions, credentials, protection bypasses and game deployment out of these tutorials. `XP` in the ledger identifies the EXVS2-family UI, not verified parity between editions.

## Coverage ledger

[Open the feature inventory](./exvs-tutorial-coverage.tsv). Each row identifies the relevant UI, edition, documentation status, owner, implementation batch and exit check or blocker.

**185 distinct workflow rows after merging shared features:** 18 covered, 6 need native proof, 67 have only an overview, 81 are missing, 7 are blocked, and 6 are out of scope.

- **Covered:** a specific procedure with matching evidence for the claimed operation.
- **Needs native proof:** actionable steps exist, but applicable screenshots or the exact save/reopen result are not demonstrated.
- **Overview:** a feature appears in a reference, menu list or screenshot without an actionable end-to-end procedure.
- **Missing:** no applicable procedure. **Blocked:** a fixture, supported runtime, or verified file capability is missing. **Out of scope:** no tutorial is planned for this operation.

## Work packages and order

| Batch | Target | Owners | Ready when |
| --- | --- | --- | --- |
| 1 | Repeatable offline workflows: paired material profiles, motion inspection, a one-field Workspace edit, and texture conversion | Model & Scene; Motion & Attachments; Workspace Tables & Missions; Platform & Utilities | Each selected action has a verified input, a native screenshot and an independently read result. |
| 2 | Dependency-heavy workflows: texture mapping and Scene imports, motion round-trip and attachments, character/Effect/Param tables, MBON and GVS archive/editor workflows | Same four lanes, coordinated by Dot | Workflows use the same edition and pinned references. Cross-edition reuse is allowed only where the UI and saved-file behavior were checked. |
| 3 | Remaining specialized work: auxiliary resources, scene and motion variants, audio/HUD/icons/mission/route tools, registries and utility editors | Same four lanes, with independent coverage review | Each remaining actionable row has a tutorial or a specific blocker with a condition for retry. |

The individual feature rows determine the queue. A higher batch does not block unrelated work whose fixtures are already available.

## Tutorial acceptance

1. Check the pinned UI and the edition before writing. Name the menu and button as shown in the editor.
2. Start from an untouched input and an isolated output. Demonstrate one meaningful change or verified read-only operation. For writes, save, reopen and compare the target with a passing control and unrelated records.
3. Use screenshots captured from the actual native EXVS editor at the key steps. Capture the English and Chinese UI; Japanese pages may use the English screenshots under the existing repository convention. Do not use screenshots of the documentation website as editor evidence.
4. Keep original game archives, binaries, publisher assets and owner-local evidence out of Git. Use original, publishable fixtures for new repository screenshots; identify them as examples. Keep private stock-file demonstrations private.
5. Keep all three MDX locales, page length, links and sidebar order in sync. Validate the exact candidate build, rendered screenshots and linked pages. Have a reviewer replay or inspect the claimed native result separately.
6. Mark editor validation and game runtime validation separately. A local readback is not an in-game test. Never mark a feature covered on source reading alone.

## Release control

Dot owns queue integration and the remote branch update. Authors stage their own files and evidence; they do not publish independently.

The inventory considers all sidebar routes and the header actions listed in the [route check](./exvs-tutorial-routes.tsv).

Initial execution: four feature lanes plus Evidence Retrofit are active, with a separate reviewer. Initial subjects are paired material profiles, motion preview and FBX exchange, character cost, resource aliases and NUTEXB, plus native proof for the existing static and repack tutorials and stale setup references. Work in progress does not change baseline status.

First release: [material mapping](../content/docs/tutorials/edit-material-mapping.en.mdx), [unit motion preview](../content/docs/tutorials/preview-unit-motion.en.mdx), [character HP](../content/docs/tutorials/edit-character-cost.en.mdx), [registry aliases](../content/docs/tutorials/resource-registry-alias.en.mdx), and [PNG to NUTEXB](../content/docs/tutorials/image-to-nutexb.en.mdx). The ledger keeps the baseline and delivery state in separate columns. Setup, Init, Workspace navigation and PS4 output guidance were also corrected.

Second release: [static Scene import](../content/docs/tutorials/import-static-scene-mesh.en.mdx), [motion FBX exchange](../content/docs/tutorials/exchange-unit-motion-fbx.en.mdx), [Character ID links](../content/docs/tutorials/copy-character-id-links.en.mdx), [GVS archive round-trip](../content/docs/tutorials/gvs-archive-roundtrip.en.mdx) and [MBON archive round-trip](../content/docs/tutorials/mbon-archive-roundtrip.en.mdx). The existing static FBX and repack guides now have native proof. See the ledger for partial workflows and the blocked motion-template preservation branch.

Third release: [add a unit from FBX](../content/docs/tutorials/add-unit-model-from-fbx.en.mdx), [Character Cost rows](../content/docs/tutorials/character-cost-row-lifecycle.en.mdx), [Motion Folder](../content/docs/tutorials/manage-motion-folder.en.mdx), [preview attachments](../content/docs/tutorials/attach-preview-models.en.mdx), [FHM2D Image View](../content/docs/tutorials/read-fhm2d-images.en.mdx). Partial branches remain visible in the feature ledger. Attachment alignment is not a visible deformation or game-runtime test.

Fourth release: [prepared SSBH folder](../content/docs/tutorials/replace-model-from-folder.en.mdx), [Striker slot](../content/docs/tutorials/edit-striker-slot.en.mdx), [trim and retime motion](../content/docs/tutorials/trim-retime-unit-motion.en.mdx), [standalone NUMATB](../content/docs/tutorials/edit-standalone-numatb.en.mdx), [FHM2D parser and structure selection](../content/docs/tutorials/match-fhm2d-structure.en.mdx). See the ledger for exact scope, fixture limitations and remaining branches.

Fifth release: [prepared-model-folder mesh route](../content/docs/tutorials/replace-model-from-folder.en.mdx), [FBX name-map export](../content/docs/tutorials/export-fbx-name-map.en.mdx), [template JSON generation](../content/docs/tutorials/generate-template-json.en.mdx), [unit motion playback](../content/docs/tutorials/control-unit-motion-playback.en.mdx), [Effect project Param file](../content/docs/tutorials/edit-effect-project-param.en.mdx). The standalone FBX tool saves JSON mappings but cannot rewrite FBX nodes in this release.

Sixth release: [remove an unused unit texture](../content/docs/tutorials/remove-unused-unit-texture.en.mdx), [promote a registry alias](../content/docs/tutorials/promote-registry-alias.en.mdx), [edit a Vernier Param value](../content/docs/tutorials/edit-vernier-param.en.mdx), [add and remove one MBON archive entry](../content/docs/tutorials/mbon-add-remove-entry.en.mdx), [edit NUHLPB helper constraints](../content/docs/tutorials/edit-model-helper-constraints.en.mdx). See the ledger for editor-native scope and remaining branches.

Seventh release: [edit one unit material profile](../content/docs/tutorials/edit-unit-material-profile.en.mdx), [create a dual NUMATB template](../content/docs/tutorials/create-unit-numatb-template.en.mdx), [look up a registered resource hash](../content/docs/tutorials/look-up-resource-hash.en.mdx), [copy a projectile depiction](../content/docs/tutorials/copy-projectile-depiction.en.mdx), [inspect typed MBON entries](../content/docs/tutorials/mbon-inspect-entries.en.mdx). See the ledger for editor-native scope and remaining branches.

Eighth release: [inspect Scene skeleton parentage](../content/docs/tutorials/inspect-scene-skeleton.en.mdx), [reload and reset unit motion previews](../content/docs/tutorials/reset-reload-unit-motion.en.mdx), [batch image-to-NUTEXB conversion](../content/docs/tutorials/batch-image-to-nutexb.en.mdx), [verify and repoint one GUI Collection reference](../content/docs/tutorials/repoint-gui-collection.en.mdx), [add or remove a GVS archive entry](../content/docs/tutorials/gvs-add-remove-entry.en.mdx), [export a visible Scene model to FBX](../content/docs/tutorials/export-scene-model-fbx.en.mdx). See the ledger for editor-native scope and remaining branches.

Ninth release: [inspect sampled bone transforms](../content/docs/tutorials/inspect-unit-motion-bones.en.mdx), [select available EXVS2 Init items](../content/docs/tutorials/batch-initialize-exvs2-workspace.en.mdx), [edit one signed Speed Param value](../content/docs/tutorials/edit-speed-param.en.mdx), [initialize selected MBON tables](../content/docs/tutorials/mbon-data-init-select.en.mdx), [remove a unit model from a disposable copy](../content/docs/tutorials/remove-unit-model.en.mdx). See the ledger for editor-native scope and remaining branches.

Tenth release: [add a body-first motion bundle](../content/docs/tutorials/add-motion-bundle.en.mdx), [look up a Card Icon index](../content/docs/tutorials/look-up-card-icon-index.en.mdx), [preview the right GUI texture slot](../content/docs/tutorials/preview-gui-texture.en.mdx), [import one known MBON content package](../content/docs/tutorials/mbon-known-content-import.en.mdx), [export one or all loaded unit models to FBX](../content/docs/tutorials/export-unit-model-fbx.en.mdx). Confirmed defects documented in prior releases now appear in yellow blocks beside their affected steps. See the ledger for editor-native scope and remaining branches.

Eleventh release: [edit a saved motion bundle](../content/docs/tutorials/edit-motion-bundle.en.mdx), [look up paired Stage Icons](../content/docs/tutorials/look-up-stage-icon-pairs.en.mdx), [edit one Hit Group reference](../content/docs/tutorials/repoint-hitgroup-reference.en.mdx), [initialize a selected GVS table](../content/docs/tutorials/gvs-data-init-select.en.mdx), [replace one shared Scene texture](../content/docs/tutorials/replace-shared-scene-texture.en.mdx). See the ledger for editor-native scope and remaining branches.

Twelfth release: [preview separate GVS archive motion members](../content/docs/tutorials/preview-gvs-motion-members.en.mdx), [edit a stage display name](../content/docs/tutorials/edit-stage-display-name.en.mdx), [edit an Interaction ID visual class](../content/docs/tutorials/edit-interaction-visual-class.en.mdx), [edit a GVS Character ID field](../content/docs/tutorials/gvs-character-id-table-field.en.mdx), [inspect Scene Properties and edit one material mapping](../content/docs/tutorials/edit-scene-model-properties.en.mdx). See the ledger for editor-native scope and remaining branches.

Thirteenth release: [search a Motion Folder inventory](../content/docs/tutorials/inspect-motion-folder-inventory.en.mdx), [replace one Card Icon](../content/docs/tutorials/replace-one-card-icon.en.mdx), [transfer one Param entry as JSON](../content/docs/tutorials/transfer-param-entry-json.en.mdx), [verify, mark clean or repack an MBON package](../content/docs/tutorials/mbon-verify-mark-clean-repack.en.mdx), [save and reopen an added Scene object](../content/docs/tutorials/save-new-scene-object.en.mdx). See the ledger for editor-native scope and remaining branches.

Fourteenth release: [overwrite one single motion clip deliberately](../content/docs/tutorials/overwrite-single-motion-clip.en.mdx), [edit a Series name and check its icon](../content/docs/tutorials/edit-series-name-and-check-icon.en.mdx), [edit a Bullet Param visual scale](../content/docs/tutorials/edit-bullet-visual-scale.en.mdx), [open a GVS model, skeleton and texture](../content/docs/tutorials/gvs-open-model-package.en.mdx), [edit one existing Scene placement](../content/docs/tutorials/edit-stage-placement-row.en.mdx). See the ledger for editor-native scope and remaining branches.

Fifteenth release: [preview two bound motion channels](../content/docs/tutorials/preview-multi-model-motion-bundle.en.mdx), [preview a camera shot and edit FOV](../content/docs/tutorials/preview-camera-clip-and-edit-fov.en.mdx), [edit one Character List display name](../content/docs/tutorials/edit-character-list-name.en.mdx), [validate and repack one GVS model package](../content/docs/tutorials/gvs-validate-repack-model.en.mdx), [preview and save one lighting scalar](../content/docs/tutorials/preview-and-save-scene-lighting.en.mdx). See the ledger for editor-native scope and remaining branches.

Sixteenth release: [initialize, search and open a prepared map](../content/docs/tutorials/open-stage-from-map-library.en.mdx), [clone one 009gui pack and assign it to one Character List field](../content/docs/tutorials/clone-character-gui-field.en.mdx), [shorten and write one GVS motion member](../content/docs/tutorials/write-gvs-motion-end-frame.en.mdx), [edit one GVS Workspace Camera table field](../content/docs/tutorials/gvs-workspace-camera-table.en.mdx), [edit and export one Voice Order Table cue](../content/docs/tutorials/edit-voice-order-cue-and-export.en.mdx). See the ledger for editor-native scope and remaining branches.

Seventeenth release: [preview and save a scene spawn marker](../content/docs/tutorials/edit-scene-spawn-marker.en.mdx), [associate one Navi costume artwork](../content/docs/tutorials/associate-navi-costume-art.en.mdx), [import FBX motion into a selected GVS member](../content/docs/tutorials/import-gvs-motion-fbx.en.mdx), [change one GVS stage display name](../content/docs/tutorials/gvs-stage-list-rename.en.mdx), [edit one voice file path](../content/docs/tutorials/edit-one-voice-file-path.en.mdx). See the ledger for editor-native scope and remaining branches.

Eighteenth release: [preview an original mission source on a prepared map](../content/docs/tutorials/preview-scene-mission.en.mdx), [validate and save one linear mission delay](../content/docs/tutorials/edit-linear-mission-delay.en.mdx), [batch convert one FBX and one DAE with shared manual settings](../content/docs/tutorials/batch-convert-scene-meshes.en.mdx), [change one GVS Triad briefing timer](../content/docs/tutorials/gvs-triad-briefing-time-limit.en.mdx), [point one voice slot at an existing VOT](../content/docs/tutorials/relink-existing-voice-slot-vot.en.mdx). See the ledger for editor-native scope and remaining branches.

Nineteenth release: [replace one scene companion model while retaining placement](../content/docs/tutorials/replace-existing-scene-model.en.mdx), [rename one OB Triad course variant](../content/docs/tutorials/edit-ob-triad-course-name.en.mdx), [add an original scene texture and verify a material path](../content/docs/tutorials/assign-scene-texture-from-png.en.mdx), [change one GVS Raw Path ID filename](../content/docs/tutorials/gvs-raw-path-id-file-name.en.mdx), [change one BGM cue label CRC and check its HUD reference](../content/docs/tutorials/change-bgm-cue-and-check-hud.en.mdx). See the ledger for editor-native scope and remaining branches.

Twentieth release: [extract or reuse an isolated EXVS Common workspace](../content/docs/tutorials/open-exvs-common-workspace.en.mdx), [repack and independently reread one selected workspace pack](../content/docs/tutorials/repack-selected-workspace-packs.en.mdx), [replace one GVS Unit Model texture](../content/docs/tutorials/replace-gvs-unit-texture.en.mdx), [inspect one GVS Mission MSC and cancel conversion](../content/docs/tutorials/gvs-mission-msc-inspect.en.mdx), [edit one BGM HUD title and music ID](../content/docs/tutorials/edit-bgm-hud-title-and-music-id.en.mdx). See the ledger for editor-native scope and remaining branches.

Twenty-first release: [check and edit one Vernier binding](../content/docs/tutorials/check-and-edit-vernier-binding.en.mdx), [verify one original OB Unit MSC round trip](../content/docs/tutorials/verify-ob-msc-roundtrip.en.mdx), [edit one GVS Unit Model Param field](../content/docs/tutorials/gvs-unit-model-param-field.en.mdx), [trace saved original sound references without writes](../content/docs/tutorials/trace-saved-sound-links.en.mdx), [inspect the registered animation selected as an effect copy dependency](../content/docs/tutorials/check-effect-motion-dependency.en.mdx). See the ledger for editor-native scope and remaining branches.

Twenty-second release: [restore a scene object order and repair one placement reference](../content/docs/tutorials/restore-scene-object-order.en.mdx), [replace one existing Unit weapon HUD icon without renumbering](../content/docs/tutorials/replace-unit-hud-icon.en.mdx), [copy one original static OB effect into a separate workspace](../content/docs/tutorials/copy-ob-effect-between-folders.en.mdx), [update one Pilot Voice Bank cue length and verify the single-pack output](../content/docs/tutorials/match-pilot-voice-cue-length.en.mdx), [exercise an isolated original Bone Explorer pose and reset](../content/docs/tutorials/pose-unit-preview-joint.en.mdx). See the ledger for editor-native scope and remaining branches.

Close the plan only when all in-scope rows are covered or carry a precise blocker, owner and restart condition.
