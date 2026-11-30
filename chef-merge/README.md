# Chef Merge

<!-- jj-20261130 -->
## 当前版本 · 2026-11-30

电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。

The original delivery and settlement remain visible for at least 2.6 seconds before the end-card; unfinished visible Spine animations extend this to at most 7 seconds. A 750 ms golden iris reveals the static holiday poster and holds.

<!-- /jj-20261130 -->

Drag matching cooking items to merge and fill the original orders.

保留来源 01 的完整 Cocos 原引擎、场景和玩法规则。独立 index.html 包含全部引擎与资源，离线可打开；完整竖屏在横屏窗口中居中。

底部 Auto Play/Pause 使用原触摸事件与可交互按钮，按原目标提示推进；Retry 重新加载原初始场景。界面为英文。原音乐和环境循环 payload 已删除，交互音效保留，并随页面隐藏暂停。原商店跳转与外部追踪已禁用。

## 重建

在本目录执行 `node source/build.cjs`。构建使用本目录保存的资源快照、原脚本、图集记录和适配文件，以及合集维护工具/品牌落版20261013 中的共同品牌落版组件。最终 index.html 内嵌所有素材，离线预览不依赖维护目录。浏览器使用标准 gzip 解压接口加载内嵌原引擎。

## 验收

最终单文件严格小于 5,000,000 字节。checks.json 保存 file 离线启动、真实触摸、合法自动操作、Pause、Retry、320×568 手机、1280×720 横屏、隐藏/恢复音频与零外部请求记录。真实初始预览为 preview.webp，截图与状态记录在 source/qa。

2026-10-13 启动时序修复：尺寸适配等待 Cocos 创建实际画布容器后执行。最终单文件已通过 320×568、844×390 和本地 file:// 启动复核；独立检查实际场景就绪、无 JavaScript 异常、无外部请求，按钮高度 50px。另在 4 倍 CPU 减速下复核三种模式，并确认从 source/build.cjs 重新构建字节完全一致。原玩法、资源与 Auto Play 事件桥不变；先前手动/自动/暂停/重试/音效记录保留在 checks.json，当前启动证据在 source/qa。

## 2026-10-13 品牌 Logo 与动态落版

玩法 Logo 使用用户高清源的紧裁 WebP，在原 Logo 所在侧显示；原图集 Logo 的 Sprite 隐藏，原节点及订单布局保留。390px 宽画面上的 Logo 约为 100px，不沿用原图集的透明空白。

真实结束入口关闭旧结束层及其动画、定时回调，并暂停底层引擎。成功后播放用户提供的 Juicy Journey 视频一次（无音轨），随后显示最后一帧；失败保留 Try Again。Retry 重新载入完整初始状态。竖屏画面在横向浏览器中完整居中，底部 Auto Play/Retry 保留。单文件已经内嵌视频、最后帧及 Logo。

本轮 320×568 和 844×390 验证包含自然 Auto Play 进度、原结束入口、最后帧保持、重复结束不重播、旧结束层不可见及 Retry。证据在维护工具/品牌落版20261013/seven/chef-merge-checks.json；原结束入口的排版 smoke 检查与自然通关记录分开保存，不将手动调用结束函数记为自然胜利。

Chef Merge 的 Auto Play 现在优先合成当前订单，并通过原触摸事件点击标记完成的料理提交；等待仅作用于当前订单的飞行动画。两单自然完成实测为 16 次合法操作，保留手动玩法和合成规则。



## 2026-10-13 统一品牌落版

本轮修复：原生订单、交付与金币结算先完整保留至少2.6秒，仍在播放的非循环可见动画可延长到7秒；再播放JJ落版。烹饪订单图标按统一边界裁去透明边，塔可、煎锅和三明治使用完整独立成品贴图，订单图与交付图一致。Coast Memory优先选择已存在的同类列，保留万能牌规则并修复翻过牌后缺失的回合回调；15张替换卡牌清除旧像素残留。

玩法 Logo 使用本地高清 Juicy Journey 源图，裁掉透明空白并校准可见尺寸。原女主及原结束根层在真实结果发生时关闭；成功后播放用户提供的 JJ 静音落版视频一次，停留最后一帧，手动 Retry 才重新开始。有原生失败条件的玩法显示英文 Try Again，不播放成功庆祝视频。

视频、尾帧和商标全部内嵌在单文件中，没有背景音乐、音乐开关或外部运行资源。竖屏完整画面在横向浏览器中居中显示。源码构建与本地 ZIP 同步更新。
