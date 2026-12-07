# Christmas Fruit Valley

录屏版，保留原玩法操作。BGM 使用用户提供的 Suno Cozy Christmas Swing，以 1.3 倍速连续播放。合成短音取自用户提供的 MP3。CTA 视频以 1.3 倍速播放，原声与 BGM 混合，最后 0.9 秒同步淡出。录屏关卡保留原选列、横竖三同与固定格位规则，精简为 14 次投放，使用新绘制的圣诞小镇背景。
素材与构建脚本保存在 维护工具/christmas-recording。先运行 holiday-puzzles/build.py，再运行 christmas-recording/build.py。每个输出独立。


2026-12-07：仅修正音乐生命周期与内嵌音频加载，已有音乐、音效、图片和CTA视频数据逐项比对一致。公共源码修正于christmas-merge/coast-feedback.js和christmas-recording/runtime.js；重新构建会继承SDK可见性与页面生命周期处理。
