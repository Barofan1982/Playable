# Asset provenance

Logo, coin, item and resource sprites come from the local Juicy Journey asset library. Original paths and alpha crop bounds are recorded in source/assets.json. Art retains the rendered materials and source aspect ratio; it is not replaced with flat vector food icons.

Half-body expression atlases were generated using the local official Zuri-3d.png, Kai-3d.png and Chloe-3d.png references under Juicy Journey/3d人设. A newly generated tropical cafe scene forms the background. The atlases are technically registered before use; they are not original-game animation rigs. Twelve expressions are arranged in four columns and three rows.

Six brief English character clips are AI-generated with OpenAI gpt-4o-mini-tts. Source text, duration and mouth cues are stored in source/audio/manifest.json. Voice assets use embedded mono MP3. Runtime requires no API key or network. Mouth timing was extracted using [Rhubarb Lip Sync](https://github.com/DanielSWolf/rhubarb-lip-sync); the browser uses the resulting JSON and does not load Rhubarb.

Gameplay effects are authored with Web Audio oscillators and short filtered noise. No BGM is included.

Reference family M02: the 7×9 merge board and simultaneous customer orders. The remake intentionally changes the branded art, starts without already-completed requested products, uses two products per customer, and awards coins on completed orders. It does not claim frame-identical reconstruction of the original recording.

The source and rejection context are retained in the [Feishu selection/review document](https://wccbj09ag5.feishu.cn/docx/TpyMdjszPoSWgPxNr5Nc5KmKnPf).
