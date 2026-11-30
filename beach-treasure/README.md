# Beach Treasure

<!-- jj-20261130 -->
## 当前版本 · 2026-11-30

电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。

Reveal all four chest sections and finish the diamond reward flight, show settlement for at least 2.6 seconds. A 750 ms golden iris reveals the static holiday poster and holds.

<!-- /jj-20261130 -->

独立试玩入口：[index.html](index.html)。

在沙滩盘面合并同级道具，解开周边遮挡，完成大宝箱的四个揭露区域。

- Drag matching items together. Reveal all four chest sections.
- Auto Play 根据当前盘面执行合法操作；Pause 暂停自动操作，Retry 重新开始。
- 成功以真实宝藏目标为准，保留合并、揭露与奖励反馈。
- 使用本地 Juicy Journey 道具及统一红金宝箱；品牌展示保留在落版。
- 英文界面；没有 BGM 或音乐开关；操作音效在首次交互后启用，后台暂停。
- 竖屏完整显示，横屏浏览器中居中显示，不裁切盘面。
- 运行代码和素材内嵌在 HTML 内，可单独离线打开；没有返回列表按钮。

验证：初始68件道具；实际触摸拖拽、Auto中人工接管、隐藏暂停、11次合法合并揭露4区、300钻石到账、完整落版及Retry恢复均通过。320×568与844×390真实触摸输入无溢出、按钮44px、零页面错误或外网请求。

## 2026-10-15 顶部精简

移除顶部 Logo 栏，空出的高度交给完整盘面；底部保留 Auto Play 和 Retry。
