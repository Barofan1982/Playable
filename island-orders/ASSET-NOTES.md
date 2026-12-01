# Asset provenance

Logo, coin, item and resource sprites come from the local Juicy Journey asset library. Original paths and alpha crop bounds are recorded in source/assets.json. Art retains the rendered materials and source aspect ratio; it is not replaced with flat vector food icons.

Half-body expression atlases were generated using the local official Zuri-3d.png, Kai-3d.png and Chloe-3d.png references under Juicy Journey/3d人设. A newly generated tropical cafe scene forms the background. The atlases are technically registered before use; they are not original-game animation rigs. Twelve expressions are arranged in four columns and three rows.

Six brief English character clips were AI-generated with OpenAI gpt-4o-mini-tts. The user rejected this voice casting, particularly the child's voice, because it did not fit the characters. These clips are retained as rejected source history and are excluded from release HTML by source/audio/policy.json. Source text, duration and mouth cues remain in source/audio/manifest.json; this does not constitute voice approval. Mouth timing was extracted using [Rhubarb Lip Sync](https://github.com/DanielSWolf/rhubarb-lip-sync). Voice and lip-sync interfaces remain available for future approved assets; the current release has no character speech or speech-driven mouth animation.

Gameplay effects are authored with Web Audio oscillators and short filtered noise. No BGM is included.

Reference family M02: the 7×9 merge board and simultaneous customer orders. The remake intentionally changes the branded art, starts without already-completed requested products, uses two products per customer, and awards coins on completed orders. It does not claim frame-identical reconstruction of the original recording.

The source and rejection context are retained in the [Feishu selection/review document](https://wccbj09ag5.feishu.cn/docx/TpyMdjszPoSWgPxNr5Nc5KmKnPf).
