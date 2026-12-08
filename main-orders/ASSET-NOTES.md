# 素材与处理记录

- 主参考：用户录制`D:/Mumu/Juicy Journey(10).mp4`，SHA256 `dadc3d30640f0d0f7c31f334c3bdf331c45412297011852147bdbf1011a58ef3`；1080×1920，约103.76秒。已按30fps提取3,106张原分辨率帧，局部连续帧用于校准旋风、出菜、齐单、交单与队列移动。
- 棋子、食材、厨具、菜品与资源来自`D:/Test/Juicy Journey/棋子/`原始PNG；订单框、资源图标、字体等沿用主界面PSD拆层和此前已确认的UI素材。
- 圣诞Sera：取用户录屏前6秒待机，裁切并恢复透明通道，编码为30fps RGB+Alpha H264。未将常服GIF改称圣诞服装，也没有给主角编造摆动动作。
- Zoey、Chloe、Kai：沿用`order_gif`转制的12fps RGB+Alpha片段，入场、待机、交单按实际状态播放。Canvas组件不随棋盘更新重建。
- Shining Path与JUICY TIME原生分离素材仅保留本地历史，当前试玩不内嵌、不触发。
- 圣诞背景：使用内置`image_gen`仅清理参考录屏中的人物、棋盘、订单、按钮、计数与文字，保留房间与绿色竖条背景。工作区原图为`source/native/assets/scene-clean-native.png`，压缩WebP独立内嵌；提示词、原始来源与工具记录在本地`source/native/background-edit-record.json`。背景里没有第二张棋盘。
- 合成旋风为Canvas独立绘制的渐细弧形拖尾，前后层围绕合并中心包裹，再衔接旧物消失与新物弹出；不是复制截图中的静态圆环。
- 字体使用hot_en_full规范化UI WOFF；音效继续沿用此前确认的Mystery Town生成、合成分级音符、齐单、交单与金币音效，本次按要求加入Cozy Christmas Swing圣诞BGM及Yumtopia烹饪声。
- 115张运行用图片及动画的来源、处理方式和哈希保留在本地`source/native/asset-manifest.json`。HTML中全部转为内嵌数据，不请求这些本地路径。

2026-12-07重新核对：[Unity试玩规范](https://docs.unity.com/en-us/user-acquisition/creatives/specifications/playable)、[AppLovin素材规范](https://legacy-support.axon.ai/en/growth/promoting-your-apps/creatives/best-practices-and-guidelines)。本轮完成浏览器离线、玩法、触屏、横竖布局、SDK可见性和音频门控检查，真实渠道SDK与iOS静音开关尚未进行设备验收。

## 2026-12-07加载与界面修订

人物H264片段和Web Audio解码不再列为全局开场门槛。三位顾客静态兜底帧由各自现有idle片段首帧恢复原Alpha，圣诞Sera使用已有hostPoster；正常解码时仍播放原动画，不添加BGM。以实录的可见轮廓为准分别设定Zoey、Chloe、Kai画布尺寸，避免透明留白导致等宽画布中的身高失衡。蝴蝶置于人物层后并保留点击入口。

JUICY TIME弹窗、播放分支和三张内嵌前景图已移除，原始参考与本地历史资产保留。Ice Box冰箱、岛屿弹窗均支持Close或点击遮罩关闭。

内嵌音乐置于第二段、人物视频置于第三段脚本，通过原播放器的load方法接入；第一段只带图片、字体、音效与播放元数据。这样无需等整份视频数据下载完再执行棋盘，且不新增外链、切换角色或重建画布。流式HTTP检查时，尾段保持未发送，棋盘已完成生成操作；释放尾段后人物动画正常恢复。

2026-12-08音画修订：烹饪开始播放Yumtopia的common_307645473煮沸冒泡声，处理为5秒循环；加工完成、加速结束或重试后停止，多锅并行时共享一层过程音。音乐使用本地Cozy Christmas Swing.wav，处理为约33.65秒无缝循环；首次真实操作后开始，隐藏/暂停时保留进度停声，结尾淡出，重试后等待下一次操作。

NPC订单奖励的加速球和事件代币均显示数量，1也不省略。蝴蝶及倒计时入口已删除，其面板图片不再内嵌；事件代币奖励保留在订单和结算反馈中，不再飞向该入口。其余角色、棋盘与Milk尺寸修复保持。

Ice Box教程复用已确认的白色手掌素材，使用独立的弹窗前景层与目标格发光，不新增角色或图片。锅具取出飞行也显示在遮罩上方。目标按道具键和当前库存重新定位，不依赖固定格序或定时假完成；Close和点击外侧关闭继续可用。

首屏采用CSS固定比例容器与裁切，再由尺寸稳定检查一次性显示；不新增整体缩放入场动画。调整尺度时不重复拆建棋盘或分配特效画布，切换实际横竖布局时才重排。尺寸对比与逐帧记录保留在本地source/native/qa/icebox-guide-20261208/。

锅具弹窗标题仅调整CSS为深色无描边，未替换字体或锅具图片。删除黄色光晕装饰；点击选中锅具后再点其他格不调用移动逻辑，拖动流程保持。

Sera厨师来源：D:/Test/Juicy Journey/Sera_chef/json/Sera_chef.json、Sera_chef.atlas.txt与Sera_chef.png。渲染原始loop动作，不重绘或修改服装。发布版使用246×376透明画面、左右RGB/Alpha封装H264（实际视频492×376），替换原录屏抠出的圣诞Sera；低兼容环境使用同动作首帧WebP。源文件哈希与渲染参数见source/native/asset-manifest.json及source/native/qa/sera-chef-20261208/。

启动段目前84张首屏/首操作图片，另31张高阶图片随后接入；全部115张资源仍为WebP。76张道具生成同尺寸q82运行副本，图片合计由726,238字节降为600,646字节，透明通道逐张验证一致；原WebP保留在assets/，运行副本放assets-runtime/。人物、字体、背景和UI美术不变。首帧图片在ASSETS中只存一份，人物配置引用同一URI。Sera与每个顾客动作分段执行，音效和音乐分别接入；全部数据继续内嵌，不依赖外部请求。冷启动记录见source/native/qa/startup-20261208/。

圣诞Loading画面提取自圣诞节Loading.psd/细化/图层44内嵌PSB的完整原画，未重绘；从原画直接生成480×678 WebP。官方英文Logo单独生成480×255 WebP并由HTML叠加，未沿用中文标识、版本号、适龄图标、固定进度或底部文字。图层原稿与智能对象保留。顶部只调整CSS网格和资源条尺寸位置，不改图标、数值或字体。证据见source/native/qa/christmas-loader-20261208/。

Sera底框使用圣诞节/棋盘1080圣诞节.psd的氛围1_1/订单+活动/派对时间2 拷贝/组72原始图层，183×219，WebP约2KB。框体为背景层，人物在进度条处裁切，进度条和礼物在前景；没有修改人物图、动画或脸部。

本次仅移除通用点选移位分支和顶部体力/钻石的两个HTML加号。宝箱和其他物品使用相同的拖动规则；原有拖动阈值、动画、素材、字体和音效保留。
