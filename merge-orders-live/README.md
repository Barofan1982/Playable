# Live Orders

Independent portrait HTML quality pilot, 2026-12-01.

Drag identical items to merge. Double-tap a completed requested item to submit both order items.

Two customers; four valid merges; 260 coins. The final board holds until Retry.

Controls: visible Auto Play and Retry; Space toggles Auto Play; Backspace retries. The first frame does not start Auto Play. On mobile, drag the floor to move in the business samples.

No BGM or music toggle. Effects and short character speech pause when hidden.

## Replacement interfaces

`window.JJPresentation.replacePortrait(person, dataURL)`, `replaceVoice(key, {src, text, duration, envelope})`, and `setEffectsAdapter(fn)`. Atlas frames are a 4×3 grid. Voice envelope is sampled at 30 Hz. Events: arrival, ready, thanks, wrong.

Character portraits are newly generated expression atlases based on local JJ Zuri and Chloe render references. This is sprite/expression animation with audio-envelope-driven mouth states, not native Live2D or Spine. The short customer voices are AI-generated with OpenAI gpt-4o-mini-tts and embedded as mono MP3. No online API is required at runtime. Item sprites come from the local JJ item library.

Asset details: [ASSET-NOTES.md](ASSET-NOTES.md).
