# Juicy Journey · 可玩广告合集

## 2026-12-31 · 动作、声音与触控

[打开试玩合集](https://playable-684.pages.dev/) · [版本清单](samples.json) · [体积与音效记录](体积与音乐检查.md)

83 款试玩沿用原入口。71 款已更新，另外 11 款及 Midnight Clues 保持原版。各款说明顶部记录本轮调整。

- [Hot Pot](hot-pot/index.html) 的提篮接触汤面时产生水圈，起锅时带出水滴。[海边牛排烧烤](steak-grill/index.html) 取走最后一份牛排时停止炙烤声。
- [日式厨房合成](recipe-kitchen/index.html) 调整了交单奖励反馈，补齐五级金币的显示。[港湾房间救援](harbor-rescue/index.html) 在角色反应结束后结算。
- 9 款 3D 经营试玩按实际显示尺寸切换角色网格。3 款寻宝和 2 款订单修复了长按暂停与手动接管的冲突。

<!-- jj-20261130 -->
## 当前操作

电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。

80 款在本局结束后显示对应主题的下载弹窗。标准竖屏卡片宽约 61.8%，Logo 宽为卡片的 49%。横屏和小屏会为按钮保留触控空间。玩家点击 DOWNLOAD 后才打开对应商店。中间关卡仍可继续，持续经营类以最后一项扩建完成为结算点。

姜饼试玩按引导进行三次合成和两次交付。金币到账且显示 2,000 后再结算。

重新构建单款 HTML 后、更新首页和 ZIP 前，运行 python 维护工具/finish-cards/apply.py 样例目录名。详见[弹窗说明](维护工具/finish-cards/README.md)。

<!-- /jj-20261130 -->

更新于 2026 年 12 月 31 日。

仓库：[Barofan1982/Playable](https://github.com/Barofan1982/Playable)。

根目录的 [index.html](index.html) 是合集首页。卡片只显示预览图、标题和分类，点击整张卡片在新窗口打开独立试玩。预览统一使用 9:16 竖图，截图上下左右居中裁切，铺满卡片。手机端固定一屏，预览按屏幕可用空间尽量放大，标题叠在图片底部，通过左右滑动切换卡片，底部提供开头、末尾、前后10个与前后1个的快捷导航；顶栏显示当前序号与筛选后的总数。桌面也可使用这些快捷按钮，跳转仅作用于当前筛选结果。分类按钮高度为 48 像素，可同时选中多个类型，再次点击取消；多个类型合并显示，全部取消或点击“全部”恢复全部试玩。桌面端使用多列画廊。页面不提供文件下载选项。

## 分类口径

- 合成：两个同级道具合并成一个更高等级的新道具，具有进化关系。
- 消除：匹配后道具从盘面消失，包括三消和配对消除；不生成升级道具。
- 解谜：解开线路、脱困或寻找重力路线。箭头脱困归入此类。

## 83 个试玩

| 样本 | 类型 | 主要操作 | 说明 |
| --- | --- | --- | --- |
| [玉米旋转消除](corn/index.html) | 消除 | 左右拖动一个圆环；沿对齐的同色连线拖动。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。 | [说明](corn/README.md) |
| [饮料摊经营](market/index.html) | 经营 | 按住画面拖动控制移动；电脑也可用方向键或 WASD。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。手机双指缩放，电脑滚轮缩放。 | [说明](market/README.md) |
| [俄罗斯方块](block/index.html) | 方块 | 左右拖动选择落点，松手下落；ROTATE 旋转，DROP 落下。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。 | [说明](block/README.md) |
| [公主蝴蝶拼图](jigsaw/index.html) | 拼图 | 左右浏览全部拼片，向上或斜向拖曳提片；AUTO SOLVE 支持暂停、继续；完成后保持最后一帧。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。 | [说明](jigsaw/README.md) |
| [雨夜撑伞拼图](rain-jigsaw/index.html) | 拼图 | 左右浏览全部拼片，向上或斜向拖曳提片；AUTO SOLVE 支持暂停、继续；完成后保持最后一帧。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。 | [说明](rain-jigsaw/README.md) |
| [海岛配对烹饪](merge-cook/index.html) | 消除 | 把一个食材拖到另一个相同食材上。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。 | [说明](merge-cook/README.md) |
| [饮品发射合并](drink-merge/index.html) | 合成 | 左右拖动选择位置，松手发射；同级进入范围后磁吸合成并继续滑行，NEXT 预览下一杯。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。 | [说明](drink-merge/README.md) |
| [寿司传送带](sushi-belt/index.html) | 经营 | 点击一列前端连续同类食材。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。 | [说明](sushi-belt/README.md) |
| [洗衣房寻物](hidden-laundry/index.html) | 寻物 | 点击找齐五类各两件；HINT 提示位置，AUTO PLAY 每秒收集一件。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。 | [说明](hidden-laundry/README.md) |
| [杯子泡泡射击](cup-shooter/index.html) | 消除 | 按住拖动瞄准，松开发射；点击发射圈或 SWAP 切换杯子。 已消失颜色自动舍弃并补杯。 自动演示遇到遮挡会继续落杯，不因缺少同色落点停止。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。 | [说明](cup-shooter/README.md) |
| [海岛酒店经营](hotel-tycoon/index.html) | 经营 | 拖动、点地或 WASD 移动建设与补货；STAFF 付费雇佣收款员和清洁员。AUTO 完整经营，满足开张条件后可点 OPEN HOTEL。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。 | [说明](hotel-tycoon/README.md) |
| [花店收割经营](flower-shop/index.html) | 经营 | 拖动、点地或 WASD 移动，收割并搬花束出售。TEAM 菜单雇工、扩容至六路并行售卖；AUTO 完整经营。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。 | [说明](flower-shop/README.md) |
| [海滨双层果汁餐厅](seaside-cafe/index.html) | 经营 | 拖动、点地面或 WASD 移动；站在标识处拿货、卖货、收钱和建造。可开启自动试玩。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。 | [说明](seaside-cafe/README.md) |
| [橙汁工厂与人潮](juice-factory/index.html) | 经营 | 拖动、点地面或 WASD 移动；站在标识处拿货、卖货、收钱和建造。可开启自动试玩。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。 | [说明](juice-factory/README.md) |
| [汉堡工厂与汽车取餐](burger-diner/index.html) | 经营 | 拖动、点地面或 WASD 移动；站在标识处拿货、卖货、收钱和建造。可开启自动试玩。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。 | [说明](burger-diner/README.md) |
| [双层温室花店](greenhouse-florist/index.html) | 经营 | 拖动、点地面或 WASD 移动；站在标识处拿货、卖货、收钱和建造。可开启自动试玩。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。 | [说明](greenhouse-florist/README.md) |
| [货架三件归类](goods-sort/index.html) | 消除 | 拖动商品到货架，三个相同商品清空一格。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。 | [说明](goods-sort/README.md) |
| [落石通道救援](avalanche-rescue/index.html) | 合成 | 拖动或依次点击两个相同零件进行合成。点合好的宝石钥匙即可使用，也可拖到门锁上。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。 | [说明](avalanche-rescue/README.md) |
| [水塔排水救援](water-tower/index.html) | 合成 | 拖动或依次点击两个相同零件进行合成。点合好的管钳即可使用，也可拖到排水口上。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。 | [说明](water-tower/README.md) |
| [彩球机关灭火](ball-fire-rescue/index.html) | 合成 | 拖动或依次点击两个相同零件进行合成。点合好的滑轮吊钩即可使用，也可拖到横杆上。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。 | [说明](ball-fire-rescue/README.md) |
| [双水阀与熔岩救援](water-valve-rescue/index.html) | 合成 | 拖动或依次点击两个相同零件进行合成。点合好的蓝色阀轮即可使用，也可拖到水闸上。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。 | [说明](water-valve-rescue/README.md) |
| [层叠麻将配对](mahjong-pairs/index.html) | 消除 | 点击两张相同自由牌；上方无遮挡、至少一侧开放。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。 | [说明](mahjong-pairs/README.md) |
| [彩色箭头脱困](arrow-escape/index.html) | 解谜 | 先解开 28 箭头，再挑战 200 箭头；放大、拖动、双指缩放查看路径，三次碰撞失败。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。 | [说明](arrow-escape/README.md) |
| [贴纸杂货店](sticker-shop/index.html) | 装饰 | 左右滑动选贴纸，用弯头镊子从下方拖进对应位置；先放货架再摆商品。音乐按钮只控制配乐，操作音效默认有效。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。 | [说明](sticker-shop/README.md) |
| [同色双点连线](dot-link/index.html) | 连线 | 按住一个点自由画线到同色点；不能碰到不同颜色的点或交叉已有连线。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。 | [说明](dot-link/README.md) |
| [贪吃蛇重力解谜](snake-puzzle/index.html) | 解谜 | 滑动、方向按钮或方向键移动；吃完所有苹果进入旋涡，利用身体留在平台上方保持支撑。第八关手机默认放大，MAP 查看全景、PLAY 返回；拖动小地图查看远处。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。 | [说明](snake-puzzle/README.md) |
| [堆叠合成接单](stack-merge/index.html) | 合成 | 拖动同类原料合并为备料，集齐两种备料后烹饪并提交四份订单。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。 | [说明](stack-merge/README.md) |
| [雪球搭桥竞速](bridge-race/index.html) | 竞速 | 按住画面拖动控制 Sera，电脑也可用方向键/WASD。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。 | [说明](bridge-race/README.md) |
| [柜台员工升级](worker-rush/index.html) | 经营 | 点击餐厅开始；点击柜台优先处理队列。底部 WORKER / SPEED 购买升级。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。 | [说明](worker-rush/README.md) |
| [海边牛排烧烤](steak-grill/index.html) | 烹饪 | 点击生肉入烤位，熟透夹到盘子，按订单加酱并出餐。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。 | [说明](steak-grill/README.md) |
| [火锅配餐](hot-pot/index.html) | 烹饪 | 点击食材加入网篮；点击锅开始煮，绿圈熟透后点提篮；选黄酱或红酱，点击订单提交。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。 | [说明](hot-pot/README.md) |
| [食材分拣订单](food-sort/index.html) | 解谜 | 点击餐盘的顶层物料，配齐当前双物料订单。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。 | [说明](food-sort/README.md) |
| [色块机关拼形](block-builder/index.html) | 物理 | 点击半透明色块释放；拖动可调整水平落点。第二关待释放砖块连续跟随慢速斜带凹口，可直接点击，落稳后再释放下一块。对照顶部目标完成机关。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。 | [说明](block-builder/README.md) |
| [彩块搭形](shape-drop/index.html) | 物理 | 点击悬空积木释放；按支撑关系搭出目标。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。 | [说明](shape-drop/README.md) |
| [石牌连锁](stone-tiles/index.html) | 消除 | 点击一列投下顶部石牌；落牌与同图案相连时粉碎。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。 | [说明](stone-tiles/README.md) |
| [多层水果金字塔](tile-pyramid/index.html) | 消除 | 点击未被盖住的水果牌。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。 | [说明](tile-pyramid/README.md) |
| [水果填色收集](tile-fruit/index.html) | 消除 | 点击上方当前目标对应的水果，每种收集3张。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。 | [说明](tile-fruit/README.md) |
| [花园连线收集](tile-garden/index.html) | 消除 | 按住一张花牌，拖过水平、竖直或斜向相邻的同花，至少3张后松手。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。 | [说明](tile-garden/README.md) |
| [山谷水果落牌](tile-valley/index.html) | 消除 | 点击金框牌区的一列，当前水果落在该列最高牌上方。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。 | [说明](tile-valley/README.md) |
| [Chef Merge](chef-merge/index.html) | 合成 | Drag matching pieces together or tap the highlighted original controls. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game. | [说明](chef-merge/README.md) |
| [Sushi Clear](sushi-clear/index.html) | 合成 | Drag matching pieces together or tap the highlighted original controls. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game. | [说明](sushi-clear/README.md) |
| [Harbor Merge](harbor-merge/index.html) | 合成 | Drag matching pieces together or tap the highlighted original controls. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game. | [说明](harbor-merge/README.md) |
| [Harbor Rescue](harbor-rescue/index.html) | 解谜 | Drag matching pieces together or tap the highlighted original controls. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game. | [说明](harbor-rescue/README.md) |
| [三明治订单](recipe-merge/index.html) | 烹饪 | Tap each ingredient shown on the ticket, then the top bread. Merge matching pieces in the onion mini-game. AUTO PLAY follows the original recipe and legal merge hints. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game. | [说明](recipe-merge/README.md) |
| [篮筐配餐](recipe-match/index.html) | 烹饪 | Tap exposed ingredients shown on the ticket. Collect three of each, tap the cooked dish, then collect the payment. AUTO PLAY follows the original guide targets and visible pixels. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game. | [说明](recipe-match/README.md) |
| [塔可订单](recipe-stack/index.html) | 烹饪 | Place the tortilla first. Add the ingredients shown on the ticket, then fold and serve. AUTO PLAY uses the same ingredient controls. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game. | [说明](recipe-stack/README.md) |
| [日式厨房合成](recipe-kitchen/index.html) | 合成 | Drag a matching piece onto another to merge. Tap a completed target to collect it. AUTO PLAY follows the original legal merge and collection hints. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game. | [说明](recipe-kitchen/README.md) |
| [煎锅订单](recipe-tiles/index.html) | 烹饪 | Add the ingredients shown on the ticket. Tap the lid to cook, then tap the pan to serve. AUTO PLAY waits for the original cooking and serving callbacks. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game. | [说明](recipe-tiles/README.md) |
| [Coast Memory](coast-memory/index.html) | 解谜 | Drag matching pieces together or tap the highlighted original controls. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game. | [说明](coast-memory/README.md) |
| [Shell Merge](shell-merge/index.html) | 合成 | Drag matching pieces together or tap the highlighted original controls. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game. | [说明](shell-merge/README.md) |
| [Coast Merge](coast-merge/index.html) | 合成 | Drag matching pieces together or tap the highlighted original controls. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game. | [说明](coast-merge/README.md) |
| [熔岩抽针救援](lava-pins/index.html) | 解谜 | Pull the lower pins first, then swap adjacent drinks to clear the stones and rescue the girl. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game. | [说明](lava-pins/README.md) |
| [果汁下落合成](juice-drop/index.html) | 合成 | Drag a drink to aim, then release it. Matching drinks merge into the next level. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game. | [说明](juice-drop/README.md) |
| [房间寻物](hidden-room/index.html) | 寻物 | Find and tap the objects shown in the top row. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game. | [说明](hidden-room/README.md) |
| [果实落井](fruit-well/index.html) | 合成 | Drag to aim and release fruit into the well. Matching fruit merges and breaks the stones. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game. | [说明](fruit-well/README.md) |
| [Juice Sort](juice-sort/index.html) | 解谜 | Tap a bottle, then an empty or matching top color. Fill both collectors. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game. | [说明](juice-sort/README.md) |
| [Beach Treasure](beach-treasure/index.html) | 合成 | Drag matching items together. Reveal all four chest sections. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game. | [说明](beach-treasure/README.md) |
| [Treasure Map](treasure-map/index.html) | 合成 | Drag matching items together. Discover all three treasures. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game. | [说明](treasure-map/README.md) |
| [海岛货架整理](shelf-sort/index.html) | 消除 | Drag goods into empty spots. Three identical items in one compartment are packed. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game. | [说明](shelf-sort/README.md) |
| [双订单合成](order-merge/index.html) | 合成 | Drag identical items to upgrade. Double-tap a requested finished item, or tap a green order, to serve both items. Merge energy and gems; double-tap to claim 15 or 30. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game. | [说明](order-merge/README.md) |
| [宝箱合成演绎](food-merge-demo/index.html) | 合成 | Starts paused. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game. | [说明](food-merge-demo/README.md) |
| [整理小镇](town-clear/index.html) | 整理 | Tap visible objects by category. Current orders accept matching objects; others use seven storage slots. Auto Play demonstrates the full cleanup. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game. | [说明](town-clear/README.md) |
| [圣诞饼干工坊](christmas-cookie-orders/index.html) | 合成 | 拖动相同食材升级。集齐两件成品，双击所需成品或点击绿色订单交单。Space 开始、暂停或继续自动演示，Backspace 重试。手机单指原地长按 650 毫秒切换自动演示，双指长按 650 毫秒重试。 | [说明](christmas-cookie-orders/README.md) |
| [圣诞晚宴厨房](christmas-supper/index.html) | 合成 | 拖动相同的顶层食材合成备料，集齐食谱中的两项后烹饪并上菜。Space 开始、暂停或继续自动演示，Backspace 重试。手机单指原地长按 650 毫秒切换自动演示，双指长按 650 毫秒重试。 | [说明](christmas-supper/README.md) |
| [圣诞热可可摊](christmas-cocoa/index.html) | 合成 | 左右拖动瞄准后松开发射。同级杯子相遇可磁吸合成，合出目标热可可交单。Space 开始、暂停或继续自动演示，Backspace 重试。手机单指原地长按 650 毫秒切换自动演示，双指长按 650 毫秒重试。 | [说明](christmas-cocoa/README.md) |
| [圣诞宝箱合成](christmas-treasure-merge/index.html) | 合成 | 拖动相同物件合成，逐格揭开食材和宝箱。Space 开始、暂停或继续自动演示，Backspace 重试。手机单指原地长按 650 毫秒切换自动演示，双指长按 650 毫秒重试。 | [说明](christmas-treasure-merge/README.md) |
| [圣诞礼物工坊寻宝](christmas-beach-treasure/index.html) | 合成 | 拖动相同棋子合成，逐块揭开宝箱。Space 开始、暂停或继续自动演示，Backspace 重试。手机单指原地长按 650 毫秒切换自动演示，双指长按 650 毫秒重试。 | [说明](christmas-beach-treasure/README.md) |
| [圣诞海岸合成](christmas-coast-merge/index.html) | 合成 | 将同级材料两两拖到一起，依次做出折叠面团、星形姜饼、糖霜屋板和姜饼屋。Space 开始、暂停或继续自动演示，Backspace 重试。手机单指原地长按 650 毫秒切换自动演示，双指长按 650 毫秒重试。 | [说明](christmas-coast-merge/README.md) |
| [圣诞配对烹饪](christmas-dinner-match/index.html) | 消除 | 拖动一个食材到相同食材上。没有可配对的食材时，点击 COOK THE LAST INGREDIENTS 完成最后一道料理。空格控制自动演示，退格重试。 | [说明](christmas-dinner-match/README.md) |
| [圣诞石牌连锁](christmas-tree-tiles/index.html) | 消除 | 点击一列放下石牌。上下左右至少两枚相同图案相连时裂开消除，上方石牌落下可继续连锁。空格控制自动演示，退格重试。 | [说明](christmas-tree-tiles/README.md) |
| [圣诞水果山谷](christmas-orchard/index.html) | 消除 | 点击一列放入当前水果，横向或纵向连成至少三个相同水果即可消除。清空棋盘即可完成。空格控制自动演示，退格重试。 | [说明](christmas-orchard/README.md) |
| [姜饼试玩](christmas-gingerbread/index.html) | 合成 | 跟随手势合成三次，分别点交两个满级成品。Space 自动演示，Backspace 重试。 | [说明](christmas-gingerbread/README.md) |
| [圣诞宝箱加速版](christmas-treasure-fast/index.html) | 合成 | Space 自动演示，Backspace 重试。 | [说明](christmas-treasure-fast/README.md) |
| [圣诞工坊加速版](christmas-workshop-fast/index.html) | 合成 | Space 自动演示，Backspace 重试。 | [说明](christmas-workshop-fast/README.md) |
| [圣诞海岸混音版](christmas-coast-mix/index.html) | 合成 | Space 自动演示，Backspace 重试。 | [说明](christmas-coast-mix/README.md) |
| [圣诞饼干工坊 v4](christmas-cookie-fast/index.html) | 合成 | Space 自动演示，Backspace 重试。 | [说明](christmas-cookie-fast/README.md) |
| [海岛双品订单合成](island-orders/index.html) | 合成 | Drag identical same-level foods to merge. Double-tap a requested finished product to serve both products, or tap the ready order. Space toggles Auto Play; Backspace retries. | [说明](island-orders/README.md) |
| [圣诞副棋盘订单](christmas-orders/index.html) | 合成 | 点击礼盒生成基础棋子，拖动同级棋子升级，单击所需成品或绿色顾客订单交付。Space切换自动演示/暂停，Backspace重试；手机单指长按演示，双指长按重试。 | [说明](christmas-orders/README.md) |
| [圣诞主界面烹饪订单](main-orders/index.html) | 合成 | 合成食材、投入厨具、取菜后单击双商品交单；Space控制自动演示，Backspace重试。 | [说明](main-orders/README.md) |
| [像素小狗](pixel-sort/index.html) | 整理 | 先看小狗图案，再打乱并还原宝石。按空格或点 Auto Play 开始或暂停，按退格重置。 | [说明](pixel-sort/README.md) |
| [小镇宠物合成](pet-cafe/index.html) | 合成 | 拖合两只相同宠物，落点周围的提箱自动打开。 | [说明](pet-cafe/README.md) |
| [海滨小镇焕新](town-renewal/index.html) | 装饰 | 拖动画面局部翻新，轻点或按空格播放完整演示、暂停或继续。Backspace 还原。 | [说明](town-renewal/README.md) |
| [官邸经典副棋盘](midnight-clues/index.html) | 合成 | 点击气泡放棋，拖合相同线索。点击任务板领奖。空格控制演示，退格重开。手机单指长按控制演示，双指长按重开。 | [说明](midnight-clues/README.md) |

## 静态网站

这些文件可直接作为静态网站托管，首页入口为根目录 index.html。现有成品无需编译，网站根目录即为部署内容根目录。

各样本的 index.html 内嵌运行所需的图片、操作音效和代码，单文件离线可玩；合集首页的预览图和商标是额外的网站展示文件，需要与首页一起托管。

GitHub 中保存首页、83 个独立试玩、预览图、必要商标及说明。ZIP 为本地归档，继续保存在本地下载包目录。参考视频、测试浏览器缓存和原始素材由本地工作目录维护。

## 附加视频

[washface.mp4](washface.mp4) 放在仓库根目录，与合集一起保存。

## 操作音效与体积

标准试玩仅保留操作音效。food-merge-demo 使用该样本指定的音乐。圣诞宝箱合成、圣诞礼物工坊寻宝和圣诞海岸合成使用《Jingle Bells》及《Deck the Halls》的器乐改编，回应乐句由 Magenta MusicRNN 续写，海岸版采用 1.3 倍节奏，合成时伴奏暂时降低。用户操作后可以播放音效，后台隐藏或广告不可见时暂停声音。大图采用 WebP，列表按可见位置加载预览图。独立试玩中不设置返回列表按钮。

各 HTML 均低于 5,000,000 字节。[体积记录](体积与音乐检查.md)。

## 当前样本说明

### 玉米旋转消除

逐行转动玉米圆环，对齐颜色，再沿同色连线拖动消除，变成爆米花。 支持 AUTO PLAY 自动操作、暂停继续及手动重试。

- 操作：左右拖动一个圆环；沿对齐的同色连线拖动。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。
- 结尾：玉米连线消除达标，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](corn/README.md)

### 饮料摊经营

轻拖让 3D 版 Sera 走路，拉远让她跑步。在扩宽的饮料摊里取杯，为顾客交付饮料，收款后再升级机器和扩建第二个柜台。满载时镜头跟随杯塔调整。 Sera 获胜时跳起冲拳，闭眼一笑。

- 操作：按住画面拖动控制移动；电脑也可用方向键或 WASD。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。手机双指缩放，电脑滚轮缩放。
- 结尾：饮料摊完成经营目标，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](market/README.md) · [Sera 跳跃庆祝与基础动作](market/motion.html?v=526087a07d57#victory)

### 俄罗斯方块

随机出块，旋转和选择落点。只有整排填满才消除，持续清理初始彩虹墙。 支持 AUTO PLAY 自动操作、暂停继续及手动重试。

- 操作：左右拖动选择落点，松手下落；ROTATE 旋转，DROP 落下。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。
- 结尾：墙面清空或本局失败，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](block/README.md)

### 公主蝴蝶拼图

两阶段补齐 24 块拼图，底部左右滑动选择全部待拼块，完成后播放蝴蝶动画。

- 操作：左右浏览全部拼片，向上或斜向拖曳提片；AUTO SOLVE 支持暂停、继续；完成后保持最后一帧。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。
- 结尾：蝴蝶揭晓动画播放完毕，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](jigsaw/README.md)

### 雨夜撑伞拼图

使用撑伞人物图片完成两阶段拼图，结尾呈现雨线、伞面水花、滴水和地面涟漪。

- 操作：左右浏览全部拼片，向上或斜向拖曳提片；AUTO SOLVE 支持暂停、继续；完成后保持最后一帧。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。
- 结尾：雨景拼图揭晓后，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](rain-jigsaw/README.md)

### 海岛配对烹饪

将相同食材拖到一起消除，获得烤箱、食材篮和烤架奖励，清空 91 格露出海岛人物图。

- 操作：把一个食材拖到另一个相同食材上。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。
- 结尾：所有食材清盘，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](merge-cook/README.md)

### 饮品发射合并

左右选位、松手发射，杯子紧凑错列，同级磁吸范围恢复并扩大 30%，相互传力，合成后继承惯性继续滑行，最终水果壶交付订单。

- 操作：左右拖动选择位置，松手发射；同级进入范围后磁吸合成并继续滑行，NEXT 预览下一杯。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。
- 结尾：饮品完成交付，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](drink-merge/README.md)

### 寿司传送带

五列随机食材按前端同类组出料，厨师加工后逐份交付；8 位顾客随机入座，完成 52 单，顶部头像、订单和进度分开显示。 中央主厨采用厨师版 Sera 的 Spine 动画。

- 操作：点击一列前端连续同类食材。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。
- 结尾：寿司订单结算完成，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](sushi-belt/README.md)

### 洗衣房寻物

十件物品统一使用同一视角，按架板、台面和篮沿摆放，保留前景遮挡。找齐后显示 Good Job! 并保持最后画面。

- 操作：点击找齐五类各两件；HINT 提示位置，AUTO PLAY 每秒收集一件。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。
- 结尾：找齐十件物品，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](hidden-laundry/README.md)

### 杯子泡泡射击

在海上木桥瞄准发射彩色杯子，切换三杯备选；同色成组消除，失去连接的杯子弹起滚落，逐段清空心形与菱形盘面。

- 操作：按住拖动瞄准，松开发射；点击发射圈或 SWAP 切换杯子。 已消失颜色自动舍弃并补杯。 自动演示遇到遮挡会继续落杯，不因缺少同色落点停止。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。
- 结尾：本局射击结束，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](cup-shooter/README.md)

### 海岛酒店经营

首桌 60、两趟搬钱开局；经历 10 项建设，付费雇佣四类收款员与清洁员。泳池入口有实体开门动画，开张资金为 3000，人数与资金进度集中在顶部，开张按钮融入任务栏。 主角使用 Sera 造型，货物和现金随身搬运，抵达购买点后逐叠付款。 Sera 获胜时跳起冲拳，闭眼一笑。

- 操作：拖动、点地或 WASD 移动建设与补货；STAFF 付费雇佣收款员和清洁员。AUTO 完整经营，满足开张条件后可点 OPEN HOTEL。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。
- 结尾：酒店完成开张，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](hotel-tycoon/README.md)

### 花店收割经营

收割、打包、搬运、出售，逐步雇用八位员工；扩建四块花田和两个柜台，最多六路同时售卖，减少库存堆积，开张花卉节。 主角使用 Sera 造型，货物和现金随身搬运，抵达购买点后逐叠付款。 Sera 获胜时跳起冲拳，闭眼一笑。

- 操作：拖动、点地或 WASD 移动，收割并搬花束出售。TEAM 菜单雇工、扩容至六路并行售卖；AUTO 完整经营。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。
- 结尾：花店建设完成，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](flower-shop/README.md)

### 海滨双层果汁餐厅

上下楼经营海滨餐厅：榨汁、搬运、送餐、收钱、清桌，逐步开启三张餐桌和员工。 Sera 获胜时跳起冲拳，闭眼一笑。

- 操作：拖动、点地面或 WASD 移动；站在标识处拿货、卖货、收钱和建造。可开启自动试玩。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。
- 结尾：完成最后一项扩建并展示 1.75 秒，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](seaside-cafe/README.md)

### 橙汁工厂与人潮

经营橙汁工厂，搬运玻璃杯到柜台，解锁果实传送带、四条独立队列和多名员工。 Sera 获胜时跳起冲拳，闭眼一笑。

- 操作：拖动、点地面或 WASD 移动；站在标识处拿货、卖货、收钱和建造。可开启自动试玩。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。
- 结尾：完成最后一项扩建并展示 1.75 秒，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](juice-factory/README.md)

### 汉堡工厂与汽车取餐

收集奶酪、番茄、肉饼，三种原料齐备才能制作汉堡；解锁三条点餐队列和汽车取餐窗口。 Sera 获胜时跳起冲拳，闭眼一笑。

- 操作：拖动、点地面或 WASD 移动；站在标识处拿货、卖货、收钱和建造。可开启自动试玩。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。
- 结尾：完成最后一项扩建并展示 1.75 秒，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](burger-diner/README.md)

### 双层温室花店

快速批量采花与包装，一趟可搬 24 盆、升级后 48 盆；开局两路自动售卖，逐步扩充四路柜台和三片花田。 Sera 获胜时跳起冲拳，闭眼一笑。

- 操作：拖动、点地面或 WASD 移动；站在标识处拿货、卖货、收钱和建造。可开启自动试玩。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。
- 结尾：完成最后一项扩建并展示 1.75 秒，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](greenhouse-florist/README.md)

### 货架三件归类

拖动货架上的商品，每格放齐三个相同商品即可清空。整理全部 16 组，在时间和步数耗尽前完成。

- 操作：拖动商品到货架，三个相同商品清空一格。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。
- 结尾：本局结束，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](goods-sort/README.md)

### 落石通道救援

合成两把宝石钥匙。第一把解锁后，Sera 会跑下雪阶。第二把打开出口，让她躲开落石。 Sera 获胜时跳起冲拳，闭眼一笑。

- 操作：拖动或依次点击两个相同零件进行合成。点合好的宝石钥匙即可使用，也可拖到门锁上。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。
- 结尾：本局结束，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](avalanche-rescue/README.md)

### 水塔排水救援

合成两把管钳，依次打开两个排水口。第一次把水位降到 Sera 胸口，第二次排空水塔。 Sera 获胜时跳起冲拳，闭眼一笑。

- 操作：拖动或依次点击两个相同零件进行合成。点合好的管钳即可使用，也可拖到排水口上。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。
- 结尾：本局结束，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](water-tower/README.md)

### 彩球机关灭火

合成金色滑轮吊钩，拉开横杆放下水球。释放三批水球扑灭火焰。 Sera 获胜时跳起冲拳，闭眼一笑。

- 操作：拖动或依次点击两个相同零件进行合成。点合好的滑轮吊钩即可使用，也可拖到横杆上。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。
- 结尾：本局结束，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](ball-fire-rescue/README.md)

### 双水阀与熔岩救援

合成蓝色阀轮打开水闸。第一间放水灭火，第二间冷却熔岩形成石路。换房时保留棋盘上的零件和成品。 Sera 获胜时跳起冲拳，闭眼一笑。

- 操作：拖动或依次点击两个相同零件进行合成。点合好的蓝色阀轮即可使用，也可拖到水闸上。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。
- 结尾：本局结束，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](water-valve-rescue/README.md)

### 层叠麻将配对

按麻将接龙规则配对 68 张牌：上方无遮挡且至少一侧空着才能选择。五次错配、无法配对或时间耗尽会失败。

- 操作：点击两张相同自由牌；上方无遮挡、至少一侧开放。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。
- 结尾：本局结束，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](mahjong-pairs/README.md)

### 彩色箭头脱困

两关缠绕解谜：第一关保持 28 条不规则路线，通关后解锁 200 箭头地狱关。密集线路相互嵌套，可放大到 4 倍并拖动、双指缩放；三次碰撞或超时失败。

- 操作：先解开 28 箭头，再挑战 200 箭头；放大、拖动、双指缩放查看路径，三次碰撞失败。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。
- 结尾：保留第一关的 HELL MODE 入口，第二关通关或本局失败，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](arrow-escape/README.md)

### 贴纸杂货店

把空调、窗户、家具、商品和 Sera 朋友们的 36 张贴纸放进等距杂货店；五个柜子采用已确认设计，瓶罐按层板高度和深度摆入柜内。

- 操作：左右滑动选贴纸，用弯头镊子从下方拖进对应位置；先放货架再摆商品。音乐按钮只控制配乐，操作音效默认有效。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。
- 结尾：全部贴纸就位，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](sticker-shop/README.md)

### 同色双点连线

自由画线连接同色双点，绕开其他点和已经连好的线。六关外围保留完整绕行空间，第一关自动示范使用笔直连线和清晰折线；大画布与字母圆点，划线使用轻短清脆提示音。

- 操作：按住一个点自由画线到同色点；不能碰到不同颜色的点或交叉已有连线。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。
- 结尾：六关全部完成或本局失败，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](dot-link/README.md)

### 贪吃蛇重力解谜

吃苹果长身体，绕砖块转身，用身体搭桥；失去支撑时整条蛇一起下落。前七个短关卡，第八关为 121 苹果城堡，167 步完整路线；手机默认放大跟随，支持小地图查看远处。

- 操作：滑动、方向按钮或方向键移动；吃完所有苹果进入旋涡，利用身体留在平台上方保持支撑。第八关手机默认放大，MAP 查看全景、PLAY 返回；拖动小地图查看远处。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。
- 结尾：第八关通关，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](snake-puzzle/README.md)

### 堆叠合成接单

两层堆叠原料，可信双原料配方；海鸥、Zuri、Oli、Chloe 依序接单，Sera 仅出现在提交提示层。

- 操作：拖动同类原料合并为备料，集齐两种备料后烹饪并提交四份订单。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。
- 结尾：四份订单完成，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](stack-merge/README.md)

### 雪球搭桥竞速

Sera 与蓝色对手双人雪球搭桥竞速。零积雪开局，每次拾取加一份，消耗铺阶上楼。保留正常步行速度和独立放慢的雪球自转；底部 AUTO PLAY 与 RETRY，沉浸式画面无计时、排名和解释文案。 Sera 获胜时跳起冲拳，闭眼一笑。

- 操作：按住画面拖动控制 Sera，电脑也可用方向键/WASD。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。
- 结尾：本局结束，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](bridge-race/README.md)

### 柜台员工升级

在六条柜台队列中取餐、送餐、收款，并在增员与速度升级之间安排支出。Sera 实际搬运餐品和现金，到购买点逐份付款。48 位满意成功，6 位超时离开失败。 Sera 获胜时跳起冲拳，闭眼一笑。

- 操作：点击餐厅开始；点击柜台优先处理队列。底部 WORKER / SPEED 购买升级。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。
- 结尾：本局结束，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](worker-rush/README.md)

### 海边牛排烧烤

三烤位控制熟度，按顾客逐片加酱或禁酱；五单短流程，三次错误失败。

- 操作：点击生肉入烤位，熟透夹到盘子，按订单加酱并出餐。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。
- 结尾：本局结束，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](steak-grill/README.md)

### 火锅配餐

按顾客点单把食材加入网篮，煮熟提起，添加正确蘸酱再提交。夹生、过火、错配料或错酱累计三次失败，五单完成成功。

- 操作：点击食材加入网篮；点击锅开始煮，绿圈熟透后点提篮；选黄酱或红酱，点击订单提交。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。
- 结尾：本局结束，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](hot-pot/README.md)

### 食材分拣订单

九盘逐层分拣立体食物，为游戏内客人配齐双物料订单。四格备餐区和后层遮挡带来顺序策略；三关约49秒自动演示。

- 操作：点击餐盘的顶层物料，配齐当前双物料订单。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。
- 结尾：三关通关或本局失败，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](food-sort/README.md)

### 色块机关拼形

按目标图释放色块，利用弹板、斜带、谷底风力、四色顺序和石台爆破完成五关物理拼形。错误显示大红叉，自动示范与手动共用真实刚体碰撞。

- 操作：点击半透明色块释放；拖动可调整水平落点。第二关待释放砖块连续跟随慢速斜带凹口，可直接点击，落稳后再释放下一块。对照顶部目标完成机关。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。
- 结尾：第五关通关或本局失败，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](block-builder/README.md)

### 彩块搭形

释放悬空彩块，以真实重力和碰撞搭出目标。落稳后比较整体颜色与结构，容许细缝、轻微偏移和整体平移；明显错层、错色或倾倒显示红叉。

- 操作：点击悬空积木释放；按支撑关系搭出目标。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。
- 结尾：本局结束，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](shape-drop/README.md)

### 石牌连锁

粉灰颗粒石牌嵌入灰色石槽。选择一列投下顶部果实石牌，同图案接触粉碎，上方牌重力下落并触发连锁。

- 操作：点击一列投下顶部石牌；落牌与同图案相连时粉碎。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。
- 结尾：本局结束，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](stone-tiles/README.md)

### 多层水果金字塔

沙漠暖色背景，九层高密度白陶瓷水果牌；只取未被盖住的牌，放进七格收纳槽，三个相同图案消除。384张牌构成可验证完整解，支持实际成功与失败。

- 操作：点击未被盖住的水果牌。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。
- 结尾：本局结束，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](tile-pyramid/README.md)

### 水果填色收集

7×7厚陶瓷水果牌，按上方目标逐个收集，为六种大水果由底向上填入颜色。18次合法目标点击完成短局。

- 操作：点击上方当前目标对应的水果，每种收集3张。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。
- 结尾：本局结束，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](tile-fruit/README.md)

### 花园连线收集

7×11厚陶瓷花草牌，拖过相邻同花长链，飞入六张目标牌逐张扣数；原位牌列下落和顶部补牌，15步合法解法约30秒。

- 操作：按住一张花牌，拖过水平、竖直或斜向相邻的同花，至少3张后松手。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。
- 结尾：本局结束，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](tile-garden/README.md)

### 山谷水果落牌

山谷风景与金边半透明牌区，51张水果牌形成两岸台阶。点击一列放下当前水果，横向或纵向三个连续同型消除，其他牌保持原格位；78步可完成整局。

- 操作：点击金框牌区的一列，当前水果落在该列最高牌上方。电脑用 Space 开始、暂停或继续自动演示，Backspace 重试。手机在游戏画面单指原地长按 650 毫秒控制自动演示，双指原地长按 650 毫秒重试。
- 结尾：本局结束，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](tile-valley/README.md)

### Chef Merge

Original gameplay with Juicy Journey artwork.

- 操作：Drag matching pieces together or tap the highlighted original controls. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game.
- 结尾：原有结果和奖励反馈完成，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](chef-merge/README.md)

### Sushi Clear

Original gameplay with Juicy Journey artwork.

- 操作：Drag matching pieces together or tap the highlighted original controls. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game.
- 结尾：原有结果和奖励反馈完成，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](sushi-clear/README.md)

### Harbor Merge

Original gameplay with Juicy Journey artwork.

- 操作：Drag matching pieces together or tap the highlighted original controls. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game.
- 结尾：原有结果和奖励反馈完成，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](harbor-merge/README.md)

### Harbor Rescue

Original gameplay with Juicy Journey artwork.

- 操作：Drag matching pieces together or tap the highlighted original controls. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game.
- 结尾：原有结果和奖励反馈完成，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](harbor-rescue/README.md)

### 三明治订单

按小票选择火腿、酸黄瓜、番茄、洋葱、生菜与酱料，用上层面包封口。首单之后进入原4×4洋葱合成小游戏，再完成第二张订单。

- 操作：Tap each ingredient shown on the ticket, then the top bread. Merge matching pieces in the onion mini-game. AUTO PLAY follows the original recipe and legal merge hints. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game.
- 结尾：原有结果和奖励反馈完成，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](recipe-merge/README.md)

### 篮筐配餐

从60枚重叠食材中取当前订单所需的食材，每种三份，保留原逐像素遮挡、锅中烹饪、出菜和收钱动画。

- 操作：Tap exposed ingredients shown on the ticket. Collect three of each, tap the cooked dish, then collect the payment. AUTO PLAY follows the original guide targets and visible pixels. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game.
- 结尾：原有结果和奖励反馈完成，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](recipe-match/README.md)

### 塔可订单

先放玉米饼，再按小票加入肉末、蔬菜、芝士、酱汁与青柠，折饼出菜。保留原配料检查与制作动画。

- 操作：Place the tortilla first. Add the ingredients shown on the ticket, then fold and serve. AUTO PLAY uses the same ingredient controls. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game.
- 结尾：原有结果和奖励反馈完成，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](recipe-stack/README.md)

### 日式厨房合成

保留原11×7棋盘、拖动合成、升级、补充掉落和目标收集。核心料理替换为同义JJ风格图标。

- 操作：Drag a matching piece onto another to merge. Tap a completed target to collect it. AUTO PLAY follows the original legal merge and collection hints. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game.
- 结尾：原有结果和奖励反馈完成，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](recipe-kitchen/README.md)

### 煎锅订单

按订单把原料加入煎锅，盖锅烹饪，再点锅出菜。保留原配方、食材检查、Spine动作与金币反馈。

- 操作：Add the ingredients shown on the ticket. Tap the lid to cook, then tap the pan to serve. AUTO PLAY waits for the original cooking and serving callbacks. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game.
- 结尾：原有结果和奖励反馈完成，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](recipe-tiles/README.md)

### Coast Memory

Original gameplay with Juicy Journey artwork.

- 操作：Drag matching pieces together or tap the highlighted original controls. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game.
- 结尾：原有结果和奖励反馈完成，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](coast-memory/README.md)

### Shell Merge

Original gameplay with Juicy Journey artwork.

- 操作：Drag matching pieces together or tap the highlighted original controls. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game.
- 结尾：原有结果和奖励反馈完成，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](shell-merge/README.md)

### Coast Merge

Original gameplay with Juicy Journey artwork.

- 操作：Drag matching pieces together or tap the highlighted original controls. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game.
- 结尾：原有结果和奖励反馈完成，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](coast-merge/README.md)

### 熔岩抽针救援

Pull the pins, launch the rescue, then swap drinks to clear the stones.

- 操作：Pull the lower pins first, then swap adjacent drinks to clear the stones and rescue the girl. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game.
- 结尾：原有结果和奖励反馈完成，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](lava-pins/README.md)

### 果汁下落合成

Drop and merge Juicy Journey drinks with the original tabletop physics and order rewards.

- 操作：Drag a drink to aim, then release it. Matching drinks merge into the next level. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game.
- 结尾：原有结果和奖励反馈完成，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](juice-drop/README.md)

### 房间寻物

Find 10 objects in the illustrated room. Match the items shown at the top.

- 操作：Find and tap the objects shown in the top row. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game.
- 结尾：原有结果和奖励反馈完成，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](hidden-room/README.md)

### 果实落井

Drop fruit into the stone-filled well, merge matching fruit and open the next chamber.

- 操作：Drag to aim and release fruit into the well. Matching fruit merges and breaks the stones. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game.
- 结尾：原有结果和奖励反馈完成，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](fruit-well/README.md)

### Juice Sort

将彩色分层果汁倒入同色瓶子，收集草莓汁与柠檬汁，带上浮气泡和原生玻璃倒瓶动画。

- 操作：Tap a bottle, then an empty or matching top color. Fill both collectors. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game.
- 结尾：两处收集目标完成，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](juice-sort/README.md)

### Beach Treasure

在沙滩盘面合并同级道具，解开周边遮挡，完成大宝箱的四个揭露区域。

- 操作：Drag matching items together. Reveal all four chest sections. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game.
- 结尾：四块宝箱揭晓且钻石到账，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](beach-treasure/README.md)

### Treasure Map

合并道具逐格揭开藏宝图，发现三处宝箱，并收取金币与钻石。

- 操作：Drag matching items together. Discover all three treasures. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game.
- 结尾：三个宝箱奖励反馈完成，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](treasure-map/README.md)

### 海岛货架整理

用 Juicy Journey 本地商品整理六个货架隔间。同类三件打包出货，三关短流程；盘面、美术陈列和逻辑独立设计。

- 操作：Drag goods into empty spots. Three identical items in one compartment are packed. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game.
- 结尾：三个货架完成或步数用尽，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](shelf-sort/README.md)

### 双订单合成

根据 Juicy Journey 多订单提交视频重建。7×9 棋盘，同级合成升级；双订单各需两件成品，交付后金币飞向顶部钱包。四位本地角色依次接单；首单提供桃子合成、牛奶合成、双击奶油交付的三步手指引导。

- 操作：Drag identical items to upgrade. Double-tap a requested finished item, or tap a green order, to serve both items. Merge energy and gems; double-tap to claim 15 or 30. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game.
- 结尾：四单完成且 560 金币到账，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](order-merge/README.md)

### 宝箱合成演绎

参考 Foodstars 原片重建的 33 秒竖版合成演绎。连续直线白手套引导，合成落点周边绿色草地揭示、金币飞行；宝箱逐块变色、抖动落灰，最后一次合成开箱，奖励到账后显示下载弹窗。使用 JJ 本地物料与英文 logo。

- 操作：Starts paused. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game.
- 结尾：宝箱开启且奖励到账，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](food-merge-demo/README.md)

### 整理小镇

近景2.5D小镇，99个独立物件、20个语义类别，每类3–7件；三张轮换订单与7格暂存栏。逐个收走居民、动物、车辆、房屋和家具，最终只留街道和地基。

- 操作：Tap visible objects by category. Current orders accept matching objects; others use seven storage slots. Auto Play demonstrates the full cleanup. Space or a one-finger hold toggles Auto Play. Backspace or a two-finger hold resets the game.
- 结尾：小镇清理结束，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](town-clear/README.md)

### 圣诞饼干工坊

樱桃红雪花棋盘配双订单。保留桃子、牛奶、角色与资源，用拐杖糖、星形饼干、树桩蛋糕和红色礼盒装点订单及棋面。 Sera 穿白绒金边披肩，Kai 穿蓝白雪花针织衫，Zoey 穿粉色冬青斗篷，Sophia 穿松绿节日开衫。

- 操作：拖动相同食材升级。集齐两件成品，双击所需成品或点击绿色订单交单。Space 开始、暂停或继续自动演示，Backspace 重试。手机单指原地长按 650 毫秒切换自动演示，双指长按 650 毫秒重试。
- 结尾：四单完成且 560 金币到账，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](christmas-cookie-orders/README.md)

### 圣诞晚宴厨房

在松针绿桌布和红边叠盘上备餐。保留原来的牛肉、面粉、土豆、番茄及顾客，四份成菜配星形节日饼干。 Zuri 穿紫绒披肩，Chloe 穿红色雪花毛衣并保留相机，Oli 和海鸥戴上节日帽与围巾，交单时由白绒披肩造型的 Sera 出场。

- 操作：拖动相同的顶层食材合成备料，集齐食谱中的两项后烹饪并上菜。Space 开始、暂停或继续自动演示，Backspace 重试。手机单指原地长按 650 毫秒切换自动演示，双指长按 650 毫秒重试。
- 结尾：四份晚宴订单完成，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](christmas-supper/README.md)

### 圣诞热可可摊

在圣诞橱窗前瞄准发射，共有十级饮品。沿用原版杯子和磁吸物理，加入薄荷姜饼杯与红色拐杖糖热可可目标杯。

- 操作：左右拖动瞄准后松开发射。同级杯子相遇可磁吸合成，合出目标热可可交单。Space 开始、暂停或继续自动演示，Backspace 重试。手机单指原地长按 650 毫秒切换自动演示，双指长按 650 毫秒重试。
- 结尾：热可可送达、收款反馈结束，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](christmas-cocoa/README.md)

### 圣诞宝箱合成

原来的绿地换成樱桃红雪花锁区。每次成功合成都揭开相邻的雪白底格，箱体随进度恢复颜色。

- 操作：拖动相同物件合成，逐格揭开食材和宝箱。Space 开始、暂停或继续自动演示，Backspace 重试。手机单指原地长按 650 毫秒切换自动演示，双指长按 650 毫秒重试。
- 结尾：宝箱奖励全部到账并展示余额，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](christmas-treasure-merge/README.md)

### 圣诞礼物工坊寻宝

在挂满花环的圣诞礼物工坊里拼出宝箱。壁炉、圣诞树和包装好的礼物围住棋盘，棋格带有金线和雪花刺绣。开局钱包有 120 金币。

- 操作：拖动相同棋子合成，逐块揭开宝箱。Space 开始、暂停或继续自动演示，Backspace 重试。手机单指原地长按 650 毫秒切换自动演示，双指长按 650 毫秒重试。
- 结尾：礼物工坊完成奖励结算，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](christmas-beach-treasure/README.md)

### 圣诞海岸合成

开场摆好八份面团和四份折叠面团。顺着五个食谱图标，完成十一组合成，烤出一座红顶姜饼屋。

- 操作：将同级材料两两拖到一起，依次做出折叠面团、星形姜饼、糖霜屋板和姜饼屋。Space 开始、暂停或继续自动演示，Backspace 重试。手机单指原地长按 650 毫秒切换自动演示，双指长按 650 毫秒重试。
- 结尾：海岸合成结束，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](christmas-coast-merge/README.md)

### 圣诞配对烹饪

录屏版，保留原玩法操作。BGM 使用用户提供的 Suno Cozy Christmas Swing，以 1.3 倍速连续播放。合成短音取自用户提供的 MP3。结算弹窗出现时，配乐在 0.9 秒内淡出。

- 操作：Space 自动演示，Backspace 重试。
- 结尾：晚宴配对结束，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](christmas-dinner-match/README.md)

### 圣诞石牌连锁

录屏版，保留原玩法操作。BGM 使用用户提供的 Suno Cozy Christmas Swing，以 1.3 倍速连续播放。合成短音取自用户提供的 MP3。结算弹窗出现时，配乐在 0.9 秒内淡出。

- 操作：Space 自动演示，Backspace 重试。
- 结尾：晚宴配对结束，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](christmas-tree-tiles/README.md)

### 圣诞水果山谷

录屏版，保留原玩法操作。BGM 使用用户提供的 Suno Cozy Christmas Swing，以 1.3 倍速连续播放。合成短音取自用户提供的 MP3。结算弹窗出现时，配乐在 0.9 秒内淡出。录屏关卡保留原选列、横竖三同与固定格位规则，精简为 14 次投放，使用新绘制的圣诞小镇背景。

- 操作：Space 自动演示，Backspace 重试。
- 结尾：晚宴配对结束，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](christmas-orchard/README.md)

### 姜饼试玩

合成姜饼、圣诞树、礼盒与节日甜点。满级成品点击交付，金币到达钱包时播放游戏内收集音效。

- 操作：Space 自动演示，Backspace 重试。
- 结尾：晚宴配对结束，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](christmas-gingerbread/README.md)

### 圣诞宝箱加速版

录屏版，保留原玩法操作。BGM 使用用户提供的 Suno Cozy Christmas Swing，以 1.3 倍速连续播放。合成短音取自用户提供的 MP3。结算弹窗出现时，配乐在 0.9 秒内淡出。

- 操作：Space 自动演示，Backspace 重试。
- 结尾：晚宴配对结束，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](christmas-treasure-fast/README.md)

### 圣诞工坊加速版

录屏版，保留原玩法操作。BGM 使用用户提供的 Suno Cozy Christmas Swing，以 1.3 倍速连续播放。合成短音取自用户提供的 MP3。结算弹窗出现时，配乐在 0.9 秒内淡出。

- 操作：Space 自动演示，Backspace 重试。
- 结尾：晚宴配对结束，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](christmas-workshop-fast/README.md)

### 圣诞海岸混音版

录屏版，保留原玩法操作。BGM 使用用户提供的 Suno Cozy Christmas Swing，以 1.3 倍速连续播放。合成短音取自用户提供的 MP3。结算弹窗出现时，配乐在 0.9 秒内淡出。

- 操作：Space 自动演示，Backspace 重试。
- 结尾：晚宴配对结束，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](christmas-coast-mix/README.md)

### 圣诞饼干工坊 v4

760660 v4 录屏版。保留四个真实订单、八次食材合成、560 金币完整到账，以及 v3 的 Sera/Zoey 构图调整。隐藏教学遮挡和底部空栏，棋盘保持原始等比格位。动作按 1.3 倍速运行，每次新产物留出识别时间。 使用与前七款相同的 Suno Cozy Christmas Swing AAC，1.3 倍速、保持音高；同一套采样合成音，收款音降低音量。视频 CTA 以 1.3 倍速播放，原声与 BGM 连续混合，最后 0.9 秒淡出。

- 操作：Space 自动演示，Backspace 重试。
- 结尾：四单完成且 560 金币到账，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](christmas-cookie-fast/README.md)

### 海岛双品订单合成

Three simultaneous two-product orders, authentic JJ food art, expressive half-body customers and independent gameplay effects.

- 操作：Drag identical same-level foods to merge. Double-tap a requested finished product to serve both products, or tap the ready order. Space toggles Auto Play; Backspace retries.
- 结尾：三份订单完成且 480 金币到账，显示本款主题弹窗。点击 DOWNLOAD 才会打开商店。
- [详细说明](island-orders/README.md)


### 圣诞副棋盘订单 · 2026-12-14

左侧 Zuri 要 LV3 糖杖，中间 Zoey 要 LV7 姜饼屋，右侧 Lily 要 LV14 圣诞村。左下角厨师 Sera 负责接单。三位顾客面向左侧，Sera 朝右看向棋盘。 订单奖励依次为 80、120、160 金币。保留圣诞副棋盘、M6 操作音效与《Cozy Afternoon Jazz》配乐。

[试玩](christmas-orders/index.html) · [说明](christmas-orders/README.md)


2026-12-07：圣诞礼物工坊寻宝、圣诞配对烹饪、圣诞石牌连锁、圣诞水果山谷、圣诞工坊加速版已修复BGM广告不可见停声与恢复；改用已有内嵌AAC，保留原曲、音量、速度、玩法和CTA。首次交互、手动暂停/重试、页面离开与尾版阶段均已核对。

## 圣诞主界面烹饪订单（2026-12-07实录重建）

[Christmas Kitchen](main-orders/index.html) 已按用户MuMu录屏重做主界面、食材与厨具流程、横向双商品订单、合成旋风和交单补位。修正录屏底图导致的双棋盘叠层，选中标记改为四段圆角白色角标。背景单独清理，角色和事件美术优先使用原素材/实录前景，玩法仍可真实交互。人物视频及音效异步加载，不再卡住入口；内嵌内容分段，人物视频尚未收完时可先操作棋盘；视频不可用时显示同源静态帧。分别校准顾客比例，蝴蝶及倒计时已移除。冰箱与岛屿使用Close并可点击外侧关闭，JUICY TIME已移除。2026-12-08修订Milk图标在合成后撑出格子的尺寸问题；左下存储统一命名Ice Box，初始Square Pan和Small Pan各一个，引导仍可逐阶合成所需锅具。Ice Box中按真实库存显示0/2、1/2、2/2，目标锅具和Close均有高亮与前景手指提示；关闭后继续棋盘引导。HTML首屏提前占好容器比例，尺寸稳定后再显示，同一布局的尺寸变化保留棋盘与特效画布。锅具选中后点击其他格子只取消或切换选中，拖动才能移动、交换或合并锅具，食材入锅和单击交单仍可用。NEW COOKWARE等弹窗标题统一深色纯色字，无文字描边，移除黄色光晕。Sera已替换为用户Sera_chef目录的原始PNG图集与Spine 4.2.39渲染的厨师版，播放约10.63秒loop待机动作；透明视频及静态回退图同步替换，保持人物中心和原展示高度，新造型按比例显示。旧圣诞Sera源素材保留。首屏资源调整为先收到初始棋盘、订单和首操作内容，其他图片、音效、音乐及每个角色动作分段接入，首帧图片去重。当前首屏数据为862,116字节；无缓存128 KiB/s gzip慢网测试，首次可操作8.594秒降到4.91秒（约42.9%）。全部116张图片仍是WebP，道具运行副本在尺寸和透明通道不变的前提下压缩，原文件保留。Loading移除大图和Logo，仅保留简短文字，在玩法就绪时立即隐藏；顶部五栏两侧与棋盘对齐，中间三资源等宽填满。Sera恢复圣诞棋盘PSD原始绿色描金框，人物腰部在进度条后裁切，静态首帧和待机动画均不再穿出底部。宝箱及所有普通物品统一只通过拖动移位/交换/合并，点另一格只改变选中，不再携带已选物品。食材也通过拖动入锅，生成器、成品交单、资源双击领取等点击功能保留。顶部体力和钻石两个绿色加号已移除。底部物品详情/烹饪进度栏空闲隐藏，点击生成器会显示剩余次数，烹饪时显示倒计时和加速。棋盘引导仅让两个目标物品同步轻微缩放，不显示角框或格子光框，白色四角框仅用于实际选中。

独立HTML共3,883,382字节，含本次要求的Cozy Christmas Swing圣诞音乐与5秒烹饪循环；本地ZIP、预览和清单已同步。首次操作前静音，隐藏与暂停停声，重试等待新操作。所有订单奖励图标均显示数量，1不省略。完整流程、触屏、SDK可见性、横竖布局和音频门控已通过浏览器检查，渠道真机与iOS静音开关待验收。旧Fruit Orders本地归档保留。


## 2026-12-11 试玩反馈修复

- [christmas-gingerbread](christmas-gingerbread/index.html)：恢复左上原生金币展示框，金币飞向原来的钱包位置并累计数字；重试恢复初始余额。
- [island-orders](island-orders/index.html)：加入Cozy Afternoon Jazz轻爵士音乐，使用80kbps立体声AAC；首次真实操作后响起，暂停/后台保留进度，结束900ms淡出，重试等待下一次操作。合成按产物等级使用素材库M6声音，保持逐级独立映射。角色配音仍关闭。
- [christmas-orders](christmas-orders/index.html)：首屏先显示简短Loading提示并加载可操作棋盘；音乐与顾客动画改用首屏之后的内嵌数据分段接入，不等待整包加载。BGM改为同曲80kbps立体声AAC，音量不变。引导手缩为原来的80%，指尖坐标保持，层级高于棋子、拖动物品和飞行图标。顾客名单见上方圣诞副棋盘订单说明。
- [christmas-coast-mix](christmas-coast-mix/index.html)：隐藏顶部订单区域，移除外围留边和装饰边框；棋盘容器及内嵌引擎填满当前视口，保留原生坐标适配、完整盘面与结算。
- [christmas-dinner-match](christmas-dinner-match/index.html)：爆炸后的主图先渐隐到零，再结束阶段；追加有衰减的暖色冲击环和余焰，粒子跨阶段继续消散。保留实际目标、消除数量、落子与结算时点，避免阶段切换时突然截断。
- [christmas-beach-treasure](christmas-beach-treasure/index.html)：钱包及开箱后飞行的奖励均改为单颗尖底切面钻石。沿用钱包原材质与标签位置，十颗奖励仍逐颗到账，共计300钻石。


## 2026-12-12 反馈修复

- [christmas-gingerbread](christmas-gingerbread/index.html)：棋盘内真实触碰即可启动原有BGM；金币展示使用Juicy Journey两枚金币堆与原生余额，保留金币飞行到账。按引导合成三次，实际提交两个成品并确认金币到账后结算。
- [island-orders](island-orders/index.html)：隐藏Auto Play和Retry按钮，使用Space、Backspace以及单指/双指长按。BGM增益0.18→0.50，约提高8.9 dB；保留原曲、M6逐级合成音效与暂停/恢复规则。双指移动取消长按重试。
- [christmas-orders](christmas-orders/index.html)：左下角替换为官方厨师Sera的Spine渲染动画，保留原六格位置和人物比例；先显示同款海报，再接入内嵌透明动画，不阻塞棋盘首屏。保留三个圣诞NPC、80%引导手及当前音乐。
- [christmas-coast-mix](christmas-coast-mix/index.html)：移除内外页面滚动条，棋盘与物品按同一坐标布局；自动演示优先向中心附近的合法棋子合成，最后成品位于屏幕中央。保持满屏背景和隐藏顶部订单区。

## 2026-12-12 布局与交互修正

- [christmas-coast-mix](christmas-coast-mix/index.html) 修复电脑横屏下格子与物品错位。格子、物品和引导手沿用引擎统一缩放，初始面团左右居中，保留满屏布局和隐藏滚动条。开局用饮料和点心补满中心面团外圈的 18 个空格，保持 12 个可合成面团居中。
- [island-orders](island-orders/index.html) 下移 NPC、订单卡和棋盘，移除原按钮留白和底部色带。长屏扩展海岛背景，顶部资源栏固定，点击与奖励飞行位置同步。三位顾客上移，肩膀和上身露出更多。保留订单卡与棋盘的位置，点击顾客或卡片均可交付。
- [christmas-gingerbread](christmas-gingerbread/index.html) 移除游戏内右下角绿色下载按钮和点击热区，保留尾版下载入口、首触音乐和原订单结算。去掉樱花花瓣，改为缓慢飘落的小雪。保留原订单、音乐与尾版下载入口。
- [christmas-orders](christmas-orders/index.html) 左下角厨师 Sera 放大约 10%，保留眨眼、转头等待机动作，双手和袖口都在画面外。

## 2026-12-12 海岛订单与姜饼试玩

- [海岛订单](island-orders/index.html) 海岛咖啡店的三位顾客各点两份餐。最后一单金币到账后，结算卡展示 480 金币与下载按钮。
- [姜饼试玩](christmas-gingerbread/index.html) 合成姜饼、圣诞树、礼盒与节日甜点。满级成品点击交付，金币到达钱包时播放游戏内收集音效。

## 小镇宠物合成

[Pet Café Merge](pet-cafe/index.html)

在咖啡店合成宠物，带动周围提箱打开，点亮七格图鉴。 拖合两只相同宠物，落点周围的提箱自动打开。 集齐七种宠物，合出布偶猫后显示 Download。

## 海滨小镇焕新

[Seaside Makeover](town-renewal/index.html)

从海岸向上扫过，依次翻新灯塔、咖啡店、果汁吧和花园。 拖动画面局部翻新，轻点或按空格播放完整演示、暂停或继续。Backspace 还原。 焕新后的海滨街区全景。

## 官邸经典副棋盘

[Midnight Clues](midnight-clues/index.html) · [玩法说明](midnight-clues/README.md)

点击气泡放入线索，合到同级固定棋子上翻开相邻盖板。任务奖励会进入气泡队列。揭完 42 格后可继续收集。每次翻开相邻盖板时只响一声，约 0.29 秒。

本次合集内的操作指引统一使用手套的移动、按下两帧。没有手势引导的试玩沿用各自的操作方式。
