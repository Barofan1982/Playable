# 素材来源与处理

- UI：`D:/Test/Juicy Journey/主界面/棋盘1080_0320.psd`。使用棋盘866、订单597/561、主角卡522、资源栏255、体力261、金币254、钻石249、等级266、提交按钮566、生成器829与背景869。原PSD与拆层PNG均未覆盖。
- 12级水果：PSD现有节点与`D:/Test/Juicy Journey/棋子/水果棋子/chess_10101.png`至`chess_10112.png`同套官方棋子补齐。界面订单等级与奖励为试玩设计。
- 人物：`D:/Test/Juicy Journey/order_gif`里的Chloe、Zoey、Kai、Sera；沿用本地GIF实验的RGB/Alpha压缩片段，共11段、12fps，原始总视频1,273,377字节。Canvas重建透明通道，入场/待机/交单按状态切换。未使用本地实验的玩法或发布入口。
- 字体：hot_en_full.ttf导出的UI WOFF，沿用已确认数字高度修正版。
- 音效：沿用christmas-orders已替换的Mystery Town生成、分级合成、订单齐备、提交、金币等MP3。保留各自语义，无背景音乐。LV2与LV3共用第一音阶，随后每两个等级提升一档，LV12使用第六档。
- 手势与资源球：沿用用户提供的合成手及已确认的钻石、体力、+8/+16/+32素材。没有+64球。
- 所有新增网页图片转为WebP，压缩和来源哈希记录在本地`source/asset-manifest.json`，声音与动画清单分别在`audio-manifest.json`和`actor-manifest.json`。

2026-12-07重新核对：[Unity试玩规范](https://docs.unity.com/en-us/user-acquisition/creatives/specifications/playable)、[AppLovin素材规范](https://legacy-support.axon.ai/en/growth/promoting-your-apps/creatives/best-practices-and-guidelines)。本样例实施单文件小于5MB、资源内嵌、SDK ready与可见性门控、用户交互开启音效及明确安装CTA；真实渠道与iOS静音开关仍须设备验收。
