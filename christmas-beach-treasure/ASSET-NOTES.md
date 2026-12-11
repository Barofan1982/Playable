# 圣诞礼物工坊寻宝 · 素材来源

独立背景由内置 ImageGen 为本版生成。背景文件为维护工具/christmas-merge/gift-workshop.jpg。引擎使用原有食材、宝箱四块和手势碰撞逻辑。 基础玩法来自 beach-treasure；落版内嵌由用户提供的《圣诞CTA.mp4》转码的 540×960 视频。播放器和下载热区由 video-endcard.js 提供。

音效取自用户提供的 2026-11-23 recording freesound-org (1).mp3，截取约 1.121–1.436 秒，整理为 24 kHz 单声道并对尾音淡出。

维护工具/christmas-merge/winter-coast.py 可从已发行原版和同目录素材重建 HTML。

配乐来自用户提供的 Suno 文件 Cozy Christmas Swing.wav。全长 34 秒，AAC-LC 双声道，由三款共用 media/cozy-christmas-swing.m4a。


2026-12-07：仅修正音乐生命周期与内嵌音频加载，已有音乐、音效、图片和CTA视频数据逐项比对一致。公共源码修正于christmas-merge/coast-feedback.js和christmas-recording/runtime.js；重新构建会继承SDK可见性与页面生命周期处理。

## M6音效来源 · 2026-12-08

当前项目音效从`D:/Test/Juicy Journey/音效/音效库.json`按真实事件取用。原文件不变；项目副本转为24kHz单声道MP3（主要48kbps，紧预算两款32kbps），完整来源、SHA256、源表行号、增益及保留项见`source/audio-upgrade/audio-manifest.json`和协同逐事件CSV。BGM、图像、字体、动画及CTA视频未替换。


## 2026-12-11 反馈修复

钱包及开箱后飞行的奖励均改为单颗尖底切面钻石。沿用钱包原材质与标签位置，十颗奖励仍逐颗到账，共计300钻石。

本版使用趣滋滋公司API开发并审查；全部媒体内嵌，单文件严格小于5,000,000字节。已在桌面Chromium完成完整玩法、暂停/恢复、重试与横竖屏检查；真实移动广告WebView尚未实机验收。
