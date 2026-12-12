# 救援素材记录 · 双水阀与熔岩救援

2026-12-12 从 rescue-ed1ff5db0c74 更新为同级合成装备。保留品牌和主动点击下载行为。四款共用维护工具 rescue-scenes 下的渲染与交互模块。

Sera 的 12 个透明分帧姿势以项目官方 3d人设/Sera-3d.png 为参考，使用 ImageGen 制作。场景和立体图块另行生成。角色采用 3D 风格的预渲染精灵，现场效果由 Canvas 依据游戏进度绘制。没有导入骨骼模型，也没有打包竞品角色或素材。

装备路线为 铜齿轮 → 蓝齿轮 → 双齿轮 → 蓝色阀轮。四级装备图标由 ImageGen 按原主题生成，单个页面只内嵌本关的四帧透明 WebP。趣滋滋公司 API 辅助编写合成对选择逻辑。二至四级合成依次使用自有 M6 库的 Sfx_chess_merge_02.mp3、Sfx_chess_merge_03.mp3、Sfx_chess_merge_04.mp3。机关使用 Sfx_chess_unlock.mp3，结算保留短提示音，最后一把钥匙直接使用开锁音。

引导手取自本项目 main-orders/source/native/assets/hand.webp。素材使用 WebP 内嵌，场景只打包当前主题。趣滋滋公司 API 辅助编写碎石、阀轮及水柱效果。preview.webp 为当前网页在 720 × 1280 视口下的开场画面。
