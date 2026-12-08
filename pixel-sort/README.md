# Pixel Café

Look at the complete 32 × 32 café picture. Choose Shuffle & Play to scatter the gems. Each raised gem is slightly smaller than its cell so the target color remains visible around it. Tap a color patch to send its gems to the 100-slot belt, where gems return to exposed sockets of their own color. Tap Zoom for 2×, pinch on a phone or scroll the mouse wheel on the picture to go up to 4×. Drag to move the zoomed view and tap Fit to see the whole picture.

The 69 patches contain all 1,024 gems, with exactly the same color counts as the target. One pickup can push the belt over capacity. While that happens, matching gems already on the belt or waiting to enter can still fill their sockets. The round fails only when the belt remains full and can no longer place a gem. Auto Play chooses moves from the current board and uses the same actions as manual play. Retry returns to the picture preview. The complete image stays visible after the last gem lands.

The café is drawn directly on the 32 × 32 grid. Run [the drawing script](source/art/make-cafe.cjs) to regenerate [the café palette and grid](source/art/pixel-cafe.json). The earlier Sera and Oli [32 × 32](source/art/sera-oli-christmas-32.json) and [64 × 64](source/art/sera-oli-christmas.json) grids are available in the same source folder. To rebuild the offline HTML, run `node source/build.cjs` with FFmpeg, the local brand artwork, and `bgm_main_christmas.mp3` in the Juicy Journey project.

The supplied main MP3 is embedded at its original length and playback speed. It loops during play at 28% gain, starts with player input, and pauses when the page or ad is hidden. Retry returns to a silent picture preview.

## Interaction audio

[Audio event map](source/jj-audio-manifest.json) records M6 sources, conserved special effects and review status.
