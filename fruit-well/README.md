# Fruit Well

## 2026-12-31 · 本次更新

- 破壳保留石质声，零碎碰撞按强度分批。新品升阶使用独立分级声音，重点亮起高阶水果。
- 动作声独立限幅，同一声音的连续触发做短间隔控制。

[打开试玩](index.html) · 3,871,042 字节 · 版本 play-c87d0264d1b4

## 2026-12-12 · Fruit Fusion!

原有结果和奖励反馈完成，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。 竖屏标准宽度约占 61.8%，Logo 约占卡宽的 49%。

<!-- jj-20261130 -->
## 当前版本 · 2026-11-30

电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。

原有结果和奖励反馈完成，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。

<!-- /jj-20261130 -->

Standalone Juicy Journey playable migrated from original Tasty Travels package entry 16. The original Cocos Creator game, physics, objects and levels are retained.

## Play

Drag to aim and release fruit into the well. Matching fruit merges and breaks the stones.

AUTO PLAY uses the original input handlers. Pause / Continue freezes and resumes the original game. Retry reloads the same standalone sample. The page pauses gameplay and effects when hidden. All player interface text is English. No background music, install buttons or external links are included.

## Automatic demonstration

The original drag and release handlers are used. The planner reads only the current well's real fixtures and released fruit, checks same-level fruit and intervening collision shapes, and waits for native velocity and merge animations to settle. Direct same-level contacts are preferred; blocked targets use their real location, and unmatched fruit uses a lower landing. The original fruit sequence is retained.

The first well advances only after the original level-8 merge. The second well completes only when the original level-10 merge callback ends the game. The final synchronized version completed both wells naturally. The original level-8 transition and level-10 completion events are recorded in `source/natural-qa.json` and `source/strategy-qa.json`. A separate complete run before the final clock cap is retained in `source/natural-before-clock-cap.json`.

## Compatibility fixes

An unreleased fruit with `alive=false` no longer starts another fruit's native touch-ground/down timer. This correction also applies to manual play. Released fruit, stone shells and walls retain their original collisions and win/lose behavior. Before-fix contact evidence is retained in `source/strategy-before-held-fix.json`.

Cocos fixed-step accumulation and the engine's existing maximum accumulated physics time (0.2 seconds) keep game timers and physics synchronized on slow renderers. At the original 59 fps the delta is unchanged. Original gravity, collision shapes, drop sequences and completion levels are preserved.

## Build

Run `node source/build.cjs`. All runtime resources, replacement atlases, engine code and gameplay effects are held in `source/resources.json`; rebuilding uses only this sample's source directory. The final entry has no network dependency and stays below 5 MB.

## QA

`window.__qa` exposes state, startAuto, reset, tap, solve, step, fail and hooks. The fail hook checks the short result UI; normal play uses original game win / lose conditions. Browser checks and screenshots are recorded in `source/qa-report.json`.

2026-10-13: Auto Play and Retry have 48px tap targets. The complete portrait game remains visible in a landscape browser. This update changes only the container layout.



## 2026-10-13 统一品牌落版

本轮修复：原生订单、交付与金币结算先完整保留至少2.6秒，仍在播放的非循环可见动画可延长到7秒；再播放JJ落版。烹饪订单图标按统一边界裁去透明边，塔可、煎锅和三明治使用完整独立成品贴图，订单图与交付图一致。Coast Memory优先选择已存在的同类列，保留万能牌规则并修复翻过牌后缺失的回合回调；15张替换卡牌清除旧像素残留。

玩法 Logo 使用本地高清 Juicy Journey 源图，裁掉透明空白并校准可见尺寸。原女主及原结束根层在真实结果发生时关闭；成功后播放用户提供的 JJ 静音落版视频一次，停留最后一帧，手动 Retry 才重新开始。有原生失败条件的玩法显示英文 Try Again，不播放成功庆祝视频。

视频、尾帧和商标全部内嵌在单文件中，没有背景音乐、音乐开关或外部运行资源。竖屏完整画面在横向浏览器中居中显示。源码构建与本地 ZIP 同步更新。
