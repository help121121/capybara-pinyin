/* 卡皮巴拉学拼音 - 温泉学习屋 63 张专属主题水豚插画（无描边扁平萌系画风） */
(function () {
  'use strict';

  const FUR = '#C68F65';
  const DARK = '#9A6642';
  const INK = '#4A2B16';
  const BELLY = '#F8ECCC';
  const WATER = '#A7D3E6';
  const YUZU = '#FFE46B';
  const PINK = '#F5A6C1';
  const GREEN = '#5EA86A';
  const RED = '#F05A66';
  const TEAL = '#5FC3BE';
  const CREAM = '#FFF7E8';
  const BROWN = '#7D583B';

  // ---------------- 基础水豚身体与口型构件 ----------------
  function yuzuSlice(cx, cy, sc = 0.85) {
    return `<g transform="translate(${cx},${cy}) scale(${sc})">
      <path d="M-21,-13 A21,21 0 0,0 21,-13 Z" fill="${YUZU}"/>
      <path d="M-18,-12.5 A18,18 0 0,0 18,-12.5 Z" fill="#FFF7CC"/>
      <path d="M-2,-11 L-15,-11 A15,15 0 0,0 -10.5,-1.8 Z" fill="#FAD148"/>
      <path d="M-1,-10 L-8.5,-0.5 A15,15 0 0,0 -1,2.4 Z" fill="#FAD148"/>
      <path d="M1,-10 L1,2.4 A15,15 0 0,0 8.5,-0.5 Z" fill="#FAD148"/>
      <path d="M2,-11 L10.5,-1.8 A15,15 0 0,0 15,-11 Z" fill="#FAD148"/>
      <rect x="-19" y="-13.5" width="38" height="2.4" rx="1.2" fill="#FFF7CC"/>
    </g>`;
  }

  function mouthSvg(type, cx = 100, cy = 84, sc = 1) {
    switch (type) {
      case 'openWide': // a / k：张大嘴巴
        return `<g transform="translate(${cx},${cy}) scale(${sc})">
          <ellipse cx="0" cy="-6" rx="11" ry="12" fill="#5B221C"/>
          <path d="M-8,-1 Q0,8 8,-1 Q6,5 0,6 Q-6,5 -8,-1 Z" fill="#F28594"/>
          <path d="M-7,-15 Q0,-17 7,-15" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
        </g>`;
      case 'roundO': // o：拢圆嘴巴
        return `<g transform="translate(${cx},${cy}) scale(${sc})">
          <ellipse cx="0" cy="-7" rx="7.5" ry="9" fill="#5B221C"/>
          <ellipse cx="0" cy="-3" rx="4.5" ry="3.5" fill="#F28594"/>
        </g>`;
      case 'flatE': // e：扁扁嘴巴
        return `<g transform="translate(${cx},${cy}) scale(${sc})">
          <rect x="-10" y="-10" width="20" height="7" rx="3.5" fill="#5B221C"/>
          <rect x="-7" y="-9" width="14" height="2.4" rx="1.2" fill="#FFFFFF" opacity=".85"/>
        </g>`;
      case 'teethI': // i：牙齿对齐
        return `<g transform="translate(${cx},${cy}) scale(${sc})">
          <rect x="-11" y="-11" width="22" height="9" rx="4.5" fill="#FFFFFF"/>
          <line x1="-10" y1="-6.5" x2="10" y2="-6.5" stroke="#D5C8BA" stroke-width="1.4"/>
          <line x1="-4" y1="-10" x2="-4" y2="-3" stroke="#E5DBD0" stroke-width="1.1"/>
          <line x1="4" y1="-10" x2="4" y2="-3" stroke="#E5DBD0" stroke-width="1.1"/>
        </g>`;
      case 'poutU': // u：嘟起嘴巴
        return `<g transform="translate(${cx},${cy}) scale(${sc})">
          <ellipse cx="0" cy="-7" rx="5.5" ry="6.2" fill="#5B221C"/>
          <path d="M-7,-7 Q0,-1 7,-7" fill="none" stroke="${DARK}" stroke-width="2" stroke-linecap="round"/>
        </g>`;
      case 'blowV': // ü：吹泡泡口型
        return `<g transform="translate(${cx},${cy}) scale(${sc})">
          <circle cx="0" cy="-7" r="4.8" fill="#5B221C"/>
          <circle cx="0" cy="-5.8" r="2.2" fill="#F28594"/>
        </g>`;
      case 'curl': // zh/ch/sh/r/er：卷舌小提示
        return `<g transform="translate(${cx},${cy}) scale(${sc})">
          <path d="M0,-20 L0,-10 M-5.5,-5 L0,-10 L5.5,-5" fill="none" stroke="${INK}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M-3,-5 Q3,3 6,-4 Q3,-1 -3,-5 Z" fill="#F28594"/>
        </g>`;
      default:
        return `<path transform="translate(${cx},${cy}) scale(${sc})" d="M0,-20 L0,-7 M-5.5,-2 L0,-7 L5.5,-2" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
    }
  }

  function paws(y = 114, gap = 22) {
    return `
      <ellipse cx="${100 - gap}" cy="${y}" rx="11.5" ry="5.8" transform="rotate(14 ${100 - gap} ${y})" fill="${FUR}"/>
      <ellipse cx="${100 - gap - 5}" cy="${y - 2}" rx="5.5" ry="5" fill="${FUR}"/>
      <path d="M${100 - gap - 8} ${y - 5} Q${100 - gap + 5} ${y - 6} ${100 - gap + 10} ${y + 1}" fill="none" stroke="${DARK}" stroke-width="2" stroke-linecap="round" opacity=".55"/>
      <ellipse cx="${100 + gap}" cy="${y}" rx="11.5" ry="5.8" transform="rotate(-14 ${100 + gap} ${y})" fill="${FUR}"/>
      <ellipse cx="${100 + gap + 5}" cy="${y - 2}" rx="5.5" ry="5" fill="${FUR}"/>
      <path d="M${100 + gap + 8} ${y - 5} Q${100 + gap - 5} ${y - 6} ${100 + gap - 10} ${y + 1}" fill="none" stroke="${DARK}" stroke-width="2" stroke-linecap="round" opacity=".55"/>`;
  }

  // 坐姿水豚主体（无描边胖梨形）
  function seated(opts = {}) {
    const eyes = opts.eyes || 'open';
    const mouth = opts.mouth || 'std';
    const ox = opts.ox || 0;
    const oy = opts.oy || 0;
    const sc = opts.sc || 1;
    const eyeSvg = eyes === 'slit'
      ? `<path d="M69 57 Q75 54 81 57" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
         <path d="M119 57 Q125 54 131 57" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`
      : eyes === 'happy'
      ? `<path d="M69 59 Q75 52 81 59" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
         <path d="M119 59 Q125 52 131 59" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`
      : eyes === 'sun'
      ? `<rect x="64" y="51" width="22" height="13" rx="6" fill="#3B2E26"/>
         <rect x="114" y="51" width="22" height="13" rx="6" fill="#3B2E26"/>
         <line x1="86" y1="56" x2="114" y2="56" stroke="#3B2E26" stroke-width="3"/>
         <path d="M69 55 L74 55" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".55"/>
         <path d="M119 55 L124 55" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".55"/>`
      : `<ellipse cx="75" cy="57" rx="3.4" ry="4.8" fill="${INK}"/>
         <ellipse cx="125" cy="57" rx="3.4" ry="4.8" fill="${INK}"/>`;

    return `<g transform="translate(${ox},${oy}) scale(${sc})">
      <ellipse cx="66" cy="141" rx="13.5" ry="8" transform="rotate(-18 66 141)" fill="${DARK}"/>
      <ellipse cx="134" cy="141" rx="13.5" ry="8" transform="rotate(18 134 141)" fill="${DARK}"/>
      <ellipse cx="72" cy="34" rx="7" ry="10" transform="rotate(-18 72 34)" fill="${DARK}"/>
      <ellipse cx="128" cy="34" rx="7" ry="10" transform="rotate(18 128 34)" fill="${DARK}"/>
      <path d="M72 42 C76 26 124 26 128 42 C136 56 140 73 144 89 C152 110 150 139 130 146 C116 151 84 151 70 146 C50 139 48 110 56 89 C60 73 64 56 72 42 Z" fill="${FUR}"/>
      <path d="M62 119 Q74 123 74 139" fill="none" stroke="${DARK}" stroke-width="2.4" stroke-linecap="round" opacity=".5"/>
      <path d="M138 119 Q126 123 126 139" fill="none" stroke="${DARK}" stroke-width="2.4" stroke-linecap="round" opacity=".5"/>
      <path d="M87 61 C91 57 109 57 113 61 C118 68 118 85 112 91 C107 95 93 95 88 91 C82 85 82 68 87 61 Z" fill="${DARK}"/>
      <ellipse cx="94" cy="67" rx="2" ry="3.2" transform="rotate(24 94 67)" fill="${INK}"/>
      <ellipse cx="106" cy="67" rx="2" ry="3.2" transform="rotate(-24 106 67)" fill="${INK}"/>
      ${mouthSvg(mouth, 100, 90, 0.96)}
      ${eyeSvg}
      ${opts.nasalFront ? `<circle cx="100" cy="64" r="3" fill="#FFE46B" opacity=".95"/><path d="M90 54 L92 58 M110 54 L108 58" stroke="#FFE46B" stroke-width="2.2" stroke-linecap="round"/>` : ''}
      ${opts.nasalBack ? `<path d="M50 48 Q42 58 50 68 M150 48 Q158 58 150 68" fill="none" stroke="#5FC3BE" stroke-width="3" stroke-linecap="round" opacity=".8"/><path d="M41 44 Q30 58 41 72 M159 44 Q170 58 159 72" fill="none" stroke="#5FC3BE" stroke-width="2.4" stroke-linecap="round" opacity=".5"/>` : ''}
    </g>`;
  }

  // 温泉水波大头水豚
  function waterHead(opts = {}) {
    const eyes = opts.eyes || 'open';
    const mouth = opts.mouth || 'std';
    const oy = opts.oy || 0;
    const eyeSvg = eyes === 'slit'
      ? `<path d="M64 78 Q71 75 78 78" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
         <path d="M122 78 Q129 75 136 78" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>`
      : eyes === 'happy'
      ? `<path d="M64 80 Q71 73 78 80" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
         <path d="M122 80 Q129 73 136 80" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>`
      : `<ellipse cx="70" cy="78" rx="4" ry="5.5" fill="${INK}"/>
         <ellipse cx="130" cy="78" rx="4" ry="5.5" fill="${INK}"/>`;
    return `<g transform="translate(0,${oy})">
      <path d="M22 110 C14 121 26 133 48 140" fill="none" stroke="${WATER}" stroke-width="4" stroke-linecap="round"/>
      <path d="M178 110 C186 121 174 133 152 140" fill="none" stroke="${WATER}" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="66" cy="49" rx="8.2" ry="11.5" transform="rotate(-18 66 49)" fill="${DARK}"/>
      <ellipse cx="134" cy="49" rx="8.2" ry="11.5" transform="rotate(18 134 49)" fill="${DARK}"/>
      <path d="M65 57 C68 38 132 38 135 57 C148 75 156 106 144 122 C132 135 68 135 56 122 C44 106 52 75 65 57 Z" fill="${FUR}"/>
      <path d="M84 84 C88 79 112 79 116 84 C122 92 122 114 115 121 C109 127 91 127 85 121 C78 114 78 92 84 84 Z" fill="${DARK}"/>
      <ellipse cx="92" cy="91" rx="2.4" ry="3.8" transform="rotate(24 92 91)" fill="${INK}"/>
      <ellipse cx="108" cy="91" rx="2.4" ry="3.8" transform="rotate(-24 108 91)" fill="${INK}"/>
      ${mouthSvg(mouth, 100, 118, 1.08)}
      ${eyeSvg}
      <path d="M56 136 Q100 148 144 136" fill="none" stroke="${WATER}" stroke-width="4" stroke-linecap="round"/>
    </g>`;
  }

  // 趴睡水豚
  function loaf(ox = 0, oy = 0, sc = 1) {
    return `<g transform="translate(${ox},${oy}) scale(${sc})">
      <path d="M68 82 C94 68 146 66 162 88 C174 104 170 130 146 134 L60 134 C42 134 28 122 28 106 C28 90 48 86 68 82 Z" fill="${FUR}"/>
      <ellipse cx="52" cy="77" rx="6.5" ry="9" transform="rotate(-16 52 77)" fill="${DARK}"/>
      <ellipse cx="76" cy="74" rx="6.5" ry="8.5" transform="rotate(14 76 74)" fill="${DARK}"/>
      <path d="M29 96 C35 92 46 94 50 102 C54 110 50 124 42 126 C34 128 26 120 26 110 C26 103 27 98 29 96 Z" fill="${DARK}"/>
      <ellipse cx="34" cy="105" rx="2" ry="3.2" transform="rotate(16 34 105)" fill="${INK}"/>
      <ellipse cx="42" cy="106" rx="1.9" ry="3" transform="rotate(-12 42 106)" fill="${INK}"/>
      <path d="M37 109 L37 119 M33 122 L37 119 L41 122" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M66 98 Q72 105 78 98" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="56" cy="131" rx="14" ry="6.5" fill="${DARK}"/>
      <ellipse cx="132" cy="131" rx="16" ry="6.5" fill="${DARK}"/>
    </g>`;
  }

  // 整体认读音节小金星角标
  const wholeStar = `<g transform="translate(174,24)"><circle r="13" fill="#FFF3C4"/><path d="M0,-8 L2.3,-2.5 L8,-2 L3.7,1.8 L5,7.5 L0,4.3 L-5,7.5 L-3.7,1.8 L-8,-2 L-2.3,-2.5 Z" fill="#FFB703"/></g>`;

  // 小音符 / 泡泡 / 爱心 / 叶子小工具
  const notes = (x1, y1, x2, y2) => `<g fill="${PINK}" font-size="18" font-weight="900"><text x="${x1}" y="${y1}">♪</text><text x="${x2}" y="${y2}" fill="${TEAL}">♫</text></g>`;
  const sprout = (cx, cy) => `<g transform="translate(${cx},${cy})"><rect x="-1.6" y="-8" width="3.2" height="10" rx="1.6" fill="#5EA86A"/><ellipse cx="-7" cy="-9" rx="7" ry="4" transform="rotate(-24 -7 -9)" fill="#77C973"/><ellipse cx="7" cy="-9" rx="7" ry="4" transform="rotate(24 7 -9)" fill="#5EA86A"/></g>`;

  // ---------------- 23 声母专属场景 ----------------
  const SCENES_I = {
    // b: 听广播（复古小收音机+声波）
    b: () => `${seated({ eyes: 'slit' })}
      <g transform="translate(100,114)">
        <line x1="-14" y1="-12" x2="10" y2="-28" stroke="#7D8C9E" stroke-width="3" stroke-linecap="round"/>
        <rect x="-24" y="-12" width="48" height="30" rx="7" fill="#5FC3BE"/>
        <circle cx="-10" cy="3" r="9" fill="#3B8F8A"/>
        <circle cx="-10" cy="3" r="5" fill="#A6E4E0"/>
        <rect x="4" y="-4" width="14" height="6" rx="2" fill="#FFF7E8"/>
        <circle cx="7" cy="9" r="3" fill="${YUZU}"/>
        <circle cx="15" cy="9" r="3" fill="${YUZU}"/>
      </g>${paws(116, 26)}
      <path d="M150 48 Q160 56 150 64 M159 42 Q173 56 159 70" fill="none" stroke="${TEAL}" stroke-width="3" stroke-linecap="round"/>`,

    // p: 爬山坡（绿色小山坡+小红旗）
    p: () => `<path d="M0 148 Q75 68 200 100 L200 156 L0 156 Z" fill="#9EDB9E"/>
      <path d="M0 156 Q105 98 200 120 L200 156 Z" fill="#77C973"/>
      <line x1="150" y1="90" x2="150" y2="48" stroke="${BROWN}" stroke-width="4" stroke-linecap="round"/>
      <polygon points="150,48 178,57 150,66" fill="${RED}"/>
      ${seated({ ox: -16, oy: 12, sc: 0.78 })}`,

    // m: 两个门洞（m形双拱木门）
    m: () => `<path d="M22 146 L22 50 C22 24 178 24 178 50 L178 146 Z" fill="#E6C9A2"/>
      <path d="M40 146 L40 84 C40 58 92 58 92 84 L92 146 Z" fill="#FFF7E8"/>
      <path d="M108 146 L108 84 C108 58 160 58 160 84 L160 146 Z" fill="#FFF7E8"/>
      ${seated({ ox: 12, oy: 24, sc: 0.66 })}`,

    // f: 拐棍 + 迎大风
    f: () => `<path d="M16 42 Q48 34 72 44 M20 62 Q42 56 60 64" fill="none" stroke="${WATER}" stroke-width="3.5" stroke-linecap="round"/>
      <ellipse cx="38" cy="96" rx="8" ry="4.5" transform="rotate(-30 38 96)" fill="#77C973"/>
      ${seated({})}
      <path d="M138 140 L138 68 C138 50 158 50 158 62" fill="none" stroke="${BROWN}" stroke-width="6.5" stroke-linecap="round"/>
      ${paws(112, 24)}`,

    // d: 敲大鼓（红金小鼓+鼓槌）
    d: () => `${seated({ eyes: 'happy' })}
      <g transform="translate(100,118)">
        <rect x="-26" y="-8" width="52" height="28" rx="8" fill="${RED}"/>
        <ellipse cx="0" cy="-8" rx="26" ry="9" fill="#FFF4D6"/>
        <ellipse cx="0" cy="-8" rx="20" ry="6" fill="#FFE6A3"/>
        <line x1="-22" y1="-26" x2="-4" y2="-8" stroke="${BROWN}" stroke-width="4" stroke-linecap="round"/>
        <line x1="22" y1="-26" x2="4" y2="-8" stroke="${BROWN}" stroke-width="4" stroke-linecap="round"/>
        <circle cx="-22" cy="-26" r="4.5" fill="${YUZU}"/>
        <circle cx="22" cy="-26" r="4.5" fill="${YUZU}"/>
      </g>${paws(114, 28)}`,

    // t: 伞把朝下 + 小桃子
    t: () => `${seated({})}
      <g transform="translate(152,102)">
        <path d="M0,-44 L0,24 C0,36 -16,36 -16,24" fill="none" stroke="#5FC3BE" stroke-width="6" stroke-linecap="round"/>
        <path d="M-24,-40 Q0,-66 24,-40 Z" fill="${PINK}"/>
      </g>
      <g transform="translate(100,114)">
        <ellipse cx="-6" cy="0" rx="12" ry="13" fill="#FF9EB5"/>
        <ellipse cx="6" cy="0" rx="12" ry="13" fill="#FF85A2"/>
        <path d="M0,-12 Q6,-20 12,-15 Q6,-10 0,-12 Z" fill="${GREEN}"/>
      </g>${paws(114, 22)}`,

    // n: 一个门洞 + 牛奶瓶
    n: () => `<path d="M36 146 L36 52 C36 20 164 20 164 52 L164 146 Z" fill="#E6C9A2"/>
      <path d="M54 146 L54 64 C54 38 146 38 146 64 L146 146 Z" fill="#FFF7E8"/>
      ${seated({ ox: 12, oy: 22, sc: 0.72 })}
      <g transform="translate(100,118)">
        <rect x="-10" y="-12" width="20" height="24" rx="6" fill="#FFFFFF"/>
        <rect x="-8" y="-18" width="16" height="6" rx="2.5" fill="#9EDAE8"/>
        <rect x="-10" y="-2" width="20" height="8" fill="#A7D3E6"/>
      </g>`,

    // l: 小棍 + 翠绿柳条
    l: () => `<path d="M24 0 Q20 48 34 90 M176 0 Q180 46 164 88" fill="none" stroke="${GREEN}" stroke-width="3.5" stroke-linecap="round"/>
      <ellipse cx="22" cy="36" rx="4" ry="9" transform="rotate(-18 22 36)" fill="#77C973"/>
      <ellipse cx="30" cy="64" rx="4" ry="9" transform="rotate(-14 30 64)" fill="#77C973"/>
      <ellipse cx="176" cy="36" rx="4" ry="9" transform="rotate(18 176 36)" fill="#77C973"/>
      <ellipse cx="168" cy="62" rx="4" ry="9" transform="rotate(14 168 62)" fill="#77C973"/>
      ${seated({})}
      <rect x="142" y="42" width="7" height="98" rx="3.5" fill="#A87446"/>
      ${paws(112, 24)}`,

    // g: 唱首歌（麦克风+音符）
    g: () => `${notes(28, 56, 152, 52)}
      ${seated({ mouth: 'openWide', eyes: 'happy' })}
      <g transform="translate(100,118) rotate(-22)">
        <rect x="-4" y="0" width="8" height="26" rx="3.5" fill="#5D6D7E"/>
        <circle cx="0" cy="-6" r="10" fill="#8C9EAE"/>
        <rect x="-8" y="-7" width="16" height="3" rx="1.5" fill="#DCE4EC"/>
      </g>${paws(114, 21)}`,

    // k: 张开口（开心哈哈大笑）
    k: () => `<g fill="${YUZU}">
        <path d="M30 46 L33 53 L40 56 L33 59 L30 66 L27 59 L20 56 L27 53 Z"/>
        <path d="M168 50 L170 55 L175 57 L170 59 L168 64 L166 59 L161 57 L166 55 Z"/>
      </g>
      ${waterHead({ mouth: 'openWide', eyes: 'happy', oy: 4 })}
      ${yuzuSlice(100, 44, 0.8)}`,

    // h: 一把椅子 + 喝热水
    h: () => `<rect x="44" y="54" width="10" height="90" rx="4" fill="#D5A678"/>
      <rect x="44" y="108" width="106" height="10" rx="4" fill="#B88454"/>
      <rect x="140" y="114" width="10" height="30" rx="4" fill="#D5A678"/>
      ${seated({ ox: 8, oy: 10, sc: 0.88, eyes: 'slit' })}
      <g transform="translate(100,114)">
        <rect x="-14" y="-10" width="28" height="22" rx="6" fill="#5FC3BE"/>
        <path d="M14,-4 Q22,-4 22,2 Q22,8 14,8" fill="none" stroke="#5FC3BE" stroke-width="4" stroke-linecap="round"/>
        <path d="M-5,-16 Q-8,-24 -4,-30 M5,-16 Q2,-24 6,-30" fill="none" stroke="${WATER}" stroke-width="2.5" stroke-linecap="round"/>
      </g>`,

    // j: 头顶小公鸡/小鸡
    j: () => `${seated({})}
      <g transform="translate(100,22)">
        <ellipse cx="0" cy="4" rx="14" ry="11" fill="${YUZU}"/>
        <circle cx="0" cy="-6" r="9.5" fill="${YUZU}"/>
        <path d="M-4,-15 Q0,-22 4,-15 Q7,-20 9,-13 Z" fill="${RED}"/>
        <polygon points="8,-6 15,-4 8,-2" fill="#FF9F1C"/>
        <circle cx="3" cy="-7" r="1.5" fill="${INK}"/>
      </g>${paws(114, 22)}`,

    // q: 飘起的彩色气球（像q字）
    q: () => `<path d="M142 66 Q134 94 118 112" fill="none" stroke="#9E8B76" stroke-width="2.2" stroke-linecap="round"/>
      <ellipse cx="148" cy="42" rx="22" ry="26" fill="${PINK}"/>
      <ellipse cx="141" cy="32" rx="5.5" ry="9" transform="rotate(20 141 32)" fill="#FBC9DA" opacity=".8"/>
      <polygon points="144,67 152,67 148,73" fill="${PINK}"/>
      ${seated({ ox: -10, oy: 6, sc: 0.94, eyes: 'happy' })}
      ${yuzuSlice(90, 36, 0.72)}`,

    // x: 切西瓜（参考图经典坐姿捧西瓜）
    x: () => `${seated({})}
      <g transform="translate(100,98)">
        <path d="M-28,0 A28,25 0 0,0 28,0 Z" fill="${GREEN}"/>
        <path d="M-24,0 A24,21.5 0 0,0 24,0 Z" fill="#FFFFFF"/>
        <path d="M-20.5,0 A20.5,18 0 0,0 20.5,0 Z" fill="${RED}"/>
        <circle cx="-8.5" cy="5.5" r="1.4" fill="${INK}"/><circle cx="0" cy="8.5" r="1.4" fill="${INK}"/><circle cx="8.5" cy="5.5" r="1.4" fill="${INK}"/>
      </g>${paws(112, 27)}`,

    // zh: 啃绿竹子 + 卷舌
    zh: () => `<g transform="translate(152,18)">
        <rect x="-5" y="0" width="10" height="126" rx="4" fill="#63BD60"/>
        <rect x="-7" y="34" width="14" height="4" rx="2" fill="#469644"/>
        <rect x="-7" y="76" width="14" height="4" rx="2" fill="#469644"/>
        <ellipse cx="-14" cy="24" rx="11" ry="4.5" transform="rotate(-24 -14 24)" fill="#77C973"/>
        <ellipse cx="14" cy="48" rx="11" ry="4.5" transform="rotate(24 14 48)" fill="#5EA86A"/>
      </g>
      ${seated({ ox: -10, oy: 4, sc: 0.94, mouth: 'curl' })}`,

    // ch: 开小红汽车 + 卷舌
    ch: () => `${seated({ ox: 0, oy: -12, sc: 0.78, mouth: 'curl', eyes: 'happy' })}
      <g transform="translate(100,114)">
        <path d="M-48,4 C-48,-12 -28,-16 0,-16 C28,-16 48,-12 48,4 L52,18 L-52,18 Z" fill="${RED}"/>
        <circle cx="-30" cy="20" r="11" fill="#4A3E36"/><circle cx="-30" cy="20" r="5" fill="#E8DFCE"/>
        <circle cx="30" cy="20" r="11" fill="#4A3E36"/><circle cx="30" cy="20" r="5" fill="#E8DFCE"/>
        <ellipse cx="44" cy="4" rx="4.5" ry="5.5" fill="${YUZU}"/>
      </g>`,

    // sh: 爬高山 + 卷舌
    sh: () => `<polygon points="0,150 62,56 124,150" fill="#89C98E"/>
      <polygon points="74,150 144,44 200,150" fill="#5EA86A"/>
      <polygon points="128,68 144,44 160,68 148,63 140,70" fill="#FFFFFF"/>
      <circle cx="40" cy="34" r="14" fill="${YUZU}"/>
      ${seated({ ox: 12, oy: 26, sc: 0.74, mouth: 'curl' })}`,

    // r: 小苗发芽 + 红日出
    r: () => `<circle cx="100" cy="64" r="46" fill="#FF9E6B" opacity=".32"/>
      <circle cx="100" cy="64" r="32" fill="#FF7B54" opacity=".45"/>
      ${seated({ ox: 0, oy: 8, sc: 0.92, mouth: 'curl', eyes: 'slit' })}
      ${sprout(100, 32)}`,

    // z: 写汉字（小毛笔+卷轴）
    z: () => `${seated({})}
      <g transform="translate(100,114)">
        <rect x="-28" y="-12" width="56" height="28" rx="4" fill="#FFF7CC"/>
        <rect x="-32" y="-14" width="6" height="32" rx="3" fill="${BROWN}"/>
        <rect x="26" y="-14" width="6" height="32" rx="3" fill="${BROWN}"/>
        <text x="0" y="7" text-anchor="middle" font-size="16" font-weight="900" fill="${INK}" font-family="sans-serif">字</text>
      </g>
      <line x1="132" y1="90" x2="152" y2="54" stroke="${BROWN}" stroke-width="4.5" stroke-linecap="round"/>
      <polygon points="128,96 135,90 130,87" fill="${INK}"/>${paws(118, 28)}`,

    // c: 坐在绿小草丛里
    c: () => `<path d="M14 148 Q28 104 42 148 M34 148 Q46 98 62 148 M140 148 Q154 96 168 148 M160 148 Q174 106 188 148" fill="#77C973"/>
      ${seated({ ox: 0, oy: 2, sc: 0.94, eyes: 'happy' })}
      <path d="M26 150 Q100 128 174 150 L174 156 L26 156 Z" fill="#5EA86A" opacity=".85"/>`,

    // s: 打小雨伞
    s: () => `<g stroke="${WATER}" stroke-width="3.2" stroke-linecap="round">
        <line x1="30" y1="36" x2="26" y2="48"/><line x1="170" y1="42" x2="166" y2="54"/>
        <line x1="26" y1="88" x2="22" y2="100"/><line x1="174" y1="92" x2="170" y2="104"/>
      </g>
      ${seated({ ox: -12, oy: 10, sc: 0.86 })}
      <g transform="translate(120,76)">
        <line x1="0" y1="-44" x2="0" y2="46" stroke="${BROWN}" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M-46,-26 C-46,-68 46,-68 46,-26 Z" fill="#7DC4E8"/>
        <path d="M-22,-26 C-22,-66 22,-66 22,-26 Z" fill="#A7D3E6"/>
      </g>`,

    // y: 温泉里头顶小黄鸭
    y: () => `${waterHead({ oy: 10, eyes: 'happy' })}
      <g transform="translate(100,32)">
        <ellipse cx="4" cy="12" rx="18" ry="11" fill="${YUZU}"/>
        <circle cx="-7" cy="0" r="10" fill="${YUZU}"/>
        <path d="M-15,-1 L-24,2 L-16,6 Z" fill="#FF9844"/>
        <circle cx="-10" cy="-2" r="1.8" fill="${INK}"/>
      </g>`,

    // w: 屋顶 + 小青蛙
    w: () => `<polygon points="16,62 100,14 184,62" fill="#E68362"/>
      <polygon points="34,62 100,24 166,62" fill="#F29E81"/>
      ${seated({ ox: -12, oy: 12, sc: 0.84 })}
      <g transform="translate(152,118)">
        <ellipse cx="0" cy="4" rx="18" ry="14" fill="#63BD60"/>
        <circle cx="-8" cy="-8" r="5.5" fill="#63BD60"/><circle cx="-8" cy="-8" r="2.2" fill="${INK}"/>
        <circle cx="8" cy="-8" r="5.5" fill="#63BD60"/><circle cx="8" cy="-8" r="2.2" fill="${INK}"/>
        <path d="M-7,5 Q0,11 7,5" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      </g>`
  };

  // ---------------- 24 韵母专属场景 ----------------
  const SCENES_F = {
    // 单韵母 (6)：嘴型教学特写！
    a: () => `<path d="M34 62 Q22 80 34 98 M166 62 Q178 80 166 98" fill="none" stroke="${YUZU}" stroke-width="3.8" stroke-linecap="round"/>
      ${waterHead({ mouth: 'openWide', eyes: 'happy', oy: 4 })}
      ${yuzuSlice(100, 44, 0.88)}`,

    o: () => `<circle cx="152" cy="40" r="22" fill="${YUZU}" opacity=".75"/>
      <path d="M90 36 Q96 24 102 36 Q106 26 112 38 Z" fill="${RED}"/>
      ${waterHead({ mouth: 'roundO', oy: 6 })}`,

    e: () => `${waterHead({ mouth: 'flatE', oy: 6, eyes: 'slit' })}
      <g transform="translate(154,104)">
        <ellipse cx="0" cy="8" rx="22" ry="13" fill="#FFFFFF"/>
        <path d="M-12,0 Q-16,-22 -4,-22 Q4,-22 2,-8" fill="none" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round"/>
        <polygon points="-11,-24 -22,-20 -11,-17" fill="#FF9F1C"/>
        <circle cx="-6" cy="-23" r="1.8" fill="${INK}"/>
      </g>`,

    i: () => `<g fill="${YUZU}"><path d="M30 48 L33 54 L39 57 L33 60 L30 66 L27 60 L21 57 L27 54 Z"/>
      <path d="M170 46 L172 51 L177 53 L172 55 L170 60 L168 55 L163 53 L168 51 Z"/></g>
      ${waterHead({ mouth: 'teethI', eyes: 'happy', oy: 4 })}
      ${yuzuSlice(100, 44, 0.78)}`,

    u: () => `<path d="M44 54 Q38 38 46 24 M156 54 Q162 38 154 24" fill="none" stroke="${WATER}" stroke-width="4" stroke-linecap="round" opacity=".8"/>
      ${waterHead({ mouth: 'poutU', eyes: 'slit', oy: 8 })}
      ${yuzuSlice(100, 48, 0.8)}`,

    'ü': () => `<!-- 两个亮晶晶小泡泡 = ü的两点 -->
      <circle cx="80" cy="24" r="11" fill="#BCEAF7"/>
      <circle cx="76" cy="20" r="3.2" fill="#FFFFFF"/>
      <circle cx="120" cy="24" r="11" fill="#BCEAF7"/>
      <circle cx="116" cy="20" r="3.2" fill="#FFFFFF"/>
      ${waterHead({ mouth: 'blowV', oy: 12 })}
      <g transform="translate(152,102) rotate(-18)">
        <ellipse cx="0" cy="0" rx="18" ry="11" fill="#6EC1E4"/>
        <polygon points="15,0 26,-9 26,9" fill="#6EC1E4"/>
        <circle cx="-8" cy="-2" r="2.2" fill="${INK}"/>
      </g>`,

    // 复韵母 (9)
    ai: () => `${seated({ ox: -22, oy: 10, sc: 0.78, eyes: 'happy' })}
      ${seated({ ox: 34, oy: 30, sc: 0.62, eyes: 'happy' })}
      <path d="M84 106 Q100 118 116 106" fill="none" stroke="${PINK}" stroke-width="5" stroke-linecap="round"/>`,

    ei: () => `${seated({ eyes: 'happy' })}
      <g transform="translate(148,44) rotate(-18)">
        <polygon points="-24,6 26,-10 -4,16" fill="#FFFFFF"/>
        <polygon points="-24,6 26,-10 -10,10" fill="#A7D3E6"/>
      </g>
      <path d="M124 72 Q116 88 106 96" fill="none" stroke="${WATER}" stroke-width="2.5" stroke-dasharray="4 4"/>`,

    ui: () => `${seated({ eyes: 'slit' })}
      <path d="M62 84 Q100 100 138 84" fill="none" stroke="${PINK}" stroke-width="11" stroke-linecap="round"/>
      <rect x="122" y="88" width="12" height="22" rx="5" fill="#F08EAE"/>
      <g transform="translate(100,118)">
        <rect x="-14" y="-10" width="28" height="22" rx="6" fill="#FFE46B"/>
        <path d="M-4,-16 Q-7,-23 -3,-28 M5,-16 Q2,-23 6,-28" fill="none" stroke="${WATER}" stroke-width="2.5" stroke-linecap="round"/>
      </g>`,

    ao: () => `${seated({})}
      <path d="M52 94 C52 82 148 82 148 94 L152 142 C126 150 74 150 48 142 Z" fill="#6EC1E4"/>
      <path d="M62 88 Q100 102 138 88" fill="none" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round"/>
      <line x1="100" y1="96" x2="100" y2="146" stroke="#FFFFFF" stroke-width="4"/>
      <circle cx="58" cy="57" r="10" fill="${PINK}"/><circle cx="142" cy="57" r="10" fill="${PINK}"/>`,

    ou: () => `<ellipse cx="100" cy="108" rx="68" ry="30" fill="${PINK}"/>
      <ellipse cx="100" cy="104" rx="40" ry="15" fill="#E38BA9"/>
      ${seated({ ox: 0, oy: -4, sc: 0.78, eyes: 'happy' })}
      <path d="M36 112 Q64 128 106 126" fill="none" stroke="#FBC9DA" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M148 36 Q156 28 164 36 Q172 28 180 36" fill="none" stroke="${TEAL}" stroke-width="3" stroke-linecap="round"/>`,

    iu: () => `${waterHead({ oy: 8, eyes: 'happy' })}
      <rect x="52" y="72" width="38" height="22" rx="10" fill="#7DC4E8" opacity=".85"/>
      <rect x="110" y="72" width="38" height="22" rx="10" fill="#7DC4E8" opacity=".85"/>
      <line x1="90" y1="83" x2="110" y2="83" stroke="#3B8F8A" stroke-width="5"/>
      <circle cx="64" cy="79" r="3" fill="#FFFFFF" opacity=".8"/><circle cx="122" cy="79" r="3" fill="#FFFFFF" opacity=".8"/>`,

    ie: () => `${seated({ ox: 0, oy: 12, sc: 0.88 })}
      <g transform="translate(100,42)">
        <line x1="0" y1="0" x2="0" y2="54" stroke="${GREEN}" stroke-width="4" stroke-linecap="round"/>
        <path d="M-46,4 C-46,-28 46,-28 46,4 C28,14 -28,14 -46,4 Z" fill="#63BD60"/>
        <path d="M-32,2 L32,2" stroke="#469644" stroke-width="2.2" stroke-linecap="round"/>
      </g>`,

    'üe': () => `<circle cx="152" cy="44" r="30" fill="#FFE46B" opacity=".2"/>
      <path d="M146 22 A24,24 0 1,0 168 62 A19,19 0 1,1 146 22 Z" fill="${YUZU}"/>
      <circle cx="38" cy="36" r="4" fill="${YUZU}"/><circle cx="58" cy="24" r="3" fill="${YUZU}"/>
      ${seated({ ox: -10, oy: 10, sc: 0.88, eyes: 'slit' })}`,

    er: () => `${seated({ mouth: 'curl', eyes: 'happy' })}
      <path d="M40 36 Q30 50 40 64 M160 36 Q170 50 160 64" fill="none" stroke="${YUZU}" stroke-width="3.8" stroke-linecap="round"/>
      <circle cx="68" cy="34" r="8" fill="#F5A6C1" opacity=".45"/>
      <circle cx="132" cy="34" r="8" fill="#F5A6C1" opacity=".45"/>`,

    // 前鼻韵母 (5)：鼻尖金点提示前鼻音
    an: () => `<polygon points="0,148 56,64 114,148" fill="#A5D6A7"/>
      <polygon points="88,148 148,54 200,148" fill="#81C784"/>
      ${seated({ nasalFront: true, ox: 0, oy: 8, sc: 0.9 })}`,

    en: () => `<rect x="34" y="24" width="132" height="122" rx="16" fill="#E6C9A2"/>
      <rect x="48" y="38" width="104" height="108" rx="10" fill="#FFF7E8"/>
      ${seated({ nasalFront: true, ox: 0, oy: 14, sc: 0.82 })}`,

    in: () => `${seated({ nasalFront: true, eyes: 'happy' })}
      <path d="M100 130 C74 112 72 88 86 88 C94 88 100 96 100 96 C100 96 106 88 114 88 C128 88 126 112 100 130 Z" fill="${RED}"/>
      ${paws(112, 24)}`,

    un: () => `<g transform="translate(36,92)">
        <circle cx="-8" cy="-4" r="7" fill="${PINK}"/><circle cx="8" cy="-4" r="7" fill="${PINK}"/>
        <circle cx="0" cy="-12" r="7" fill="${PINK}"/><circle cx="0" cy="4" r="7" fill="${PINK}"/><circle cx="0" cy="-4" r="5" fill="${YUZU}"/>
      </g>
      <g transform="translate(166,78)">
        <circle cx="-7" cy="-3" r="6" fill="#FBC9DA"/><circle cx="7" cy="-3" r="6" fill="#FBC9DA"/>
        <circle cx="0" cy="-10" r="6" fill="#FBC9DA"/><circle cx="0" cy="4" r="6" fill="#FBC9DA"/><circle cx="0" cy="-3" r="4.5" fill="${YUZU}"/>
      </g>
      ${seated({ nasalFront: true, eyes: 'happy' })}`,

    'ün': () => `<g fill="#FFFFFF">
        <ellipse cx="100" cy="128" rx="68" ry="22"/><circle cx="62" cy="116" r="24"/><circle cx="100" cy="108" r="28"/><circle cx="138" cy="116" r="24"/>
      </g>
      ${seated({ nasalFront: true, ox: 0, oy: -8, sc: 0.78, eyes: 'slit' })}`,

    // 后鼻韵母 (4)：两侧蓝青回响波提示后鼻音
    ang: () => `${seated({ nasalBack: true, eyes: 'happy' })}
      <g transform="translate(152,112)">
        <ellipse cx="0" cy="4" rx="20" ry="15" fill="#FFFFFF"/>
        <circle cx="-12" cy="-6" r="10" fill="#FFFFFF"/><circle cx="4" cy="-8" r="11" fill="#FFFFFF"/>
        <ellipse cx="-16" cy="4" rx="9" ry="7" fill="#4A3E36"/>
      </g>`,

    eng: () => `<path d="M18 40 Q56 26 84 44 M18 68 Q48 56 72 70 M142 36 Q168 24 186 40" fill="none" stroke="${TEAL}" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="42" cy="96" r="5" fill="#FFFFFF"/><circle cx="164" cy="96" r="4.5" fill="#FFFFFF"/>
      ${seated({ nasalBack: true, eyes: 'slit' })}`,

    ing: () => `${seated({ nasalBack: true, eyes: 'happy' })}
      <path d="M100 10 L107 26 L124 28 L111 39 L115 56 L100 47 L85 56 L89 39 L76 28 L93 26 Z" fill="${YUZU}" transform="translate(52,82) scale(0.7)"/>
      ${yuzuSlice(100, 32, 0.72)}`,

    ong: () => `${seated({ nasalBack: true })}
      <path d="M126 116 Q152 102 178 122 Q152 138 126 116 Z" fill="#77C973"/>
      <g transform="translate(152,114)">
        <ellipse cx="0" cy="0" rx="11" ry="9" fill="${RED}"/>
        <circle cx="-9" cy="0" r="5" fill="${INK}"/>
        <circle cx="1" cy="-3" r="2" fill="${INK}"/><circle cx="4" cy="3" r="2" fill="${INK}"/>
      </g>`
  };

  // ---------------- 16 整体认读音节专属场景（带小金星徽章） ----------------
  const SCENES_W = {
    zhi: () => `${seated({})}
      <polygon points="74,104 126,96 118,130 82,130" fill="#FFFFFF"/>
      <polygon points="74,104 100,114 82,130" fill="#E8F4FA"/>
      ${paws(116, 26)}${wholeStar}`,

    chi: () => `${seated({ eyes: 'happy' })}
      <rect x="64" y="108" width="72" height="16" rx="4" fill="${YUZU}"/>
      <path d="M76 108 L76 114 M90 108 L90 116 M104 108 L104 114 M118 108 L118 116" stroke="${INK}" stroke-width="2"/>
      ${paws(116, 28)}${wholeStar}`,

    shi: () => `<rect x="116" y="28" width="66" height="46" rx="6" fill="#468C64"/>
      <rect x="112" y="24" width="74" height="54" rx="8" fill="none" stroke="${BROWN}" stroke-width="4"/>
      <text x="149" y="57" text-anchor="middle" font-size="18" font-weight="900" fill="#FFFFFF" font-family="sans-serif">师</text>
      ${seated({ ox: -22, oy: 12, sc: 0.86 })}
      <circle cx="43" cy="61" r="8" fill="rgba(255,255,255,.3)" stroke="#6B4C35" stroke-width="2"/>
      <circle cx="85" cy="61" r="8" fill="rgba(255,255,255,.3)" stroke="#6B4C35" stroke-width="2"/>
      <line x1="51" y1="61" x2="77" y2="61" stroke="#6B4C35" stroke-width="2"/>${wholeStar}`,

    ri: () => `<circle cx="36" cy="36" r="20" fill="${RED}"/>
      <circle cx="36" cy="36" r="14" fill="#FF9F1C"/>
      ${seated({ eyes: 'sun' })}${yuzuSlice(100, 32, 0.78)}${wholeStar}`,

    zi: () => `${seated({})}
      <rect x="68" y="102" width="52" height="30" rx="5" fill="#FFFDF8"/>
      <text x="94" y="123" text-anchor="middle" font-size="17" font-weight="900" fill="${INK}" font-family="sans-serif">字</text>
      <g transform="translate(132,96) rotate(32)"><rect x="-4" y="-22" width="8" height="34" rx="2" fill="${YUZU}"/><polygon points="-4,12 4,12 0,20" fill="#F4C77B"/></g>
      ${paws(116, 26)}${wholeStar}`,

    ci: () => `${seated({ eyes: 'happy' })}
      <rect x="66" y="104" width="32" height="24" rx="5" transform="rotate(-12 82 116)" fill="#A7D3E6"/>
      <rect x="102" y="104" width="32" height="24" rx="5" transform="rotate(12 118 116)" fill="${PINK}"/>
      <rect x="84" y="100" width="32" height="24" rx="5" fill="${YUZU}"/>
      ${paws(116, 28)}${wholeStar}`,

    si: () => `${seated({})}
      <circle cx="80" cy="112" r="12" fill="#FFA928"/><circle cx="102" cy="112" r="12" fill="#FFB84D"/>
      <circle cx="124" cy="112" r="12" fill="#FFA928"/><circle cx="102" cy="94" r="11" fill="${YUZU}"/>
      ${paws(118, 28)}${wholeStar}`,

    yi: () => `${seated({ eyes: 'happy' })}
      <path d="M52 94 C52 84 148 84 148 94 L148 140 C124 148 76 148 52 140 Z" fill="${TEAL}"/>
      <rect x="50" y="106" width="100" height="8" rx="3" fill="#FFFFFF" opacity=".65"/>
      <rect x="50" y="124" width="100" height="8" rx="3" fill="#FFFFFF" opacity=".65"/>${wholeStar}`,

    wu: () => `<polygon points="108,74 148,44 188,74" fill="#D47E58"/>
      <rect x="120" y="74" width="56" height="62" rx="4" fill="#F2DEC1"/>
      <rect x="138" y="98" width="20" height="38" rx="4" fill="${BROWN}"/>
      ${seated({ ox: -22, oy: 12, sc: 0.86 })}${wholeStar}`,

    yu: () => `${waterHead({ oy: 8, eyes: 'happy' })}
      <g transform="translate(154,94) rotate(-14)">
        <ellipse cx="0" cy="0" rx="18" ry="12" fill="#FF9F1C"/>
        <polygon points="16,0 28,-9 28,9" fill="#FF9F1C"/>
        <circle cx="-8" cy="-2" r="2.2" fill="${INK}"/>
      </g>${wholeStar}`,

    ye: () => `${seated({ eyes: 'happy' })}
      <g transform="translate(36,96) rotate(-20)">
        <ellipse cx="0" cy="0" rx="18" ry="30" fill="#63BD60"/>
        <line x1="0" y1="-26" x2="0" y2="30" stroke="#3D8C42" stroke-width="3"/>
      </g>${wholeStar}`,

    yue: () => `<path d="M100 138 C52 138 22 98 34 52 C42 96 76 116 118 106 C144 100 162 80 168 58 C172 104 142 138 100 138 Z" fill="${YUZU}"/>
      ${seated({ ox: 0, oy: -2, sc: 0.72, eyes: 'slit' })}${wholeStar}`,

    yuan: () => `${seated({ eyes: 'happy' })}
      <g transform="translate(100,114)">
        <circle r="24" fill="#FFFFFF"/>
        <path d="M0,-24 A24,24 0 0,1 24,0 L0,0 Z" fill="${TEAL}"/>
        <path d="M0,24 A24,24 0 0,1 -24,0 L0,0 Z" fill="${PINK}"/>
        <circle r="5" fill="${YUZU}"/>
      </g>${paws(116, 26)}${wholeStar}`,

    yin: () => `${notes(22, 54, 152, 58)}
      ${waterHead({ oy: 8, eyes: 'slit' })}
      <path d="M46 84 C46 34 154 34 154 84" fill="none" stroke="${PINK}" stroke-width="7.5" stroke-linecap="round"/>
      <rect x="34" y="72" width="16" height="28" rx="8" fill="${TEAL}"/>
      <rect x="150" y="72" width="16" height="28" rx="8" fill="${TEAL}"/>${wholeStar}`,

    yun: () => `<g fill="#FFFFFF">
        <ellipse cx="100" cy="128" rx="70" ry="22"/><circle cx="58" cy="116" r="22"/><circle cx="100" cy="110" r="26"/><circle cx="142" cy="116" r="22"/>
      </g>
      ${loaf(22, 2, 0.78)}${wholeStar}`,

    ying: () => `<path d="M56 76 C24 84 18 118 32 134 C46 122 62 114 70 112 Z" fill="#8C6445"/>
      <path d="M144 76 C176 84 182 118 168 134 C154 122 138 114 130 112 Z" fill="#8C6445"/>
      ${seated({ eyes: 'happy' })}
      <path d="M52 88 Q100 100 148 88 L142 128 L100 118 L58 128 Z" fill="${RED}" opacity=".82"/>${wholeStar}`
  };

  function render(kind, sym, opts = {}) {
    const size = opts.size || 80;
    const map = kind === 'i' ? SCENES_I : (kind === 'f' ? SCENES_F : SCENES_W);
    const fn = map && map[sym];
    const body = fn ? fn() : `${waterHead({})}${yuzuSlice(100, 44, 0.8)}`;
    return `<svg class="capy-card-svg" viewBox="0 0 200 156" width="${size}" height="${Math.round(size * 0.78)}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;
  }

  window.CapyCardSVG = { render, _keys: { i: Object.keys(SCENES_I), f: Object.keys(SCENES_F), w: Object.keys(SCENES_W) } };
})();
