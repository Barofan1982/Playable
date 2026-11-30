# Order Merge asset notes

<!-- jj-20261130 -->
## 当前版本 · 2026-11-30

本版采用用户提供的圣诞合影（原图 941 × 1672），内嵌 WebP。奖励结算后，从画面中心展开 0.75 秒金色光圈，显示完整圣诞静态海报并定格。

<!-- /jj-20261130 -->

The reference is the user-owned video `JJ-en-254-merge多订单提交-赵翰禹-S-v1-20260902.mp4`. Reference frames are retained locally for composition and timing inspection. The runtime implements interactive merging and order submission; it does not play reference footage as gameplay.

Food, fruit, milk, popcorn, baking, salad, cake, energy, gem, gift and preparation-table images come from the user's local `Juicy Journey/棋子` collection. Half-body portraits use Sera, Kai, Zoey and Sophia from `Juicy Journey/人物立绘`. Source paths and crop bounds are recorded in the local `source/asset-manifest.json`. Crops preserve the alpha channel, image proportions and rendered lighting; only compressed WebP variants are embedded.

The warm shop setting, board, order cards, money counters, coin-flight paths and interaction effects are independently drawn. The muted shared JJ end-card uses the user's previously supplied promotional video. No background music or remote runtime assets are included.

The energy resource uses local `chess_50104.png` (two bolts) and `chess_50105.png` (three bolts). Gems use `chess_50203.png` (two gems) and `chess_50204.png` (three gems). Both resource tiers retain their local artwork and alpha transparency. Base resources redeem for 15 and the merged tier for 30; merging resources itself costs no energy.
