# Juice Line

Independent portrait HTML quality pilot, 2026-12-01.

Supply fruit, collect bottled juice, deliver to the counter, carry cash to upgrades.

Serve 18 customers and purchase all three upgrades. A full unattended belt jams and fails.

Controls: visible Auto Play and Retry; Space toggles Auto Play; Backspace retries. The first frame does not start Auto Play. On mobile, drag the floor to move in the business samples.

No BGM or music toggle. Effects and short character speech pause when hidden.

## Replacement interfaces

`window.JJBusiness.replaceCharacter(gltfJSON, optionalAdapter)` and `setEffectsAdapter(fn)`. A character adapter returns `{group, animate(dt, speed, time, carriedCount, cash)}`. The current default assumes the Quaternius Humanoid bone names; an official JJ rig requires a matching adapter. Effects: pick, merge, serve, coin, pay, unlock, bad.

Character art prototype: an actual skinned humanoid mesh from Quaternius Universal Base Characters Standard, CC0 1.0, with custom Sera-inspired hair, bow, fitted clothing, floral skirt material and procedural skeletal walk/carry animation. This is not a JJ official character model and does not claim matching original-game model fidelity. Environment meshes and effects are authored in code. The shared base mesh was verified against its included CC0 license; 22,340 triangles including custom clothing and hair, one armature, no missing textures on Blender import.

Asset details: [ASSET-NOTES.md](ASSET-NOTES.md).
