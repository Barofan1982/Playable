# Island Orders

## 2026-12-12 · All Orders Served!

三份订单完成且 480 金币到账，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。 竖屏标准宽度约占 61.8%，Logo 约占卡宽的 49%。

Independent Juicy Journey portrait merge playable, rebuilt 2026-12-01 from the M02 board-order reference.

Drag two identical same-level items together to create one upgraded product. Each of the three customers requests two products; all six requested products are absent at the start. Double-tap a requested finished product to deliver both, tap the ready order, or drag a requested product onto its customer. Unrelated products cannot be dropped into an order. Finished products are highlighted on the board and checked on the order card.

Nine food merges complete the three initial orders. Order rewards total 480 coins, counted as the flying coins reach the wallet. After all coins arrive, the completed board stays behind a reward card. Only a tap on DOWNLOAD opens the store.

Auto Play uses legal actions on the current board. Space toggles the demonstration. Backspace resets to the first frame without starting playback. Auto Play never starts on load. Mobile uses single and two-finger holds with no visible toolbar; landscape contains the entire portrait composition.

Supply makers cost one energy per ingredient and supply unmet product families. Food merges cost no energy. Same-level energy and gems merge two into one; double-tap to claim 15 before merging or 30 after merging. A single tap never claims a resource. A genuinely unrecoverable board displays failure and can be retried.

Cozy Afternoon Jazz starts on interaction. User-triggered gameplay effects pause when the page is hidden. Character speech is disabled and its audio is excluded from release HTML after the generic voice casting was rejected. All runtime assets are embedded; index.html works offline and is below 5,000,000 bytes.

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

## 音效审查更新 · 2026-12-08

本次按真实事件取用自有音效库，排除静音文件；按产物等级配音，不按累计合成次数或旧“两级一档”规则。结果LV2–LV12一一对应M6 02–12，超出部分按用户确认复用最高档。没有合成升级的消除玩法只使用相应消除提示，不虚构等级。

现有BGM、角色语音政策及CTA素材保持；新增处理仅涉及事件语义、首触、隐藏/恢复、重试、结束及混音。保留的短错误音和特殊原声已在逐事件报告说明。

- 当前音效manifest：`source/audio/effects-manifest.json`。
- 从集合根目录独立重建：`node island-orders/source/build.cjs`。旧共享构建器生成的版本需再应用本目录音效补丁；不要直接覆盖本版本。
- 本地审查记录：`../../音效/审查协同/20261208/christmas/`，含逐事件CSV、等级映射、原始来源哈希、真实浏览器录音与测试限制。
- 本样例的音效审查结果随2026-12-11修复版本同步；其它样例仍按协同安排处理。


## 2026-12-11 反馈修复

加入Cozy Afternoon Jazz轻爵士音乐，使用80kbps立体声AAC；首次真实操作后响起，暂停/后台保留进度，结束900ms淡出，重试等待下一次操作。合成按产物等级使用素材库M6声音，保持逐级独立映射。角色配音仍关闭。

本版使用趣滋滋公司API开发并审查；全部媒体内嵌，单文件严格小于5,000,000字节。已在桌面Chromium完成完整玩法、暂停/恢复、重试与横竖屏检查；真实移动广告WebView尚未实机验收。


## 2026-12-12 反馈修复

隐藏Auto Play和Retry按钮，使用Space、Backspace以及单指/双指长按。BGM增益0.18→0.50，约提高8.9 dB；保留原曲、M6逐级合成音效与暂停/恢复规则。双指移动取消长按重试。

本次使用趣滋滋公司API开发和静态复核；全部媒体内嵌，HTML严格小于5,000,000字节。已完成离线Chromium真实触摸、完整流程和相关视口检查。声音已验证实际输出与音量，当前运行环境不支持主观听感验收；移动广告WebView尚未实机检查。

## 2026-12-12 布局与交互修正

下移 NPC、订单卡和棋盘，移除原按钮留白和底部色带。长屏扩展海岛背景，顶部资源栏固定，点击与奖励飞行位置同步。

720×1280 设计尺寸下玩法区下移 104 像素，棋盘底边留 18 像素。实测三单共计 480 金币。

## 2026-12-12 画面调整

三位顾客上移，肩膀和上身露出更多。保留订单卡与棋盘的位置，点击顾客或卡片均可交付。

按 720 像素设计宽度，Zuri 和 Kai 的人物框顶边上移 35 像素，Chloe 上移 18 像素。人物底边藏入卡片，点击区域跟随头像。原来的底部间距、体力、奖励与键盘控制保持不变。

## 2026-12-12 订单完成弹窗

三单完成并且最后一枚金币入账后，保留棋盘 460 毫秒，再弹出海岛咖啡店结算卡。使用本关果汁、果冻和水果甜点、Logo、金币、咖啡店场景与 Juicy Journey 的 hot_en_full-ui.woff 字体。下载按钮在进场动画结束后启用。没有自动跳转、全屏跳转或自绘关闭按钮。

玩家点击 DOWNLOAD 后，广告容器通过 mraid.open 打开对应商店，普通网页在新标签打开。Android 指向 Google Play 的 com.quzizi.juicyjourney.google，其余设备默认 App Store 的 6790619552。空格控制演示，Backspace 重置，按钮外单指长按演示、双指长按重试。测试覆盖桌面浏览器、模拟手机视口与模拟 MRAID，未在真实广告 SDK 内运行。
