# 救援素材记录 · 双水阀与熔岩救援

## Sera 实时 3D 骨骼动画 · 2026-12-16

保留原版 Canvas 场景、装备、机关与结算逻辑。角色改用透明 WebGL 层，替换 12 张静态姿势图。上身动作由程序驱动，庆祝时按真实关节位置旋转骨骼，未拉伸手臂。 模型来自项目 Sera_3D模型与动作交付包。沿用 Market 的 50,639 顶点、78,000 三角面和 216 骨骼版本，内嵌 BaseColor、ORM 和 Idle、Walk、Run 三段动作。需要 WebGL，当前模型使用原有固定表情。

2026-12-12 从 rescue-ed1ff5db0c74 更新为同级合成装备。保留品牌和主动点击下载行为。四款共用维护工具 rescue-scenes 下的渲染与交互模块。

历史版本使用 12 张预渲染姿势图。场景和图块沿用原版素材。

装备路线为 铜齿轮 → 蓝齿轮 → 双齿轮 → 蓝色阀轮。四级装备图标由 ImageGen 按原主题生成，单个页面只内嵌本关的四帧透明 WebP。趣滋滋公司 API 辅助编写合成对选择逻辑。二至四级合成依次使用自有 M6 库的 Sfx_chess_merge_02.mp3、Sfx_chess_merge_03.mp3、Sfx_chess_merge_04.mp3。机关使用 Sfx_chess_unlock.mp3，结算保留短提示音，最后一把钥匙直接使用开锁音。

引导手取自本项目 main-orders/source/native/assets/hand.webp。素材使用 WebP 内嵌，场景只打包当前主题。趣滋滋公司 API 辅助编写碎石、阀轮及水柱效果。preview.webp 为当前网页在 720 × 1280 视口下的开场画面。
