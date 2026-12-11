# Christmas Merge & Cook

录屏版，保留原玩法操作。BGM 使用用户提供的 Suno Cozy Christmas Swing，以 1.3 倍速连续播放。合成短音取自用户提供的 MP3。CTA 视频以 1.3 倍速播放，原声与 BGM 混合，最后 0.9 秒同步淡出。
素材与构建脚本保存在 维护工具/christmas-recording。先运行 holiday-puzzles/build.py，再运行 christmas-recording/build.py。每个输出独立。


2026-12-07：仅修正音乐生命周期与内嵌音频加载，已有音乐、音效、图片和CTA视频数据逐项比对一致。公共源码修正于christmas-merge/coast-feedback.js和christmas-recording/runtime.js；重新构建会继承SDK可见性与页面生命周期处理。

## M6音效来源 · 2026-12-08

当前项目音效从`D:/Test/Juicy Journey/音效/音效库.json`按真实事件取用。原文件不变；项目副本转为24kHz单声道MP3（主要48kbps，紧预算两款32kbps），完整来源、SHA256、源表行号、增益及保留项见`source/audio-upgrade/audio-manifest.json`和协同逐事件CSV。BGM、图像、字体、动画及CTA视频未替换。


## 2026-12-11 反馈修复

爆炸后的主图先渐隐到零，再结束阶段；追加有衰减的暖色冲击环和余焰，粒子跨阶段继续消散。保留实际目标、消除数量、落子与结算时点，避免阶段切换时突然截断。

本版使用趣滋滋公司API开发并审查；全部媒体内嵌，单文件严格小于5,000,000字节。已在桌面Chromium完成完整玩法、暂停/恢复、重试与横竖屏检查；真实移动广告WebView尚未实机验收。
