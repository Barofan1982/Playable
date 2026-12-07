# 圣诞礼物工坊寻宝 · 素材来源

独立背景由内置 ImageGen 为本版生成。背景文件为维护工具/christmas-merge/gift-workshop.jpg。引擎使用原有食材、宝箱四块和手势碰撞逻辑。 基础玩法来自 beach-treasure；落版内嵌由用户提供的《圣诞CTA.mp4》转码的 540×960 视频。播放器和下载热区由 video-endcard.js 提供。

音效取自用户提供的 2026-11-23 recording freesound-org (1).mp3，截取约 1.121–1.436 秒，整理为 24 kHz 单声道并对尾音淡出。

维护工具/christmas-merge/winter-coast.py 可从已发行原版和同目录素材重建 HTML。

配乐来自用户提供的 Suno 文件 Cozy Christmas Swing.wav。全长 34 秒，AAC-LC 双声道，由三款共用 media/cozy-christmas-swing.m4a。


2026-12-07：仅修正音乐生命周期与内嵌音频加载，已有音乐、音效、图片和CTA视频数据逐项比对一致。公共源码修正于christmas-merge/coast-feedback.js和christmas-recording/runtime.js；重新构建会继承SDK可见性与页面生命周期处理。
