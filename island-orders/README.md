# Island Orders

Independent Juicy Journey portrait merge playable, rebuilt 2026-12-01 from the M02 board-order reference.

Drag two identical same-level items together to create one upgraded product. Each of the three customers requests two products; all six requested products are absent at the start. Double-tap a requested finished product to deliver both, tap the ready order, or drag a requested product onto its customer. Unrelated products cannot be dropped into an order. Finished products are highlighted on the board and checked on the order card.

Nine food merges complete the three initial orders. Order rewards total 480 coins, counted as the flying coins reach the wallet. The completed board holds indefinitely. There is no CTA, automatic navigation, or return-to-list control.

Auto Play uses legal actions on the current board. Pause and resume using the same button or Space. At the ending, AUTO REPLAY starts a new automatic demonstration; RETRY or Backspace resets to the first frame without starting playback. Auto Play never starts on load. Mobile has visible 44-pixel controls; landscape contains the entire portrait composition.

Supply makers cost one energy per ingredient and supply unmet product families. Food merges cost no energy. Same-level energy and gems merge two into one; double-tap to claim 15 before merging or 30 after merging. A single tap never claims a resource. A genuinely unrecoverable board displays failure and can be retried.

No background music or music switch. User-triggered gameplay effects pause when the page is hidden. Character speech is disabled and its audio is excluded from release HTML after the generic voice casting was rejected. All runtime assets are embedded; index.html works offline and is below 5,000,000 bytes.

## Character presentation

Zuri, Kai and Chloe use half-body artwork based on official local JJ references, registered expression atlases, a constrained neck/head mesh, blinking, gaze/attention movement and a short completion nod. Chloe uses a separate 154×154 portrait box instead of the adult 188×188 box (18% smaller), with a lower top position and her face above the order card. Her source artwork retains its aspect ratio. Speech-driven mouth changes remain inactive while character speech is disabled. This is custom Canvas 2D character animation, not native Live2D, Spine, or a 3D skeletal model.

## Build and replacement interfaces

Run `node source/build.cjs` to rebuild the standalone HTML. Run `node source/rules-qa.cjs` to check the game rules. Source asset provenance is in source/assets.json and [ASSET-NOTES.md](ASSET-NOTES.md). source/audio/policy.json disables character speech and requires an explicitly approved list of voice keys before any speech can be embedded. Restoring the rejected files alone cannot re-enable them.

- `window.__JJ.replacePortrait(person, image)`: replace a 4×3 registered expression atlas; update the eye/mouth/neck coordinates in source/portraits.js when its geometry changes.
- `window.__JJ.replaceVoice(key, {src, text, duration, mouthCues})`: replace a customer clip and its `{start,end,value}` phoneme cues. Keys: zuri.request/thanks, kai.request/thanks, chloe.request/thanks.
- `window.__JJ.setEffectsAdapter((event, audioContext, outputGain) => {})`: replace synthesized effects. Events: merge, serve, coin, claim, wrong, win, generate and tap.

`?review` enables recording and isolated character study tools. It does not change normal gameplay.

## Verification

Verified real mouse drag/double-tap delivery through all three orders; CDP mobile touch with reverse merges and relocated products; rejection of unrelated products dropped into ready orders; 15/30 resource collection; Auto Play interruption and recovery; hidden/pause freeze; 320×568, 390×844 and 844×390 layouts; offline completion without HTTP requests. Rule checks also cover 30 perturbed board arrangements and duplicate-reward prevention.

The visual review and uncut manual/character recordings are in the [Feishu review document](https://wccbj09ag5.feishu.cn/docx/TpyMdjszPoSWgPxNr5Nc5KmKnPf). This is the rebuilt core sample; the earlier rejected business pilots remain outside the production catalog.
