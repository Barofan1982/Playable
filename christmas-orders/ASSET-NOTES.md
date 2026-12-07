# 圣诞订单试玩素材来源

棋子与棋盘：D:/Test/Juicy Journey/游戏素材/圣诞副棋盘_PSD图层导出_20261205/。

- m0–m13对应PSD图层0003–0016，按主线分组排列保留原画质。
- board对应0141棋盘底分组；generator对应0034礼盒图层。
- Chloe、Zoey、Kai为顾客；Sera为左下接单看板娘。半身图来自本地既有圣诞角色透明素材。
- Logo使用合集既有官方Juicy Journey透明Logo；金币使用coast-merge既有本地立体星形金币。
- hot_en_full.ttf来自本轮已核验的游戏字体原文件，原件保留。实际内嵌hot_en_full-ui.woff（无损压缩容器），仅校正数字0–9的垂直轮廓至大写H高度；字母轮廓、全部水平字距不变，派生记录见source/qa/font-derivation.json。
- 原圣诞棋子保持无损WebP；新增资源保留原始尺寸，以质量95的WebP压缩，原PNG保留，不生成、不重绘、不给原始资源写回改动。
- 新增资源来自D:/Test/Juicy Journey/棋子/资源棋子/：钻石50202–50204、体力50102–50104、储量球60104–60106；不使用半钻石50201、半体力50101或+64球60107。金币堆来自coast-merge/source/assets-jj/coin-stack.png。

手势来自用户2026-12-06提供的透明PNG，原件原样保存在source/assets/hand-sprites.png。左侧用于操作引导，右侧用于交单点赞；通过SVG viewBox读取原图区域，不重绘、不修改原图像素。

逐文件原始路径、尺寸及SHA256保存在本地source/asset-manifest.json。
参考视频为Hotel Legacy P18；没有把参考品牌、角色或视频内容打包到运行HTML中。

## 用户指定的声音资源 · 2026-12-06

- 当前操作音效来自C:/Users/barof/Downloads/MysteryTown_美术资源/美术资源/音效/游戏音效/。
- 生成：merge_audio_item_spread；分级合成：merge_audio_merge_lv2–lv9，共8份音源；按合成结果LV2–3用第1份、LV4–5用第2份，依此每两级提升一档，LV14用第7份lv8，第8份lv9留给LV16起；齐备：merge_audio_order_enough；交单：merge_audio_order_complete；金币：common_audio_coinhud_add；无效操作：merge_audio_negtive。
- 13份原始WAV保留在source/audio/mystery-town/，实际播放使用source/audio/mystery-town-mp3/下的128kbps MP3；不变调、不剪短。原WAV和压缩文件SHA256记录在source/audio-manifest.json。
- 背景音乐于2026-12-07更新为用户附件C:/Users/barof/Downloads/Cozy Afternoon Jazz.wav。原WAV保持不变，转换为128kbps、48kHz、双声道MP3，完整59.96秒；播放gain=0.32。源WAV及MP3的SHA256与体积记录在source/audio-manifest.json。
- 2026-12-06完成音效替换；2026-12-07更新BGM、订单目标及数字字形高度。不加入Spine，不更换人物、棋子原画或手势素材。


顶部体力与钻石图标取自用户指定的christmas-cookie-fast页面ORDER_ASSETS.energy与gem，裁去透明边缘并转换为质量92的WebP；来源与哈希见asset-manifest.json中的hudEnergy/hudGem。金币继续使用原coin.webp。


顶部双金币使用已有coinStack.webp，以SVG viewBox=6 17 122 123裁去透明留白；不重复嵌入资源。订单奖励飞行仍使用单金币。


落雪由背景Canvas程序绘制，不新增图片或网络资源；资源球沿用现有美术与收取音效。
