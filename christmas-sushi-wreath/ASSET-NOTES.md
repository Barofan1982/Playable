# Christmas Holiday Merge

录屏版，保留原玩法操作。BGM 使用用户提供的 Suno Cozy Christmas Swing，以 1.3 倍速连续播放。合成短音取自用户提供的 MP3。CTA 视频以 1.3 倍速播放，原声与 BGM 混合，最后 0.9 秒同步淡出。16 个姜饼、圣诞树、礼盒和节日甜点替换原寿司图集。
素材与构建脚本保存在 维护工具/christmas-recording。先运行 holiday-puzzles/build.py，再运行 christmas-recording/build.py。每个输出独立。

## M6音效来源 · 2026-12-08

当前项目音效从`D:/Test/Juicy Journey/音效/音效库.json`按真实事件取用。原文件不变；项目副本转为24kHz单声道MP3（主要48kbps，紧预算两款32kbps），完整来源、SHA256、源表行号、增益及保留项见`source/audio-upgrade/audio-manifest.json`和协同逐事件CSV。BGM、图像、字体、动画及CTA视频未替换。


## 2026-12-11 反馈修复

恢复左上原生金币展示框，金币飞向原来的钱包位置并累计数字；重试恢复初始余额。

本版使用趣滋滋公司API开发并审查；全部媒体内嵌，单文件严格小于5,000,000字节。已在桌面Chromium完成完整玩法、暂停/恢复、重试与横竖屏检查；真实移动广告WebView尚未实机验收。
