# Pixel Puppy

## 2026-12-31 · 本次更新

- 保留首屏完整小狗、原打乱和还原流程。空格与 Auto Play 使用同一个入口，退格可重置。
- 保留原有分区收集音效。
- 先看小狗图案，再打乱并还原宝石。按空格或点 Auto Play 开始或暂停，按退格重置。

[打开试玩](index.html) · 3,219,672 字节 · 版本 play-f968bbbc52bc

## 2026-12-12 · Puppy Complete!

像素拼图结算，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。 竖屏标准宽度约占 61.8%，Logo 约占卡宽的 49%。

Look at the complete 32 × 32 puppy picture. Choose Shuffle & Play to scatter the gems. Each raised gem is slightly smaller than its cell so the target color remains visible around it. Tap a color patch to send its gems to the 100-slot belt, where gems return to exposed sockets of their own color. Tap Zoom for 2×, pinch on a phone or scroll the mouse wheel on the picture to go up to 4×. Drag to move the zoomed view and tap Fit to see the whole picture.

The 89 patches contain all 1,024 gems, with exactly the same color counts as the target. One pickup can push the belt over capacity. While that happens, matching gems already on the belt or waiting to enter can still fill their sockets. The round fails only when the belt remains full and can no longer place a gem. Auto Play chooses moves from the current board and uses the same actions as manual play. Retry returns to the picture preview. The complete image stays visible after the last gem lands.

The build reads each pixel directly from [the 32 × 32 puppy artwork](source/art/pixel-puppy-32.png). The earlier [café](source/art/pixel-cafe.json) and Sera and Oli [32 × 32](source/art/sera-oli-christmas-32.json) and [64 × 64](source/art/sera-oli-christmas.json) grids are available in the same source folder. To rebuild the offline HTML, run `node source/build.cjs` with FFmpeg, the local brand artwork, and `bgm_main_christmas.mp3` in the Juicy Journey project.

The supplied main MP3 is embedded at its original length and playback speed. It loops during play at 28% gain, starts with player input, and pauses when the page or ad is hidden. Retry returns to a silent picture preview.

## Interaction audio

[Audio event map](source/jj-audio-manifest.json) records M6 sources, conserved special effects and review status.
