# Christmas Cookie Orders v4

## 2026-12-12 · Cookies Ready!

四单完成且 560 金币到账，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。 竖屏标准宽度约占 61.8%，Logo 约占卡宽的 49%。

760660 v4 录屏版。保留四个真实订单、八次食材合成、560 金币完整到账，以及 v3 的 Sera/Zoey 构图调整。隐藏教学遮挡和底部空栏，棋盘保持原始等比格位。动作按 1.3 倍速运行，每次新产物留出识别时间。

使用与前七款相同的 Suno Cozy Christmas Swing AAC，1.3 倍速、保持音高；同一套采样合成音，收款音降低音量。视频 CTA 以 1.3 倍速播放，原声与 BGM 连续混合，最后 0.9 秒淡出。

Space 开始/暂停，Backspace 重试。完整录屏实测 20.13 秒。只在四单完成、金币到账、所有交单动作结束后转场，录到 window.recordAudio.state().doneAt 非空再收尾。

## 视频首帧封面

[CTA 封面 JPG](cover.jpg) 提取自用户圣诞 CTA 第 3.5 秒。正式 MP4 在开头插入此图恰好一帧（30 fps），第 2 帧进入完整实录。音画轨道同步顺延一帧，最后完整 CTA 保留。封面另作为独立 JPG 随成片入库。

## 复现

运行 python 维护工具/christmas-recording/cookie.py。构建源为维护工具/christmas-recording/cookie-source-v3.html，与原版目录独立。旧 v3 不覆盖。


## 金币图样更新 · 2026-12-07

金币统一使用christmas-orders的立体星形金币。只新增这一贴图并替换coin绘制函数，其他页面代码经反向替换与原始字节一致；初始状态和第一单流程验证通过。cover.jpg与CTA保持原有资源。重新从旧cookie-source-v3构建时应同步此金币替换。


2026-12-07：顶部钱包金币进一步换为二阶双金币，并与其他两栏的资源图标居中对齐。此次只修改顶部金币贴图及wallet中的金币绘制，订单奖励和飞行金币保留上一版单金币。
