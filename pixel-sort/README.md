# Christmas Pixel Sort

Look at the complete 64 × 64 Sera and Oli picture. Choose Shuffle & Play to replace every pixel with a gem of a different color. Tap a color patch to send its gems to the 100-slot belt, where gems return to exposed sockets of their own color. Zoom magnifies the picture for touch. Drag to pan and choose Fit to see the whole image again.

The 201 patches contain all 4,096 gems, with exactly the same color counts as the target. One pickup can push the belt over capacity. While that happens, matching gems already on the belt or waiting to enter can still fill their sockets. The round fails only when the belt remains full and can no longer place a gem. Auto Play chooses moves from the current board and uses the same actions as manual play. Retry returns to the picture preview. The complete image stays visible after the last gem lands.

The target grid comes from the supplied Juicy Journey Christmas illustration. The build uses [the 64 × 64 palette and grid](source/art/sera-oli-christmas.json) and [the color patch generator](source/level.cjs). To rebuild the offline HTML, run `node source/build.cjs` with FFmpeg, the local brand artwork, and `bgm_main_christmas.mp3` in the Juicy Journey project.

The supplied main MP3 is embedded at its original length and playback speed. It loops during play at 28% gain, starts with player input, and pauses when the page or ad is hidden. Retry returns to a silent picture preview.

## Interaction audio

[Audio event map](source/jj-audio-manifest.json) records M6 sources, conserved special effects and review status.
