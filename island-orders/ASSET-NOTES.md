# Asset provenance

Logo, coin, item and resource sprites come from the local Juicy Journey asset library. Original paths and alpha crop bounds are recorded in source/assets.json. Art retains the rendered materials and source aspect ratio; it is not replaced with flat vector food icons.

Half-body expression atlases were generated using the local official Zuri-3d.png, Kai-3d.png and Chloe-3d.png references under Juicy Journey/3d人设. A newly generated tropical cafe scene forms the background. The atlases are technically registered before use; they are not original-game animation rigs. Twelve expressions are arranged in four columns and three rows.

Six brief English character clips were AI-generated with OpenAI gpt-4o-mini-tts. The user rejected this voice casting, particularly the child's voice, because it did not fit the characters. These clips are retained as rejected source history and are excluded from release HTML by source/audio/policy.json. Source text, duration and mouth cues remain in source/audio/manifest.json; this does not constitute voice approval. Mouth timing was extracted using [Rhubarb Lip Sync](https://github.com/DanielSWolf/rhubarb-lip-sync). Voice and lip-sync interfaces remain available for future approved assets; the current release has no character speech or speech-driven mouth animation.

The game uses M6 gameplay sounds and Cozy Afternoon Jazz. The win and invalid-move cues retain their original Web Audio effects.

Reference family M02: the 7×9 merge board and simultaneous customer orders. The remake intentionally changes the branded art, starts without already-completed requested products, uses two products per customer, and awards coins on completed orders. It does not claim frame-identical reconstruction of the original recording.

The source and rejection context are retained in the [Feishu selection/review document](https://wccbj09ag5.feishu.cn/docx/TpyMdjszPoSWgPxNr5Nc5KmKnPf).

## M6音效来源 · 2026-12-08

当前项目音效从`D:/Test/Juicy Journey/音效/音效库.json`按真实事件取用。原文件不变；项目副本转为24kHz单声道MP3（主要48kbps，紧预算两款32kbps），完整来源、SHA256、源表行号、增益及保留项见`source/audio/effects-manifest.json`和协同逐事件CSV。BGM、图像、字体、动画及CTA视频未替换。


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
