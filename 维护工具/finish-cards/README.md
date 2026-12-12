# Juicy Journey 结算弹窗

从合集根目录运行 python 维护工具/finish-cards/apply.py。可以在命令后写一个或多个样例目录名。每次单款游戏重新生成 HTML 后，先运行这一步，再刷新 samples.json、首页版本号和 ZIP。脚本可重复执行。

themes.json 按样例 ID 保存配色、纹样、标题和三个棋子编号。sprites.json 保存游戏图标、英文 Logo 与 hot_en_full 字体子集。sources.json 记录原图的文件名和 SHA-256。弹窗只内嵌该款实际使用的资源。

海岛订单由自己的 source/template.html 生成并保留原生奖励和下载逻辑。其他试玩在原来的终局信号之后弹出对应卡片。箭头脱困、点线、贪吃蛇等保留中间关卡。姜饼的开局、引导和交付门槛保存在该样例的 source/feedback-20261212 目录。按引导三次合成、两次交付，第二次交付确认后等待金币数字到位。游戏玩法期间继续沿用各样例自己的音频和控制。

普通浏览器和广告容器均只接受真实的 DOWNLOAD 点击。Google Play 使用 com.quzizi.juicyjourney.google，App Store 使用 6790619552。广告容器优先使用可见且就绪的 MRAID。禁止展示即跳转或把遮罩设置成跳转区域。
