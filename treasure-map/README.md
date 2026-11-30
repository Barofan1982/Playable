# Treasure Map

<!-- jj-20261130 -->
## 当前版本 · 2026-11-30

电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。

Open all three treasures and finish their reward feedback, show settlement for at least 2.6 seconds. A 750 ms golden iris reveals the static holiday poster and holds.

<!-- /jj-20261130 -->

独立试玩入口：[index.html](index.html)。

合并道具逐格揭开藏宝图，发现三处宝箱，并收取金币与钻石。

- Drag matching items together. Discover all three treasures.
- Auto Play 根据当前盘面执行合法操作；Pause 暂停自动操作，Retry 重新开始。
- 成功以真实宝藏目标为准，保留合并、揭露与奖励反馈。
- 使用 Juicy Journey Logo、本地道具及统一红金宝箱。
- 英文界面；没有 BGM 或音乐开关；操作音效在首次交互后启用，后台暂停。
- 竖屏完整显示，横屏浏览器中居中显示，不裁切盘面。
- 运行代码和素材内嵌在 HTML 内，可单独离线打开；没有返回列表按钮。

验证：12次原生合法合并加3次真实开箱通关；人工接管、隐藏暂停、奖励结束后结算、完整落版及Retry通过。320×568与844×390真实触摸输入、无原生解压API时的内嵌fallback启动和重试均通过；零页面错误或外网请求。
