# 圣诞订单试玩素材来源

## 2026-12-14 顾客更新

左侧 Zuri 要 LV3 糖杖，中间 Zoey 要 LV7 姜饼屋，右侧 Lily 要 LV14 圣诞村。左下角厨师 Sera 负责接单。三位顾客面向左侧，Sera 朝右看向棋盘。

Zuri 的 491 帧与 Zoey 的 473 帧来自项目素材库的圣诞皮订单序列帧。Lily 没有现成的订单序列帧，使用官方人物立绘和本关铃铛配饰，在本地渲染了 260 帧入场、待机和交单动作。趣滋滋 API 辅助编写 Lily 的眨眼、点头及动作时间曲线。

三人各有入场、待机、完成三段动画，共 9 段，按 30 fps 播放。Lily 在渲染时面向左边，Zuri 和 Zoey 在播放时仅镜像人物画布，厨师 Sera 保留原始朝右动作。首帧海报与活动画面朝向一致。文字、订单、手势和棋盘均保持正向。

音乐为《Cozy Afternoon Jazz》，使用 80 kbps AAC 立体声，长度 59.96 秒，音量 0.32。原始 WAV 在项目素材库的音效/背景音乐与配乐/下载配乐目录。Sera 的原有动画、游戏音频和尾版保留。

## 资源记录

棋子与棋盘：D:/Test/Juicy Journey/游戏素材/圣诞副棋盘_PSD图层导出_20261205/。

- m0–m13对应PSD图层0003–0016，按主线分组排列保留原画质。
- board对应0141棋盘底分组；generator对应0034礼盒图层。
- 左侧 Zuri 要 LV3 糖杖，中间 Zoey 要 LV7 姜饼屋，右侧 Lily 要 LV14 圣诞村。左下角厨师 Sera 负责接单。三位顾客面向左侧，Sera 朝右看向棋盘。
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

## M6音效来源 · 2026-12-08

当前项目音效从`D:/Test/Juicy Journey/音效/音效库.json`按真实事件取用。原文件不变；项目副本转为24kHz单声道MP3（主要48kbps，紧预算两款32kbps），完整来源、SHA256、源表行号、增益及保留项见`source/audio-manifest.json`和协同逐事件CSV。BGM、图像、字体、动画及CTA视频未替换。


## 历史版本记录 · 2026-12-10

本节记录旧版顾客配置，当前角色与帧数见顶部。

订单顾客 Chloe、Zoey、Kai 已同步素材库“订单npc序列帧/圣诞皮”的新 PNG 动画：三人入场、待机、交单完成共9段，Kai第二套待机再加1段，按完整周期交替。1,627张400×400原始RGBA帧全部保留；源文件没有提供帧率，导入按30fps，作为假设记录。

运行包使用静音H.264左右拼接RGB/透明度，经Canvas还原透明画面，不加载Spine运行库。按角色全动作的固定裁切范围生成，按原先人物可见高度、中心和底边逐个对齐，不逐帧缩放或移动。关闭旧肖像的CSS呼吸/开心缩放，直接播放素材本身的动作。交单动作播完后才退场或结算；解码失败有静态回退和有限等待。

Sera、棋盘操作、订单商品/等级、奖励、BGM与M6音效保持本轮开始时的版本；旧christmas-gif对比版保留。暂停、页面隐藏、广告不可见时停止人物，恢复接续，重试回到入场。全部媒体内嵌，无额外运行时网络请求。

清单及逐帧来源哈希：source/npc-christmas/manifest.json、source/npc-christmas/source-frames.json。运行动画最大高度220px、CRF30；原始PNG保留，手机目标尺寸已抽帧检查。源目录为D:/Test/Juicy Journey/素材库/GIF与角色动画/订单npc序列帧/圣诞皮/。生成工具在main-orders/source/npc-christmas-tooling/prepare_frames.py；同规格重制需传--height 220 --crf 30，--out指定各样例source/npc-christmas目录。

两版均完成三单自动流程，三人的完成动作达到最终帧70、90、82。另测真实点击/拖动交单、Kai两套待机、暂停/后台/广告状态恢复、连续8次重试与自动播放被拒后的解码帧回退。10个视频均为30fps、仅视频流；272个受保护文件哈希一致。尚未在真实iOS/Android广告WebView上验收，未进行人工连续全速观看；已做头尾/动作抽帧与浏览器运行检查。

本次使用趣滋滋Miaoziz公司API开发与代码审查，返回模型为gpt-6.2-sol。审查及API记录见main-orders/source/qa/npc-christmas-20261210/。集合元数据与线上发布沿用此前协同分工，本次未覆盖共享集合文件或推送其它对话改动。


## 2026-12-11 反馈修复

首屏先显示简短Loading提示并加载可操作棋盘；音乐与十段圣诞NPC视频改用首屏之后的内嵌数据分段接入，不等待整包加载。BGM改为同曲80kbps立体声AAC，音量不变。引导手缩为原来的80%，指尖坐标保持，层级高于棋子、拖动物品和飞行图标。

本版使用趣滋滋公司API开发并审查；全部媒体内嵌，单文件严格小于5,000,000字节。已在桌面Chromium完成完整玩法、暂停/恢复、重试与横竖屏检查；真实移动广告WebView尚未实机验收。

无缓存128 KiB/s gzip慢网测试：首个可操作棋盘17.426秒→7.146秒，约快59%；新版本立即显示简短载入提示。数字仅对应此测试条件。


## 2026-12-12 反馈修复

左下角替换为官方厨师Sera的Spine渲染动画，保留原六格位置和人物比例；先显示同款海报，再接入内嵌透明动画，不阻塞棋盘首屏。保留三个圣诞NPC、80%引导手及当前音乐。

本次使用趣滋滋公司API开发和静态复核；全部媒体内嵌，HTML严格小于5,000,000字节。已完成离线Chromium真实触摸、完整流程和相关视口检查。声音已验证实际输出与音量，当前运行环境不支持主观听感验收；移动广告WebView尚未实机检查。

## 2026-12-12 画面调整

左下角厨师 Sera 放大约 10%，保留眨眼、转头等待机动作，双手和袖口都在画面外。

使用官方 Sera_chef 的 loop 动画，停用额外抬手轨道。319 帧，30 fps，透明画面 248×304，立绘放大比例为 272/248。首帧和循环动画取景一致，六格区域与合成引导手保持原样。
