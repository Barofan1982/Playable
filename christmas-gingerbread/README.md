# 姜饼试玩 · Gingerbread Merge

## 2026-12-12 · Orders Served!

按引导合成三次并提交两次，等钱包显示 2,000 金币，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。 竖屏标准宽度约占 61.8%，Logo 约占卡宽的 49%。

合成姜饼、圣诞树、礼盒与节日甜点。满级成品点击交付，金币到达钱包时播放游戏内收集音效。

合成结果 Lv2、Lv3、Lv4 分别使用 Sfx_chess_merge_02.mp3、Sfx_chess_merge_03.mp3、Sfx_chess_merge_04.mp3。实际交付使用 Sfx_order_submit.mp3，金币数字结算后使用 Sfx_coin_get.mp3。五个文件均来自 Juicy Journey 音效库的 M6 原件，内嵌字节与原件相同，不变调。去掉原引擎 8 个音频资源，停用原播放接口。保留指定的 Cozy Christmas Swing ，弹窗出现时淡出音乐。

页面只在玩家操作后启声。空格切换演示与暂停，Backspace 重置。按引导完成三次合成和两次交付，金币显示为 2,000 后出现结算弹窗。首屏保持小雪和双金币钱包。独立构建入口为 christmas-gingerbread/source/audio-upgrade/build.py，逐项来源见同目录 audio-manifest.json。
