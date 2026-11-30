# 圣诞礼物工坊寻宝 · 素材来源

独立背景由内置 ImageGen 为本版生成。背景文件为维护工具/christmas-merge/gift-workshop.jpg。引擎使用原有食材、宝箱四块和手势碰撞逻辑。 基础玩法来自 beach-treasure；落版内嵌由用户提供的《圣诞CTA.mp4》转码的 540×960 视频。播放器和下载热区由 video-endcard.js 提供。

音效取自用户提供的 2026-11-23 recording freesound-org (1).mp3，截取约 1.121–1.436 秒，整理为 24 kHz 单声道并对尾音淡出。

维护工具/christmas-merge/winter-coast.py 可从已发行原版和同目录素材重建 HTML。

《Deck the Halls》使用传统曲调，本次制作独立器乐编曲。前八小节呈现曲调，后四小节的回应由 Magenta MusicRNN 的 chord_pitches_improv 模型续写。FluidR3 GM 采样演奏器乐，串铃单独编排。海岸版保持音高加速。本版循环约 24.41 秒。制作记录在本地评审/圣诞合成衍生/圣诞颂歌配乐/制作记录；模型 https://magenta.github.io/magenta-js/music/ ，采样 https://github.com/gleitz/midi-js-soundfonts 。
