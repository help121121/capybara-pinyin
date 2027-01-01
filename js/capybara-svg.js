/* 卡皮巴拉学拼音 - 无描边扁平萌系水豚 SVG 插画系统（按参考图重绘） */
(function () {
  'use strict';

  // 配色（严格对齐参考图）
  const FUR = '#C68F65';        // 主毛色
  const DARK = '#9A6642';       // 深色方圆吻部 / 小豆耳 / 小短爪（比毛色深是水豚特征）
  const INK = '#4A2B16';        // 眼睛 / 鼻孔 / 人字嘴 / 腿部轻弧线
  const BELLY = '#F8ECCC';      // 仰泳浅米肚皮
  const WATER = '#A7D3E6';      // 温泉水波与水滴

  // 6 款无描边扁平头饰（适配水豚较窄的梯形头顶）
  function hatSvg(hat, cx = 100, cy = 44, scale = 1) {
    let inner = '';
    switch (hat) {
      case 'leaf':
        inner = `
          <g transform="translate(${cx},${cy}) scale(${scale})">
            <path d="M-2,4 C-16,-4 -26,4 -20,10 C-12,11 -4,8 -2,4 Z" fill="#77C973"/>
            <path d="M0,4 C2,-16 20,-18 22,-4 C16,2 6,4 0,4 Z" fill="#54AE56"/>
            <path d="M0,4 Q10,-6 18,-8" fill="none" stroke="#3D8C42" stroke-width="1.8" stroke-linecap="round"/>
            <rect x="-1.5" y="1" width="3" height="6" rx="1.5" fill="#7C5638"/>
          </g>`;
        break;
      case 'bow':
        inner = `
          <g transform="translate(${cx},${cy + 2}) rotate(-6) scale(${scale})">
            <path d="M-3,0 C-19,-15 -26,9 -4,5 Z" fill="#F58CAE"/>
            <path d="M3,0 C19,-15 26,9 4,5 Z" fill="#F58CAE"/>
            <ellipse cx="-11" cy="-2" rx="3" ry="1.8" fill="#FBC9DA" opacity=".85"/>
            <ellipse cx="11" cy="-2" rx="3" ry="1.8" fill="#FBC9DA" opacity=".85"/>
            <circle cx="0" cy="1.5" r="5.5" fill="#EE6A94"/>
          </g>`;
        break;
      case 'duck':
        inner = `
          <g transform="translate(${cx},${cy - 4}) scale(${scale})">
            <ellipse cx="2" cy="8" rx="14" ry="8.5" fill="#FFE066"/>
            <circle cx="-6" cy="-1" r="7.5" fill="#FFE066"/>
            <path d="M-12,-1 L-19,1.5 L-13,4.5 Z" fill="#FF9844"/>
            <circle cx="-8.5" cy="-2.5" r="1.4" fill="${INK}"/>
            <path d="M2,7 Q10,4 12,10" fill="none" stroke="#F0BD2E" stroke-width="2" stroke-linecap="round"/>
          </g>`;
        break;
      case 'gradcap':
        inner = `
          <g transform="translate(${cx},${cy + 2}) scale(${scale})">
            <rect x="-14" y="0" width="28" height="8" rx="3" fill="#3B4960"/>
            <polygon points="0,-16 28,-5 0,6 -28,-5" fill="#4A5B76"/>
            <path d="M16,-1 Q24,2 25,14" fill="none" stroke="#FFCE45" stroke-width="2.6" stroke-linecap="round"/>
            <circle cx="25" cy="15.5" r="3" fill="#FFCE45"/>
          </g>`;
        break;
      case 'crown':
        inner = `
          <g transform="translate(${cx},${cy + 2}) scale(${scale})">
            <path d="M-19,8 L-22,-10 L-9,0 L0,-15 L9,0 L22,-10 L19,8 Z" fill="#FFD452"/>
            <rect x="-19" y="4" width="38" height="5" rx="2.5" fill="#F5B623"/>
            <circle cx="0" cy="-1" r="2.8" fill="#F05A66"/>
            <circle cx="-11" cy="2" r="2" fill="#5FC3BE"/>
            <circle cx="11" cy="2" r="2" fill="#5FC3BE"/>
          </g>`;
        break;
      case 'none':
        return '';
      case 'yuzu':
      default:
        // 参考图左上角同款：亮黄色半片柠檬/柚子切片
        inner = `
          <g transform="translate(${cx},${cy + 5}) scale(${scale})">
            <path d="M-21,-13 A21,21 0 0,0 21,-13 Z" fill="#FFE46B"/>
            <path d="M-18,-12.5 A18,18 0 0,0 18,-12.5 Z" fill="#FFF7CC"/>
            <path d="M-2.2,-11.5 L-15.2,-11.5 A15.5,15.5 0 0,0 -10.8,-1.8 Z" fill="#FAD148"/>
            <path d="M-1.2,-10.2 L-8.8,-0.5 A15.5,15.5 0 0,0 -1,2.6 Z" fill="#FAD148"/>
            <path d="M1.2,-10.2 L1,2.6 A15.5,15.5 0 0,0 8.8,-0.5 Z" fill="#FAD148"/>
            <path d="M2.2,-11.5 L10.8,-1.8 A15.5,15.5 0 0,0 15.2,-11.5 Z" fill="#FAD148"/>
            <rect x="-19" y="-13.5" width="38" height="2.4" rx="1.2" fill="#FFF7CC"/>
          </g>`;
        break;
    }
    return `<g class="capy-hat">${inner}</g>`;
  }

  // 通用正脸水豚头（梯形梨形轮廓 + 高位深色小豆耳 + 宽眼距小竖椭圆眼 + 深色方圆吻部 + 倒Y嘴）
  function frontHead(opts = {}) {
    const eyes = opts.eyes || 'open';
    const ox = opts.ox || 0;
    const oy = opts.oy || 0;
    const sc = opts.sc || 1;
    let eyeSvg = `
      <ellipse cx="70" cy="83" rx="4.2" ry="5.8" fill="${INK}"/>
      <ellipse cx="130" cy="83" rx="4.2" ry="5.8" fill="${INK}"/>`;
    if (eyes === 'slit') {
      eyeSvg = `
        <path d="M64 83 Q71 80 78 83" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>
        <path d="M122 83 Q129 80 136 83" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>`;
    } else if (eyes === 'sleep') {
      eyeSvg = `
        <path d="M64 81 Q71 87 78 81" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M122 81 Q129 87 136 81" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>`;
    }
    return `
      <g transform="translate(${ox},${oy}) scale(${sc})">
        <!-- 高位深色小豆耳（无内耳圈） -->
        <ellipse cx="66" cy="54" rx="8.5" ry="12" transform="rotate(-18 66 54)" fill="${DARK}"/>
        <ellipse cx="134" cy="54" rx="8.5" ry="12" transform="rotate(18 134 54)" fill="${DARK}"/>
        <!-- 梯形圆润头部：上窄下宽 -->
        <path d="M65 62 C68 42 132 42 135 62 C148 80 156 112 144 128 C132 142 68 142 56 128 C44 112 52 80 65 62 Z" fill="${FUR}"/>
        <!-- 深色方圆吻部 -->
        <path d="M84 89 C88 84 112 84 116 89 C122 97 122 119 115 127 C109 133 91 133 85 127 C78 119 78 97 84 89 Z" fill="${DARK}"/>
        <!-- 内斜小鼻孔 + 人中 + 倒V小嘴 -->
        <ellipse cx="92" cy="96" rx="2.6" ry="4.2" transform="rotate(24 92 96)" fill="${INK}"/>
        <ellipse cx="108" cy="96" rx="2.6" ry="4.2" transform="rotate(-24 108 96)" fill="${INK}"/>
        <path d="M100 99 L100 116 M93 122 L100 116 L107 122" fill="none" stroke="${INK}" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round"/>
        ${eyeSvg}
      </g>`;
  }

  // 通用坐姿梨形身体（参考图下排中间吃西瓜水豚同款无缝轮廓）
  function seatedBody() {
    return `
      <!-- 背后伸出的短深色小脚 -->
      <ellipse cx="66" cy="147" rx="14" ry="8.5" transform="rotate(-18 66 147)" fill="${DARK}"/>
      <ellipse cx="134" cy="147" rx="14" ry="8.5" transform="rotate(18 134 147)" fill="${DARK}"/>
      <!-- 高位小豆耳 -->
      <ellipse cx="72" cy="37" rx="7" ry="10" transform="rotate(-18 72 37)" fill="${DARK}"/>
      <ellipse cx="128" cy="37" rx="7" ry="10" transform="rotate(18 128 37)" fill="${DARK}"/>
      <!-- 无缝梨形头+身体 -->
      <path d="M72 44 C76 28 124 28 128 44 C136 58 140 76 144 92 C152 114 150 144 130 152 C116 157 84 157 70 152 C50 144 48 114 56 92 C60 76 64 58 72 44 Z" fill="${FUR}"/>
      <!-- 后腿轻柔弧线 -->
      <path d="M62 124 Q74 128 74 144" fill="none" stroke="${DARK}" stroke-width="2.6" stroke-linecap="round" opacity=".55"/>
      <path d="M138 124 Q126 128 126 144" fill="none" stroke="${DARK}" stroke-width="2.6" stroke-linecap="round" opacity=".55"/>
      <!-- 深色方圆吻部 -->
      <path d="M87 63 C91 59 109 59 113 63 C118 70 118 87 112 93 C107 97 93 97 88 93 C82 87 82 70 87 63 Z" fill="${DARK}"/>
      <ellipse cx="94" cy="69" rx="2.1" ry="3.4" transform="rotate(24 94 69)" fill="${INK}"/>
      <ellipse cx="106" cy="69" rx="2.1" ry="3.4" transform="rotate(-24 106 69)" fill="${INK}"/>
      <path d="M100 72 L100 84 M94.5 89 L100 84 L105.5 89" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- 宽眼距小竖椭圆眼 -->
      <ellipse cx="75" cy="58" rx="3.4" ry="4.8" fill="${INK}"/>
      <ellipse cx="125" cy="58" rx="3.4" ry="4.8" fill="${INK}"/>`;
  }

  // 抱物小短爪（坐姿两侧向内拢）
  function frontPaws(y = 114, gap = 21) {
    return `
      <ellipse cx="${100 - gap}" cy="${y}" rx="12" ry="6.2" transform="rotate(14 ${100 - gap} ${y})" fill="${FUR}"/>
      <ellipse cx="${100 - gap - 6}" cy="${y - 2}" rx="6" ry="5.5" fill="${FUR}"/>
      <path d="M${100 - gap - 9} ${y - 6} Q${100 - gap + 6} ${y - 7} ${100 - gap + 11} ${y + 1}" fill="none" stroke="${DARK}" stroke-width="2.2" stroke-linecap="round" opacity=".6"/>
      <ellipse cx="${100 + gap}" cy="${y}" rx="12" ry="6.2" transform="rotate(-14 ${100 + gap} ${y})" fill="${FUR}"/>
      <ellipse cx="${100 + gap + 6}" cy="${y - 2}" rx="6" ry="5.5" fill="${FUR}"/>
      <path d="M${100 + gap + 9} ${y - 6} Q${100 + gap - 6} ${y - 7} ${100 + gap - 11} ${y + 1}" fill="none" stroke="${DARK}" stroke-width="2.2" stroke-linecap="round" opacity=".6"/>`;
  }

  // 1) chill — 参考图左上：泡在断续天蓝色温泉水波里 + 柠檬/柚子切片
  function poseChill(hat) {
    return `
      <g class="capy-water">
        <path d="M22 118 C14 128 24 140 48 148" fill="none" stroke="${WATER}" stroke-width="4" stroke-linecap="round"/>
        <path d="M178 118 C186 128 176 140 152 148" fill="none" stroke="${WATER}" stroke-width="4" stroke-linecap="round"/>
        <path d="M38 112 C28 118 28 126 42 134" fill="none" stroke="${WATER}" stroke-width="3.2" stroke-linecap="round" opacity=".75"/>
        <path d="M162 112 C172 118 172 126 158 134" fill="none" stroke="${WATER}" stroke-width="3.2" stroke-linecap="round" opacity=".75"/>
      </g>
      ${frontHead({ ox: 0, oy: 2, sc: 1 })}
      ${hatSvg(hat, 100, 44, 1.04)}
      <g class="capy-water">
        <path d="M58 143 Q100 156 142 143" fill="none" stroke="${WATER}" stroke-width="4.2" stroke-linecap="round"/>
        <path d="M74 155 Q100 163 126 155" fill="none" stroke="${WATER}" stroke-width="3.2" stroke-linecap="round" opacity=".75"/>
      </g>`;
  }

  // 2) happy / crown — 参考图下排中：坐姿胖梨形水豚捧着红西瓜
  function poseHappy(hat) {
    return `
      <g class="capy-sparkle">
        <path d="M28 54 L31 60 L37 63 L31 66 L28 72 L25 66 L19 63 L25 60 Z" fill="#FFE46B"/>
        <path d="M170 46 L172 51 L177 53 L172 55 L170 60 L168 55 L163 53 L168 51 Z" fill="#F5A6C1"/>
      </g>
      ${seatedBody()}
      <!-- 红西瓜切片 -->
      <g transform="translate(100,98)">
        <path d="M-28,0 A28,25 0 0,0 28,0 Z" fill="#5EA86A"/>
        <path d="M-24,0 A24,21.5 0 0,0 24,0 Z" fill="#FFFFFF"/>
        <path d="M-20.5,0 A20.5,18 0 0,0 20.5,0 Z" fill="#F05A66"/>
        <circle cx="-8.5" cy="5.5" r="1.4" fill="${INK}"/>
        <circle cx="0" cy="8.5" r="1.4" fill="${INK}"/>
        <circle cx="8.5" cy="5.5" r="1.4" fill="${INK}"/>
        <circle cx="-4.5" cy="11.5" r="1.2" fill="${INK}"/>
        <circle cx="4.5" cy="11.5" r="1.2" fill="${INK}"/>
      </g>
      ${frontPaws(112, 27)}
      ${hatSvg(hat, 100, 31, 0.88)}`;
  }

  // 3) wow — 参考图右上：躺粉色游泳圈仰泳，露出浅米肚皮 + 蓝色水花
  function poseWow(hat) {
    return `
      <!-- 两侧水花 -->
      <g class="capy-sparkle" fill="${WATER}">
        <ellipse cx="22" cy="70" rx="6" ry="3.2" transform="rotate(-38 22 70)"/>
        <ellipse cx="18" cy="86" rx="5.5" ry="2.8" transform="rotate(-10 18 86)"/>
        <ellipse cx="172" cy="60" rx="6" ry="3.2" transform="rotate(-55 172 60)"/>
        <ellipse cx="182" cy="76" rx="6.5" ry="3.2" transform="rotate(-18 182 76)"/>
      </g>
      <!-- 粉色游泳圈（后半圈） -->
      <ellipse cx="102" cy="108" rx="70" ry="34" fill="#F5A6C1"/>
      <ellipse cx="102" cy="104" rx="42" ry="18" fill="#E38BA9"/>
      <!-- 仰躺水豚身体与头部 -->
      <g transform="translate(100,90) rotate(-14)">
        <!-- 后短腿 -->
        <ellipse cx="52" cy="4" rx="12" ry="7" transform="rotate(20 52 4)" fill="${DARK}"/>
        <ellipse cx="48" cy="18" rx="12" ry="7" transform="rotate(30 48 18)" fill="${DARK}"/>
        <!-- 身体 -->
        <ellipse cx="18" cy="10" rx="38" ry="24" fill="${FUR}"/>
        <!-- 浅米圆肚皮 -->
        <ellipse cx="22" cy="4" rx="22" ry="14.5" fill="${BELLY}"/>
        <!-- 前短手搭在圈上 -->
        <ellipse cx="-18" cy="22" rx="11" ry="6" transform="rotate(64 -18 22)" fill="${DARK}"/>
        <!-- 上方耳朵 -->
        <ellipse cx="-44" cy="-22" rx="6.5" ry="9" transform="rotate(-24 -44 -22)" fill="${DARK}"/>
        <ellipse cx="-20" cy="-28" rx="6.5" ry="8.5" transform="rotate(8 -20 -28)" fill="${DARK}"/>
        <!-- 仰起的水豚头 -->
        <path d="M-56 -10 C-56 -28 -12 -32 -6 -10 C2 4 -4 26 -24 28 C-46 30 -56 12 -56 -10 Z" fill="${FUR}"/>
        <!-- 深色方圆吻部 -->
        <path d="M-16 -18 C-10 -18 -4 -10 -4 0 C-4 10 -10 16 -16 16 C-24 16 -26 8 -26 -2 C-26 -12 -22 -18 -16 -18 Z" fill="${DARK}"/>
        <ellipse cx="-12" cy="-7" rx="2" ry="3.2" transform="rotate(-10 -12 -7)" fill="${INK}"/>
        <path d="M-14 -1 L-4 2" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
        <!-- 惬意眯眼 -->
        <path d="M-40 -2 Q-34 -5 -28 -2" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      </g>
      <!-- 粉色游泳圈（前景弧面 + 高光） -->
      <path d="M32 108 A70,34 0 0,0 172 108 C172 128 140 144 102 144 C64 144 32 128 32 108 Z" fill="#F5A6C1"/>
      <path d="M46 116 Q72 132 108 130" fill="none" stroke="#FBC9DA" stroke-width="6" stroke-linecap="round" opacity=".85"/>
      <circle cx="134" cy="126" r="3.5" fill="#FBC9DA" opacity=".85"/>
      ${hat && hat !== 'yuzu' && hat !== 'none' ? hatSvg(hat, 62, 42, 0.72) : ''}`;
  }

  // 4) sleepy — 参考图右下：趴睡年糕条水豚 + 柔和 zZz
  function poseSleepy(hat) {
    return `
      <g fill="#8DA5C4" font-family="sans-serif" font-weight="800" class="capy-zzz">
        <text x="142" y="64" font-size="15">z</text>
        <text x="155" y="49" font-size="19">Z</text>
        <text x="169" y="36" font-size="22">z</text>
      </g>
      <!-- 软阴影 -->
      <ellipse cx="102" cy="142" rx="72" ry="10" fill="#E3D4BD" opacity=".6"/>
      <!-- 趴卧长身体 -->
      <path d="M68 88 C94 74 146 72 162 94 C174 110 170 136 146 140 L60 140 C42 140 28 128 28 112 C28 96 48 92 68 88 Z" fill="${FUR}"/>
      <!-- 小豆耳 -->
      <ellipse cx="52" cy="83" rx="6.5" ry="9" transform="rotate(-16 52 83)" fill="${DARK}"/>
      <ellipse cx="76" cy="80" rx="6.5" ry="8.5" transform="rotate(14 76 80)" fill="${DARK}"/>
      <!-- 左侧深色方圆吻部 -->
      <path d="M29 102 C35 98 46 100 50 108 C54 116 50 130 42 132 C34 134 26 126 26 116 C26 109 27 104 29 102 Z" fill="${DARK}"/>
      <ellipse cx="34" cy="111" rx="2" ry="3.2" transform="rotate(16 34 111)" fill="${INK}"/>
      <ellipse cx="42" cy="112" rx="1.9" ry="3" transform="rotate(-12 42 112)" fill="${INK}"/>
      <path d="M37 115 L37 125 M33 128 L37 125 L41 128" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- 闭眼 u 弧 -->
      <path d="M66 104 Q72 111 78 104" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      <!-- 垫在下巴下的短前爪与后爪 -->
      <ellipse cx="56" cy="137" rx="14" ry="6.5" fill="${DARK}"/>
      <ellipse cx="132" cy="137" rx="16" ry="6.5" fill="${DARK}"/>
      <path d="M98 118 Q112 126 108 139" fill="none" stroke="${DARK}" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>
      ${hat && hat !== 'none' ? hatSvg(hat, 66, 77, 0.72) : ''}`;
  }

  // 5) think — 参考图上排中：3/4 侧坐吃冰激凌 + 柔和问号气泡
  function poseThink(hat) {
    return `
      <!-- 思考小气泡 -->
      <g transform="translate(154,36)">
        <circle cx="0" cy="0" r="14" fill="#FFFDF8"/>
        <circle cx="-13" cy="15" r="4.5" fill="#FFFDF8"/>
        <text x="0" y="6" text-anchor="middle" font-size="18" font-weight="900" fill="#FF9F1C" font-family="sans-serif">?</text>
      </g>
      <!-- 后短脚 -->
      <ellipse cx="82" cy="147" rx="13" ry="7.5" fill="${DARK}"/>
      <!-- 3/4 坐姿主体 -->
      <ellipse cx="110" cy="40" rx="6.5" ry="9" transform="rotate(14 110 40)" fill="${DARK}"/>
      <ellipse cx="86" cy="38" rx="6.5" ry="9.5" transform="rotate(-14 86 38)" fill="${DARK}"/>
      <path d="M74 52 C80 34 118 32 128 50 C138 68 144 92 146 114 C148 138 134 152 110 152 C86 152 72 138 72 114 C70 92 68 68 74 52 Z" fill="${FUR}"/>
      <!-- 偏左深色吻部 -->
      <path d="M72 60 C78 56 90 58 94 66 C98 76 94 90 86 92 C76 94 68 84 68 74 C68 67 69 62 72 60 Z" fill="${DARK}"/>
      <ellipse cx="76" cy="69" rx="2" ry="3.2" transform="rotate(16 76 69)" fill="${INK}"/>
      <ellipse cx="86" cy="70" rx="1.9" ry="3" transform="rotate(-14 86 70)" fill="${INK}"/>
      <path d="M80 73 L80 84 M75 88 L80 84 L85 88" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- 眯眯眼 -->
      <path d="M101 58 Q107 55 113 58" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      <!-- 腿部轻弧 -->
      <path d="M122 120 Q108 124 108 146" fill="none" stroke="${DARK}" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>
      <!-- 冰激凌蛋筒（粉+蓝双球+小樱桃） -->
      <g transform="translate(64,96) rotate(-14)">
        <polygon points="-9,18 9,18 0,42" fill="#F4C77B"/>
        <circle cx="0" cy="12" r="10.5" fill="#F5A6C1"/>
        <circle cx="-6" cy="8" r="5" fill="#F5A6C1"/>
        <circle cx="6" cy="8" r="5" fill="#F5A6C1"/>
        <circle cx="0" cy="-2" r="9.5" fill="#9EDAE8"/>
        <circle cx="-5" cy="-4" r="4" fill="#BFE9F3"/>
        <circle cx="0" cy="-12" r="3.5" fill="#F05A66"/>
        <path d="M0,-15 Q4,-21 8,-19" fill="none" stroke="#5EA86A" stroke-width="1.8" stroke-linecap="round"/>
      </g>
      <!-- 前短爪握住冰激凌 -->
      <ellipse cx="88" cy="114" rx="14" ry="5.8" transform="rotate(-6 88 114)" fill="${FUR}"/>
      <path d="M78 110 Q90 107 102 113" fill="none" stroke="${DARK}" stroke-width="2.2" stroke-linecap="round" opacity=".6"/>
      ${hat && hat !== 'none' ? hatSvg(hat, 96, 33, 0.78) : ''}`;
  }

  // 6) grad — 看音识字：坐姿水豚戴圆细框眼镜捧拼音小书
  function poseGrad(hat) {
    return `
      ${seatedBody()}
      <!-- 细框圆眼镜 -->
      <circle cx="75" cy="58" r="9" fill="rgba(255,255,255,.28)" stroke="#6B4C35" stroke-width="2.2"/>
      <circle cx="125" cy="58" r="9" fill="rgba(255,255,255,.28)" stroke="#6B4C35" stroke-width="2.2"/>
      <line x1="84" y1="58" x2="116" y2="58" stroke="#6B4C35" stroke-width="2"/>
      <!-- 捧着拼音本 -->
      <g transform="translate(100,114)">
        <path d="M-30,-13 L0,-7 L0,17 L-28,12 Z" fill="#49B8AF"/>
        <path d="M30,-13 L0,-7 L0,17 L28,12 Z" fill="#62CCC3"/>
        <text x="-14" y="3" text-anchor="middle" font-size="9.5" font-weight="800" fill="#FFFDF8" font-family="sans-serif">pīn</text>
        <text x="14" y="3" text-anchor="middle" font-size="9.5" font-weight="800" fill="#FFFDF8" font-family="sans-serif">yīn</text>
      </g>
      ${frontPaws(122, 31)}
      ${hatSvg(hat, 100, 31, 0.86)}`;
  }

  // 7) detective — 声母侦探：无描边猎鹿帽 + 放大镜
  function poseDetective() {
    return `
      ${seatedBody()}
      <!-- 无描边扁平猎鹿帽 -->
      <g transform="translate(100,32)">
        <ellipse cx="0" cy="6" rx="34" ry="8.5" fill="#7D583B"/>
        <path d="M-24,6 C-24,-14 24,-14 24,6 Z" fill="#A47856"/>
        <circle cx="0" cy="-9" r="3.5" fill="#7D583B"/>
      </g>
      <!-- 放大镜 -->
      <g transform="translate(138,112) rotate(26)">
        <rect x="-3.5" y="10" width="7" height="22" rx="3.5" fill="#7D583B"/>
        <circle cx="0" cy="0" r="15" fill="#8C6445"/>
        <circle cx="0" cy="0" r="11" fill="#CBEAF4"/>
        <path d="M-5,-5 Q-1,-8 4,-5" fill="none" stroke="#FFFDF8" stroke-width="2.4" stroke-linecap="round"/>
      </g>
      ${frontPaws(116, 21)}`;
  }

  // 8) music — 听音辨音：正脸享受眯眼 + 粉青耳机 + 音符
  function poseMusic(hat) {
    return `
      <g class="capy-sparkle" fill="#F06F93" font-size="19" font-weight="900">
        <text x="20" y="54">♪</text>
        <text x="166" y="48">♫</text>
        <text x="172" y="108" fill="#49B8AF" font-size="16">♪</text>
      </g>
      ${frontHead({ ox: 0, oy: 4, sc: 1, eyes: 'slit' })}
      <!-- 无描边马卡龙耳机 -->
      <path d="M46 82 C46 32 154 32 154 82" fill="none" stroke="#F5A6C1" stroke-width="7.5" stroke-linecap="round"/>
      <rect x="34" y="70" width="16" height="30" rx="8" fill="#5FC3BE"/>
      <rect x="150" y="70" width="16" height="30" rx="8" fill="#5FC3BE"/>
      <rect x="39" y="77" width="4" height="16" rx="2" fill="#B6ECE8"/>
      <rect x="157" y="77" width="4" height="16" rx="2" fill="#B6ECE8"/>
      ${hat && hat !== 'yuzu' && hat !== 'none' ? hatSvg(hat, 100, 38, 0.85) : ''}`;
  }

  // 9) chef — 拼读锅：坐姿水豚戴扁平白色厨师帽 + 暖橙小汤锅
  function poseChef() {
    return `
      ${seatedBody()}
      <!-- 扁平软萌厨师帽（暖米色+浅棕底边，白底上也清晰可爱） -->
      <g transform="translate(100,26)">
        <circle cx="-15" cy="-2" r="10.5" fill="#EFE4D2"/>
        <circle cx="0" cy="-8" r="12.5" fill="#F5ECE0"/>
        <circle cx="15" cy="-2" r="10.5" fill="#EFE4D2"/>
        <rect x="-22" y="2" width="44" height="12" rx="4" fill="#EFE4D2"/>
        <rect x="-22" y="9" width="44" height="4.5" rx="2" fill="#D5C0A3"/>
      </g>
      <!-- 小汤锅与木勺 -->
      <g transform="translate(100,122)">
        <line x1="12" y1="-6" x2="32" y2="-24" stroke="#9A6642" stroke-width="5" stroke-linecap="round"/>
        <rect x="-28" y="-4" width="56" height="22" rx="9" fill="#E68362"/>
        <ellipse cx="0" cy="-4" rx="28" ry="6.5" fill="#FFE69A"/>
        <rect x="-34" y="1" width="8" height="6" rx="3" fill="#D46D4E"/>
        <rect x="26" y="1" width="8" height="6" rx="3" fill="#D46D4E"/>
      </g>
      ${frontPaws(116, 26)}`;
  }

  function render(mood = 'chill', opts = {}) {
    const hat = opts.hat !== undefined ? opts.hat : (['detective', 'chef'].includes(mood) ? 'none' : 'yuzu');
    const size = opts.size || 150;
    const cls = opts.cls || '';
    let content = '';
    switch (mood) {
      case 'happy':
      case 'crown':
        content = poseHappy(mood === 'crown' ? 'crown' : hat);
        break;
      case 'wow':
        content = poseWow(hat);
        break;
      case 'sleepy':
        content = poseSleepy(hat);
        break;
      case 'think':
        content = poseThink(hat);
        break;
      case 'grad':
        content = poseGrad(hat);
        break;
      case 'detective':
        content = poseDetective();
        break;
      case 'music':
        content = poseMusic(hat);
        break;
      case 'chef':
        content = poseChef();
        break;
      case 'chill':
      default:
        content = poseChill(hat);
        break;
    }

    return `<svg class="capy-svg mood-${mood} ${cls}" viewBox="0 0 200 170" width="${size}" height="${Math.round(size * 0.85)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="卡皮巴拉">
      ${content}
    </svg>`;
  }

  // 迷你水豚头像（进度条游泳小图标，无描边梯形头 + 深色吻部 + 柠檬片）
  function miniHead(size = 28) {
    return `<svg viewBox="0 0 40 38" width="${size}" height="${Math.round(size * 0.95)}" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="11" cy="11.5" rx="2.6" ry="3.8" transform="rotate(-18 11 11.5)" fill="${DARK}"/>
      <ellipse cx="29" cy="11.5" rx="2.6" ry="3.8" transform="rotate(18 29 11.5)" fill="${DARK}"/>
      <path d="M10.5 14 C11.5 8.5 28.5 8.5 29.5 14 C33 19.5 35 28 31.5 32.5 C28 36 12 36 8.5 32.5 C5 28 7 19.5 10.5 14 Z" fill="${FUR}"/>
      <path d="M16 21 C17 19.5 23 19.5 24 21 C26 23.5 26 29.5 24 31.5 C22 33 18 33 16 31.5 C14 29.5 14 23.5 16 21 Z" fill="${DARK}"/>
      <ellipse cx="17.8" cy="23.3" rx="0.9" ry="1.4" transform="rotate(20 17.8 23.3)" fill="${INK}"/>
      <ellipse cx="22.2" cy="23.3" rx="0.9" ry="1.4" transform="rotate(-20 22.2 23.3)" fill="${INK}"/>
      <path d="M20 24.4 L20 28.8 M18 30.5 L20 28.8 L22 30.5" fill="none" stroke="${INK}" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>
      <ellipse cx="12.2" cy="19.6" rx="1.4" ry="2" fill="${INK}"/>
      <ellipse cx="27.8" cy="19.6" rx="1.4" ry="2" fill="${INK}"/>
      <path d="M14.5 5.5 A5.5,5.5 0 0,0 25.5 5.5 Z" fill="#FFE46B"/>
      <path d="M15.6 5.6 A4.4,4.4 0 0,0 24.4 5.6 Z" fill="#FFF7CC"/>
    </svg>`;
  }

  // 无描边扁平小橘子（生命值）
  function yuzu(filled = true, size = 24) {
    if (!filled) {
      return `<svg viewBox="0 0 28 28" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" opacity=".35">
        <circle cx="14" cy="16" r="9.5" fill="#CFC4B4"/>
        <path d="M14 7 Q18 3 21 6.5 Q17 8 14 7 Z" fill="#B8AC9B"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 28 28" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
      <circle cx="14" cy="16" r="9.5" fill="#FFA928"/>
      <ellipse cx="10.2" cy="12.4" rx="2.6" ry="1.3" transform="rotate(-26 10.2 12.4)" fill="#FFE6A3"/>
      <rect x="13" y="4.5" width="2.2" height="4" rx="1.1" fill="#7C5638"/>
      <path d="M14.8 6 Q20.5 2.5 22 7.5 Q18 9 14.8 6 Z" fill="#63BD60"/>
    </svg>`;
  }

  // 声调滑梯：迷你无描边水豚坐滑梯演示四声调值
  function toneSlide(tone) {
    const cfg = {
      1: { path: 'M14 24 L106 24', cx: 60, cy: 13, color: '#37B9AF', extra: '' },
      2: { path: 'M14 54 L106 18', cx: 66, cy: 23, color: '#53B872', extra: '' },
      3: { path: 'M14 36 Q46 68 64 56 Q84 44 106 18', cx: 60, cy: 46, color: '#FF9F1C', extra: '' },
      4: { path: 'M14 18 L102 54', cx: 58, cy: 26, color: '#FF6B8B', extra: `<ellipse cx="104" cy="57" rx="12" ry="5" fill="${WATER}" opacity=".9"/>` }
    }[tone];
    return `<svg viewBox="0 0 120 74" class="tone-slide-svg" xmlns="http://www.w3.org/2000/svg">
      <line x1="10" y1="20" x2="110" y2="20" stroke="#E8DFCE" stroke-width="1.5" stroke-dasharray="4 4"/>
      <line x1="10" y1="40" x2="110" y2="40" stroke="#E8DFCE" stroke-width="1.5" stroke-dasharray="4 4"/>
      <line x1="10" y1="60" x2="110" y2="60" stroke="#E8DFCE" stroke-width="1.5" stroke-dasharray="4 4"/>
      ${cfg.extra}
      <path d="${cfg.path}" fill="none" stroke="${cfg.color}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" class="ts-path"/>
      <g transform="translate(${cfg.cx - 12},${cfg.cy - 12})">
        <ellipse cx="6.5" cy="5.5" rx="2" ry="2.8" transform="rotate(-18 6.5 5.5)" fill="${DARK}"/>
        <ellipse cx="17.5" cy="5.5" rx="2" ry="2.8" transform="rotate(18 17.5 5.5)" fill="${DARK}"/>
        <path d="M6.2 7.5 C7 4 17 4 17.8 7.5 C20 11 21 16 19 18.5 C17 20.5 7 20.5 5 18.5 C3 16 4 11 6.2 7.5 Z" fill="${FUR}"/>
        <path d="M9.6 11.5 C10.4 10.6 13.6 10.6 14.4 11.5 C15.6 13 15.6 16.5 14.4 17.6 C13 18.4 11 18.4 9.6 17.6 C8.4 16.5 8.4 13 9.6 11.5 Z" fill="${DARK}"/>
        <circle cx="8" cy="11" r="1.1" fill="${INK}"/>
        <circle cx="16" cy="11" r="1.1" fill="${INK}"/>
        <path d="M12 13 L12 16 M10.6 17 L12 16 L13.4 17" fill="none" stroke="${INK}" stroke-width="0.9" stroke-linecap="round"/>
      </g>
    </svg>`;
  }

  window.CapySVG = { render, miniHead, yuzu, toneSlide };
})();
