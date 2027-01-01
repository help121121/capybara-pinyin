/* 卡皮巴拉学拼音 - 主程序 */
(function () {
  'use strict';

  const D = window.CAPY_DATA;
  const A = window.AudioHub;
  const C = window.CapySVG;
  const CS = window.CapyCardSVG;

  const app = document.getElementById('app');
  const modalEl = document.getElementById('modal');
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const rand = n => Math.floor(Math.random() * n);
  const pick = a => a[rand(a.length)];
  const shuffle = a => {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = rand(i + 1);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  /* ---------------- 本地存储 ---------------- */
  const Store = {
    get(k, d) {
      try {
        const v = JSON.parse(localStorage.getItem('capy_' + k));
        return v == null ? d : v;
      } catch (e) { return d; }
    },
    set(k, v) {
      try { localStorage.setItem('capy_' + k, JSON.stringify(v)); } catch (e) { }
    }
  };

  /* ---------------- 拼音工具 ---------------- */
  const MARKS = { a: 'āáǎà', o: 'ōóǒò', e: 'ēéěè', i: 'īíǐì', u: 'ūúǔù', 'ü': 'ǖǘǚǜ' };
  const TONE_NAME = ['一声', '二声', '三声', '四声'];
  const TONE_SIGN = ['ˉ', 'ˊ', 'ˇ', 'ˋ'];
  const WHOLE_SET = new Set(D.whole.map(x => x[0]));
  const ALL_FINALS = D.finals.flatMap(g => g.items);
  const ALL_I = D.initials.map(x => x[0]);
  const ALL_F = ALL_FINALS.map(x => x[0]);
  const STD_F_SET = new Set(ALL_F);

  // j q x y 遇 ü 去掉两点
  function written(i, f) {
    if (/^[jqxy]$/.test(i) && f[0] === 'ü') f = 'u' + f.slice(1);
    return i + f;
  }
  // 标调规则：有a不放过，没a找o e，i u并列标在后
  function mark(s, t) {
    if (!t || t > 4) return s;
    let idx = -1;
    if (s.includes('a')) idx = s.indexOf('a');
    else if (s.includes('e')) idx = s.indexOf('e');
    else if (s.includes('ou')) idx = s.indexOf('o');
    else {
      for (let k = s.length - 1; k >= 0; k--) {
        if ('iouü'.includes(s[k])) { idx = k; break; }
      }
    }
    if (idx < 0) return s;
    return s.slice(0, idx) + MARKS[s[idx]][t - 1] + s.slice(idx + 1);
  }
  const py = w => mark(written(w.i, w.f), w.t);

  // 整理字库（184字全部拥有真实 char MP3）
  const WORDS = D.words.trim().split('\n').map(l => {
    const [c, i, f, t, e, w] = l.trim().split('|');
    return { c, i: i === '_' ? '' : i, f, t: +t, e, w };
  });
  const WORD_MAP = {};
  const DICT = Object.assign({}, D.extraDict);
  WORDS.forEach(w => {
    WORD_MAP[w.c] = w;
    DICT[py(w)] = w.c;
  });

  function pickOpts(correct, confMap, all, keyFn, n = 4) {
    const out = [correct];
    const keys = new Set([keyFn(correct)]);
    for (const c of [...shuffle(confMap[correct] || []), ...shuffle(all)]) {
      if (out.length >= n) break;
      const k = keyFn(c);
      if (keys.has(k)) continue;
      keys.add(k);
      out.push(c);
    }
    return shuffle(out);
  }

  /* ---------------- 进度 / 解锁 ---------------- */
  const totalStars = () => Object.values(Store.get('best', {})).reduce((s, b) => s + (b.stars || 0), 0);
  const learnedCount = () => Object.keys(Store.get('learned', {})).length;
  const totalLearnCards = D.initials.length + ALL_FINALS.length + D.whole.length;
  const currentHat = () => Store.get('hat', 'yuzu');
  function isHatUnlocked(h) {
    return h.reqType === 'stars' ? totalStars() >= h.req : learnedCount() >= h.req;
  }

  /* ---------------- 弹窗 ---------------- */
  function showModal(html) {
    modalEl.innerHTML = `<div class="mask" data-act="mask"><div class="mbox"><button class="mclose" data-act="closeModal" aria-label="关闭">✕</button>${html}</div></div>`;
    requestAnimationFrame(() => modalEl.firstChild && modalEl.firstChild.classList.add('show'));
  }
  function closeModal() { modalEl.innerHTML = ''; }

  const hdr = (title, back = 'home') => `
    <div class="hdr">
      <button class="icon-btn" data-act="go" data-arg="${back}" aria-label="返回">‹</button>
      <h2>${title}</h2>
      <div class="pill star">⭐ ${totalStars()}</div>
    </div>`;

  /* ---------------- 首页 ---------------- */
  function renderHome() {
    const sound = A.isSoundOn();
    const hat = currentHat();
    const greet = pick(D.greet);
    app.innerHTML = `<div class="screen home">
      <span class="deco-dot" style="width:60px;height:60px;top:72px;left:-14px"></span>
      <span class="deco-dot" style="width:42px;height:42px;top:148px;right:10px;animation-delay:1.2s"></span>
      <span class="deco-dot" style="width:52px;height:52px;bottom:180px;left:18px;animation-delay:2.1s"></span>

      <div class="home-top">
        <button class="icon-btn" data-act="toggleSound" aria-label="声音开关">${sound ? '🔊' : '🔇'}</button>
        <div class="home-pills">
          <div class="pill">📚 ${learnedCount()}/${totalLearnCards}</div>
          <div class="pill star">⭐ ${totalStars()}</div>
        </div>
      </div>

      <div class="brand">
        <div class="brand-badge">♨️ 课本原声 MP3 · 快乐学拼音</div>
        <h1>卡皮巴拉学拼音</h1>
        <p>情绪稳稳泡温泉，轻松闯关赢橘子</p>
      </div>

      <div class="hero">
        <div class="hero-bubble" id="hBubble">${greet}</div>
        <button class="hero-capy" id="hCapy" data-act="petCapy" aria-label="摸摸卡皮巴拉">
          ${C.render('chill', { hat, size: 176, cls: 'bob' })}
        </button>
        <div class="hero-tap">点一点卡皮巴拉，听它给你打气～</div>
      </div>

      <div class="home-nav">
        <button class="nav-card learn" data-act="go" data-arg="learn">
          <span class="ni">♨️</span>
          <span class="nt"><b>温泉学习屋</b><small>声母 · 韵母 · 整体认读 · 声调 · 拼读</small></span>
          <span class="na">›</span>
        </button>
        <button class="nav-card game" data-act="go" data-arg="games">
          <span class="ni">🍊</span>
          <span class="nt"><b>闯关大乐园</b><small>6 大能力维度 · 7 种趣味挑战</small></span>
          <span class="na">›</span>
        </button>
        <button class="nav-card profile" data-act="go" data-arg="profile">
          <span class="ni">🏡</span>
          <span class="nt"><b>水豚小屋</b><small>换装头饰 · 能力档案 · 错题温泉本</small></span>
          <span class="na">›</span>
        </button>
      </div>
    </div>`;
  }

  /* ---------------- 模块 A：温泉学习屋 ---------------- */
  const L = { tab: 'initial', spellFilter: 'all', ci: 'b', cf: 'a' };
  const LTABS = [['initial', '声母'], ['final', '韵母'], ['whole', '整体认读'], ['tone', '声调'], ['spell', '拼读']];

  function renderLearn() {
    app.innerHTML = `<div class="screen learn">${hdr('温泉学习屋')}
      <div class="tabs">${LTABS.map(([k, n]) => `<button class="tab ${L.tab === k ? 'on' : ''}" data-act="ltab" data-arg="${k}">${n}</button>`).join('')}</div>
      <div class="scroll" id="lc">${learnContent()}</div>
    </div>`;
  }

  function progressBar(done, total, label) {
    return `<div class="lprog"><span>${label} ${done}/${total}</span><div class="bar"><i style="width:${Math.round(done / total * 100)}%"></i></div></div>`;
  }

  function lcard(kind, sym, sub) {
    const learned = Store.get('learned', {});
    return `<button class="lcard btn3d c-${kind} ${learned[kind + ':' + sym] ? 'done' : ''}" data-act="lcard" data-arg="${kind}:${sym}">
      <div class="lc-art">${CS.render(kind, sym, { size: 78 })}</div>
      <div class="lc-foot"><span class="py">${sym}</span><small>${sub}</small></div>
    </button>`;
  }

  function learnContent() {
    const learned = Store.get('learned', {});
    const cnt = (kind, list) => list.filter(x => learned[kind + ':' + x[0]]).length;

    if (L.tab === 'initial') {
      return progressBar(cnt('i', D.initials), D.initials.length, '已学声母') +
        `<div class="tip">♨️ 每张卡片都有专属水豚插画，点一点听课本原声 MP3</div>` +
        `<div class="grid g3">${D.initials.map(x => lcard('i', x[0], x[2])).join('')}</div>`;
    }
    if (L.tab === 'final') {
      return progressBar(cnt('f', ALL_FINALS), ALL_FINALS.length, '已学韵母') +
        `<div class="tip">🍊 单韵母卡片弹窗里还可以逐个听四声原声哦</div>` +
        D.finals.map(g => `<div class="sec">${g.group}（${g.items.length}）</div><div class="grid g3">${g.items.map(x => lcard('f', x[0], x[2])).join('')}</div>`).join('');
    }
    if (L.tab === 'whole') {
      return progressBar(cnt('w', D.whole), D.whole.length, '已学整体认读') +
        `<div class="tip">🌿 整体认读音节不用拼，和卡皮巴拉一起直接读出来</div>` +
        `<div class="grid g3">${D.whole.map(x => lcard('w', x[0], x[2])).join('')}</div>`;
    }
    if (L.tab === 'tone') {
      return `<div class="rhyme">🎶 一声平，二声扬，三声拐弯，四声降</div>
        <div class="tone-grid">${D.tones.map(t => `
          <button class="tone-card btn3d t${t.t}" data-act="playTone" data-arg="a:${t.t}">
            ${C.toneSlide(t.t)}
            <div class="tc-mark py">${t.mark}</div>
            <b>${t.name} ${t.sign}</b>
            <small>${t.tip}</small>
          </button>`).join('')}</div>
        <div class="sec">单韵母四声连读（点 ▶ 听原声连读，点单个听单音）</div>
        ${D.singleToneGroups.map(base => `
          <div class="tset">
            <button class="tplay" data-act="playToneSeq" data-arg="${base}" aria-label="连读">▶</button>
            <span class="tset-label py">${base}</span>
            ${[1, 2, 3, 4].map(t => `<button class="tbtn" data-act="playTone" data-arg="${base}:${t}"><span class="py">${mark(base, t)}</span></button>`).join('')}
          </div>`).join('')}
        <div class="sec">复韵母四声儿歌（课本原声带读）</div>
        <div class="chant-grid">${D.compoundToneChants.map(([k, txt]) => `
          <button class="chant-btn btn3d" data-act="playChant" data-arg="${k}">
            <span class="ci">▶</span>
            <span class="ct"><b class="py">${k}</b><small class="py">${txt}</small></span>
          </button>`).join('')}</div>
        <div class="rhyme small">✍️ 标调口诀：有 a 不放过，没 a 找 o e，i u 并列标在后，i 上标调把点抹</div>`;
    }

    // 拼读 tab：老师原声两拼/三拼 + 20 词语 + 自由拼读锅
    const filteredDemos = D.spellDemos.filter(s => L.spellFilter === 'all' || s.type === L.spellFilter);
    return `<div class="rhyme">🍲 前音轻短后音重，两音相连猛一碰</div>
      <div class="sec">① 课本原声拼读示范（${D.spellDemos.length} 组）</div>
      <div class="sub-pills">
        <button class="spill ${L.spellFilter === 'all' ? 'on' : ''}" data-act="spFilter" data-arg="all">全部 (${D.spellDemos.length})</button>
        <button class="spill ${L.spellFilter === '2' ? 'on' : ''}" data-act="spFilter" data-arg="2">两拼法 (36)</button>
        <button class="spill ${L.spellFilter === '3' ? 'on' : ''}" data-act="spFilter" data-arg="3">三拼法 (11)</button>
      </div>
      <div class="spell-grid">${filteredDemos.map(s => `
        <button class="sp-card btn3d t${s.type}" data-act="spellDemo" data-arg="${s.py}">
          <span class="sp-py py">${s.py}</span>
          <span class="sp-parts py">${s.parts.join(' + ')}</span>
          <span class="sp-ch">${s.emoji} ${s.char}</span>
        </button>`).join('')}</div>
      <div class="sec">② 课本词语原声读（20 组）</div>
      <div class="phrase-grid">${D.phrases.map(p => `
        <button class="ph-card btn3d" data-act="playPhrase" data-arg="${p.word}">
          <span class="pe">${p.emoji}</span>
          <span><b>${p.word}</b><small class="py">${p.py}</small></span>
        </button>`).join('')}</div>
      <div class="sec">③ 自由拼读实验锅（优先调用原声 MP3）</div>
      <div class="cbox">
        <div id="cbres">${combinerResult()}</div>
        <div class="sec">选声母</div>
        <div class="chip-row">${['', ...ALL_I].map(i => `<button class="cchip c-i ${L.ci === i ? 'on' : ''}" data-act="ci" data-arg="${i}">${i || '零'}</button>`).join('')}</div>
        <div class="sec">选韵母</div>
        <div class="chip-row">${ALL_F.map(f => `<button class="cchip c-f ${L.cf === f ? 'on' : ''}" data-act="cf" data-arg="${f}">${f}</button>`).join('')}</div>
      </div>`;
  }

  function combinerResult() {
    const i = L.ci, f = L.cf;
    const parts = `<div class="cb-parts py"><span class="c-i">${i || '∅'}</span><em>+</em><span class="c-f">${f}</span></div>`;
    if (/^[jqxy]$/.test(i) && f[0] === 'u') {
      return parts + `<div class="cb-msg">🙅 j q x y 不和 u 相拼哦！<br>小 ü 见了 j q x y，擦掉眼泪（去掉两点）还读 ü</div>`;
    }
    const base = written(i, f);
    const vs = [1, 2, 3, 4].map(t => {
      const p = mark(base, t);
      const ch = DICT[p];
      const hasMp3 = !!(A.manifest.spell[p] || (ch && A.manifest.char[ch]) || (!i && A.manifest.tone[f + t]));
      return { p, ch, hasMp3, t };
    });
    if (!vs.some(v => v.ch || v.hasMp3)) {
      return parts + `<div class="cb-msg">🤔 <span class="py">${base}</span> 不是常用音节，换个组合试试吧</div>`;
    }
    return parts + `<div class="cb-tones">${vs.map(v => {
      if (!v.ch && !v.hasMp3) return `<button class="cb-t off" disabled><span class="py">${v.p}</span><b>—</b></button>`;
      const cls = v.hasMp3 ? 'mp3' : 'tts';
      return `<button class="cb-t ${cls}" data-act="playComb" data-arg="${v.p}|${v.ch || ''}|${i}|${f}|${v.t}"><span class="py">${v.p}</span><b>${v.ch || '·'}</b></button>`;
    }).join('')}</div>`;
  }

  function openLearnModal(kind, sym) {
    let rhyme = '', exs = [], toneRow = '';
    if (kind === 'i') {
      const item = D.initials.find(x => x[0] === sym);
      rhyme = item[1];
      exs = WORDS.filter(w => w.i === sym);
      A.playInit(sym);
    } else if (kind === 'f') {
      const item = ALL_FINALS.find(x => x[0] === sym);
      rhyme = item[1];
      exs = WORDS.filter(w => w.f === sym);
      A.playFinal(sym);
      if (D.singleToneGroups.includes(sym)) {
        toneRow = `<div class="m-sub">点一点听四声原声</div><div class="m-tones">${[1, 2, 3, 4].map(t => `<button class="m-tone-btn py" data-act="playTone" data-arg="${sym}:${t}">${mark(sym, t)}</button>`).join('')}</div>`;
      }
    } else {
      const item = D.whole.find(x => x[0] === sym);
      rhyme = item[1];
      exs = WORDS.filter(w => written(w.i, w.f) === sym);
      A.playWhole(sym);
    }
    showModal(`
      <div class="m-hero">
        <div class="m-hero-art">${CS.render(kind, sym, { size: 126 })}</div>
        <div class="grid4 m-grid4"><span class="m-big py c-${kind}">${sym}</span></div>
      </div>
      <div class="m-rhyme">${rhyme}</div>
      <button class="btn3d m-say" data-act="playSym" data-arg="${kind}:${sym}">🔊 再听原声</button>
      ${toneRow}
      ${exs.length ? `<div class="m-sub">例字（点一点听读音）</div><div class="chips">${exs.slice(0, 6).map(w => `<button class="chip" data-act="playChar" data-arg="${w.c}"><span>${w.e}</span><b>${w.c}</b><i class="py">${py(w)}</i></button>`).join('')}</div>` : ''}
    `);
  }

  function openSpellDemo(pyStr) {
    const s = D.spellDemos.find(x => x.py === pyStr);
    if (!s) return;
    A.playSpell(s.py);
    const partsHtml = s.parts.map((pt, idx) => {
      const cls = idx === 0 ? 'c-i' : (s.parts.length === 3 && idx === 1 ? 'c-m' : 'c-f');
      return `${idx > 0 ? `<span class="d op" style="animation-delay:${idx * 0.45 - 0.2}s">+</span>` : ''}<span class="d ${cls}" style="animation-delay:${idx * 0.45}s">${pt}</span>`;
    }).join('');
    const arrowDelay = s.parts.length * 0.45;
    showModal(`
      <div class="m-spell-capy">${C.render('chef', { size: 96, cls: 'bob' })}</div>
      <div class="m-sub" style="margin-top:4px">${s.type === '3' ? '三拼法（声母 + 介母 + 韵母）' : '两拼法（声母 + 韵母）'}</div>
      <div class="demo py">${partsHtml}<span class="d op" style="animation-delay:${arrowDelay}s">→</span><span class="d res" style="animation-delay:${arrowDelay + 0.35}s">${s.py}</span></div>
      <div class="demo-ch d" style="animation-delay:${arrowDelay + 0.7}s"><span>${s.emoji}</span>${s.char}<small>${s.word}</small></div>
      <button class="btn3d m-say" data-act="playSpell" data-arg="${s.py}">🔁 再听原声拼读</button>
    `);
  }

  /* ---------------- 模块 B：闯关大乐园 ---------------- */
  const DIM_NAME = { tone: '声调', initial: '声母', final: '韵母', build: '拼读', listen: '辨音', read: '认读' };
  const DIMS = Object.keys(DIM_NAME);
  const MODES = [
    { id: 'tone', icon: '🎵', name: '温泉听声调', desc: '听原声单韵母或汉字，选正确声调', color: '#37B9AF', n: 10 },
    { id: 'initial', icon: '🍊', name: '橘子找声母', desc: '区分 b/p/d/q、z/zh 等易混声母', color: '#4C8EE3', n: 10 },
    { id: 'final', icon: '🍃', name: '荷叶寻韵母', desc: '区分 an/ang、in/ing 等易混韵母', color: '#FF9F1C', n: 10 },
    { id: 'build', icon: '🍲', name: '水豚拼读锅', desc: '声母+韵母+声调，亲手炖出音节', color: '#8E74E8', n: 8 },
    { id: 'listen', icon: '🎧', name: '听音辨音王', desc: '纯听原声辨音，挑战耳朵灵敏度', color: '#FF6B8B', n: 10 },
    { id: 'read', icon: '📖', name: '看音喂水豚', desc: '看四线三格拼音，选出对应汉字', color: '#53B872', n: 10 },
    { id: 'mix', icon: '⚡', name: '卡皮巴拉大冒险', desc: '六维混合闯关 · 15 秒水位倒计时', color: '#E07A5F', n: 12, timer: 15 }
  ];

  const starIcons = n => [0, 1, 2].map(k => `<i class="${k < n ? 'on' : ''}">★</i>`).join('');

  function renderGames() {
    const best = Store.get('best', {});
    app.innerHTML = `<div class="screen games">${hdr('闯关大乐园')}
      <div class="scroll">
        <div class="tip">🍊 全部题目均使用课本原声 MP3 · 答对 50%/70%/90% 分别得 1/2/3 星</div>
        ${MODES.map(m => `
          <button class="mode-card btn3d" style="--c:${m.color}" data-act="start" data-arg="${m.id}">
            <div class="mi">${m.icon}</div>
            <div class="mt">
              <b>${m.name}</b>
              <small>${m.desc}</small>
              <small class="mn">${m.n} 题${m.timer ? ` · 每题 ${m.timer} 秒` : ''}</small>
            </div>
            <div class="ms">
              ${starIcons((best[m.id] || {}).stars || 0)}
              ${best[m.id] ? `<small>最高 ${best[m.id].score} 分</small>` : '<small>待挑战</small>'}
            </div>
          </button>`).join('')}
      </div>
    </div>`;
  }

  function poolFor(dim) {
    if (dim === 'initial') return WORDS.filter(w => w.i);
    if (dim === 'final') return WORDS.filter(w => w.i && STD_F_SET.has(w.f));
    if (dim === 'build') return WORDS.filter(w => w.i && !/^[yw]$/.test(w.i) && STD_F_SET.has(w.f) && !WHOLE_SET.has(written(w.i, w.f)));
    return WORDS;
  }

  const GEN = {
    tone(w, useSingleTone) {
      if (useSingleTone) {
        const base = pick(D.singleToneGroups);
        const t = 1 + rand(4);
        const target = mark(base, t);
        return {
          title: '听一听温泉原声，是第几声？',
          mood: 'chill',
          playAudio: () => A.playTone(base, t),
          isSingleTone: true,
          targetPy: target,
          labelChar: target,
          card: `<div class="q-capy-row">
            ${C.render('chill', { hat: currentHat(), size: 84 })}
            <div class="grid4"><span class="q-py big py">${base}</span></div>
            <button class="spk" data-act="replayQ" aria-label="再听一遍">🔊</button>
          </div>`,
          opts: [1, 2, 3, 4].map(k => ({ label: mark(base, k), sub: TONE_NAME[k - 1], ok: k === t }))
        };
      }
      const base = written(w.i, w.f);
      return {
        title: '听一听这个字，它读第几声？',
        mood: 'chill',
        playAudio: () => A.playChar(w.c),
        card: `<div class="q-capy-row">
          ${C.render('chill', { hat: currentHat(), size: 78 })}
          <div><div class="q-emoji">${w.e}</div><div class="q-char">${w.c}</div></div>
          <button class="spk" data-act="replayQ" aria-label="再听一遍">🔊</button>
        </div><div class="grid4"><span class="q-py py">${base}</span></div>`,
        opts: [1, 2, 3, 4].map(k => ({ label: mark(base, k), sub: TONE_NAME[k - 1], ok: k === w.t }))
      };
    },

    initial(w) {
      const rest = py(w).slice(w.i.length);
      return {
        title: '小橘子藏起了哪个声母？',
        mood: 'detective',
        playAudio: () => A.playChar(w.c),
        card: `<div class="q-capy-row">
          ${C.render('detective', { size: 82 })}
          <div><div class="q-emoji">${w.e}</div><div class="q-char">${w.c}</div></div>
          <button class="spk" data-act="replayQ" aria-label="再听一遍">🔊</button>
        </div><div class="grid4"><span class="q-py py"><span class="blank">?</span>${rest}</span></div>`,
        opts: pickOpts(w.i, D.confI, ALL_I, x => x).map(x => ({ label: x, ok: x === w.i }))
      };
    },

    final(w) {
      const lab = f => mark(written(w.i, f), w.t).slice(w.i.length);
      return {
        title: '荷叶下躲着哪个韵母？',
        mood: 'think',
        playAudio: () => A.playChar(w.c),
        card: `<div class="q-capy-row">
          ${C.render('think', { hat: currentHat(), size: 80 })}
          <div><div class="q-emoji">${w.e}</div><div class="q-char">${w.c}</div></div>
          <button class="spk" data-act="replayQ" aria-label="再听一遍">🔊</button>
        </div><div class="grid4"><span class="q-py py">${w.i}<span class="blank">?</span></span></div>`,
        opts: pickOpts(w.f, D.confF, ALL_F, lab).map(f => ({ label: lab(f), ok: f === w.f }))
      };
    },

    build(w) {
      const iPool = ALL_I.filter(x => !/^[yw]$/.test(x));
      return {
        type: 'build',
        title: '把声母、韵母和声调放进拼读锅！',
        mood: 'chef',
        playAudio: () => A.playChar(w.c),
        card: `<div class="q-capy-row">
          ${C.render('chef', { size: 78 })}
          <div class="q-emoji sm">${w.e}</div>
          <div class="q-char sm">${w.c}</div>
          <button class="spk" data-act="replayQ" aria-label="再听一遍">🔊</button>
        </div>`,
        ii: pickOpts(w.i, D.confI, iPool, x => x),
        ff: pickOpts(w.f, D.confF, ALL_F, f => written(w.i, f))
      };
    },

    listen(w) {
      const target = py(w);
      const base = written(w.i, w.f);
      const out = [target];
      const sameTone = shuffle([1, 2, 3, 4].filter(t => t !== w.t)).slice(0, 2).map(t => mark(base, t));
      const confInit = (D.confI[w.i] || []).filter(ci => !(/^[jqxy]$/.test(ci) && w.f === 'u')).map(ci => mark(written(ci, w.f), w.t));
      const confFin = (D.confF[w.f] || []).filter(cf => !(/^[jqxy]$/.test(w.i) && cf[0] === 'u')).map(cf => mark(written(w.i, cf), w.t));
      for (const cand of [...sameTone, ...shuffle(confInit), ...shuffle(confFin), ...shuffle(WORDS).map(py)]) {
        if (out.length >= 4) break;
        if (!out.includes(cand)) out.push(cand);
      }
      return {
        title: '只听声音，选出正确的拼音！',
        mood: 'music',
        playAudio: () => A.playChar(w.c),
        card: `<div class="q-capy-row">
          ${C.render('music', { hat: currentHat(), size: 88 })}
          <button class="big-spk" data-act="replayQ" aria-label="播放声音">🔊</button>
        </div><div class="q-hint">点红喇叭可以再听一遍课本原声</div>`,
        opts: shuffle(out).map(p => ({ label: p, ok: p === target }))
      };
    },

    read(w) {
      const chosen = [w];
      const seen = new Set([py(w)]);
      const similar = shuffle(WORDS.filter(x => x !== w && (x.i === w.i || x.f === w.f)));
      for (const x of [...similar, ...shuffle(WORDS)]) {
        if (chosen.length >= 4) break;
        const p = py(x);
        if (seen.has(p) || chosen.includes(x)) continue;
        seen.add(p);
        chosen.push(x);
      }
      return {
        title: '看四线三格拼音，喂给水豚正确的汉字！',
        mood: 'grad',
        charOpts: true,
        noAutoPlay: true,
        playAudio: () => A.playChar(w.c),
        card: `<div class="q-capy-row">
          ${C.render('grad', { hat: currentHat(), size: 82 })}
          <div class="grid4"><span class="q-py big py">${py(w)}</span></div>
        </div>`,
        opts: shuffle(chosen).map(x => ({ label: x.c, ok: x === w }))
      };
    }
  };

  function makeQ(dim, used, qIdx) {
    let pool = poolFor(dim).filter(w => !used.has(w.c));
    if (!pool.length) pool = poolFor(dim);
    const w = pick(pool);
    used.add(w.c);
    const useSingleTone = dim === 'tone' && (qIdx % 2 === 0);
    return Object.assign({ dim, w }, GEN[dim](w, useSingleTone));
  }

  let G = null;
  function clearGameTimers() {
    if (G) {
      clearInterval(G.timer);
      clearTimeout(G.nextT);
      clearTimeout(G.speakT);
    }
  }

  function startGame(id) {
    clearGameTimers();
    const mode = MODES.find(m => m.id === id);
    const used = new Set();
    const qs = [];
    for (let k = 0; k < mode.n; k++) {
      const dim = id === 'mix' ? DIMS[k % DIMS.length] : id;
      qs.push(makeQ(dim, used, k));
    }
    G = {
      mode, qs: id === 'mix' ? shuffle(qs) : qs,
      idx: 0, score: 0, combo: 0, maxCombo: 0,
      lives: 3, correct: 0, wrongs: [], locked: false, sel: {}
    };
    renderQ();
  }
  const curQ = () => G.qs[G.idx];

  function renderQ() {
    const q = curQ();
    G.locked = false;
    G.sel = {};
    const pct = Math.round(G.idx / G.qs.length * 100);
    const hearts = [0, 1, 2].map(k => C.yuzu(k < G.lives, 22)).join('');

    let body = '';
    if (q.type === 'build') {
      body = `<div class="build">
        <div class="b-pot grid4 py" id="bp">${buildPreview()}</div>
        <div class="b-row"><label>声母</label><div class="b-tiles">${q.ii.map(x => bTile('i', x, x)).join('')}</div></div>
        <div class="b-row"><label>韵母</label><div class="b-tiles">${q.ff.map(x => bTile('f', x, x)).join('')}</div></div>
        <div class="b-row"><label>声调</label><div class="b-tiles">${[1, 2, 3, 4].map(t => bTile('t', t, `${TONE_SIGN[t - 1]}<small>${TONE_NAME[t - 1]}</small>`)).join('')}</div></div>
        <button class="confirm btn3d" id="bok" data-act="buildOk" disabled>确 定</button>
      </div>`;
    } else {
      body = `<div class="opts ${q.charOpts ? 'chars' : ''}">
        ${q.opts.map((o, k) => `<button class="opt btn3d ${q.charOpts ? '' : 'py'}" data-act="answer" data-arg="${k}">
          <span>${o.label}</span>${o.sub ? `<small>${o.sub}</small>` : ''}
        </button>`).join('')}
      </div>`;
    }

    app.innerHTML = `<div class="screen game">
      <div class="g-top">
        <button class="icon-btn" data-act="quit" aria-label="退出">✕</button>
        <div class="prog-wrap">
          <div class="prog-fill" style="width:${pct}%"></div>
          <div class="prog-swimmer" style="left:${Math.max(5, Math.min(95, pct))}%">${C.miniHead(28)}</div>
        </div>
        <div class="lives">${hearts}</div>
      </div>
      <div class="g-info">
        <span class="dim-tag d-${q.dim}">${DIM_NAME[q.dim]}</span>
        <span>第 ${G.idx + 1}/${G.qs.length} 题</span>
        <span class="score">⭐ <b id="sc">${G.score}</b></span>
      </div>
      ${G.mode.timer ? '<div class="tbar" id="tbar"><i></i></div>' : ''}
      <div class="g-body">
        <div class="q-title">${q.title}</div>
        <div class="q-card ${q.type === 'build' ? 'small' : ''}" id="qCard">${q.card}</div>
        ${body}
      </div>
      <div class="fb" id="fb"></div>
      <div class="float" id="float"></div>
    </div>`;

    if (!q.noAutoPlay) {
      G.speakT = setTimeout(() => q.playAudio && q.playAudio(), 260);
    }
    if (G.mode.timer) {
      G.tLeft = G.mode.timer;
      const bar = $('#tbar i');
      G.timer = setInterval(() => {
        G.tLeft -= 0.1;
        if (bar) {
          bar.style.width = Math.max(0, G.tLeft / G.mode.timer * 100) + '%';
          if (G.tLeft <= 4) bar.classList.add('warn');
        }
        if (G.tLeft <= 0) {
          clearInterval(G.timer);
          onTimeout();
        }
      }, 100);
    }
  }

  function bTile(k, v, label) {
    return `<button class="tile btn3d ${k === 't' ? '' : 'py'}" data-act="bsel" data-arg="${k}:${v}">${label}</button>`;
  }

  function buildPreview() {
    const s = G.sel;
    const i = s.i || '';
    let h = `<span class="${s.i ? 'c-i' : 'ph'}">${s.i || '□'}</span>`;
    if (s.f) {
      const part = mark(written(i, s.f), s.t || 0).slice(i.length);
      h += `<span class="c-f">${part}</span>`;
    } else {
      h += '<span class="ph">□</span>';
    }
    if (!s.t) h += '<sup class="ph">?</sup>';
    return h;
  }

  function onTimeout() {
    if (G.locked) return;
    G.locked = true;
    const q = curQ();
    if (q.type !== 'build') {
      $$('.opt').forEach((b, k) => {
        b.disabled = true;
        if (q.opts[k].ok) b.classList.add('right');
      });
    } else {
      $$('.tile').forEach(b => b.disabled = true);
    }
    resolveQ(false, '⏰ 时间到啦！');
  }

  function submitAnswer(k) {
    if (G.locked) return;
    G.locked = true;
    clearInterval(G.timer);
    const q = curQ();
    const ok = q.opts[k].ok;
    $$('.opt').forEach((b, j) => {
      b.disabled = true;
      if (q.opts[j].ok) b.classList.add('right');
      else if (j === k) b.classList.add('wrong');
    });
    resolveQ(ok);
  }

  function submitBuild() {
    if (G.locked) return;
    G.locked = true;
    clearInterval(G.timer);
    const q = curQ(), s = G.sel, w = q.w;
    const ok = s.i === w.i && s.t === w.t && written(w.i, s.f) === written(w.i, w.f);
    $('#bp').classList.add(ok ? 'right' : 'wrong');
    $$('.tile').forEach(b => b.disabled = true);
    resolveQ(ok);
  }

  function resolveQ(ok, customMsg) {
    const q = curQ(), w = q.w;
    const stats = Store.get('stats', {});
    const st = stats[q.dim] || { c: 0, t: 0 };
    st.t++;
    if (ok) st.c++;
    stats[q.dim] = st;
    Store.set('stats', stats);

    const fb = $('#fb');
    const ansLabel = q.isSingleTone ? q.targetPy : `${py(w)} ${w.c}`;

    if (ok) {
      G.correct++;
      G.combo++;
      G.maxCombo = Math.max(G.maxCombo, G.combo);
      const gain = 10 + Math.min(G.combo - 1, 5) * 2 + (G.mode.timer ? Math.ceil(G.tLeft) : 0);
      G.score += gain;
      $('#sc').textContent = G.score;
      A.sfx.ok();
      const fl = $('#float');
      fl.innerHTML = `+${gain}${G.combo >= 3 ? `<small>🔥 ${G.combo} 连击</small>` : ''}`;
      fl.className = 'float show';
      fb.innerHTML = `✅ ${pick(D.praise)} <span class="py">${ansLabel}</span>`;
      fb.className = 'fb show ok';
    } else {
      G.combo = 0;
      G.lives--;
      if (!q.isSingleTone) {
        G.wrongs.push(w);
        const mb = Store.get('mistakes', {});
        mb[w.c] = (mb[w.c] || 0) + 1;
        Store.set('mistakes', mb);
      }
      A.sfx.bad();
      $('.lives').innerHTML = [0, 1, 2].map(k => C.yuzu(k < Math.max(G.lives, 0), 22)).join('');
      const qc = $('#qCard');
      if (qc) qc.classList.add('shake');
      fb.innerHTML = `${customMsg || pick(D.encourage)} 正确：<span class="py">${ansLabel}</span>`;
      fb.className = 'fb show bad';
    }

    clearTimeout(G.speakT);
    setTimeout(() => q.playAudio && q.playAudio(), 160);
    G.nextT = setTimeout(() => {
      G.idx++;
      if (G.lives <= 0 || G.idx >= G.qs.length) endGame();
      else renderQ();
    }, ok ? 1350 : 2200);
  }

  function endGame() {
    clearGameTimers();
    const total = G.qs.length;
    const acc = Math.round(G.correct / total * 100);
    const stars = acc >= 90 ? 3 : acc >= 70 ? 2 : acc >= 50 ? 1 : 0;
    const best = Store.get('best', {});
    const prev = best[G.mode.id] || { stars: 0, score: 0 };
    const newRecord = G.score > prev.score;
    best[G.mode.id] = { stars: Math.max(prev.stars, stars), score: Math.max(prev.score, G.score) };
    Store.set('best', best);

    const mood = stars === 3 ? 'wow' : (stars >= 1 ? 'happy' : 'sleepy');
    const hat = stars === 3 ? 'crown' : currentHat();
    if (stars) A.sfx.win(); else A.sfx.bad();

    app.innerHTML = `<div class="screen end">
      <div class="end-card">
        <div class="end-capy">${C.render(mood, { hat, size: 124, cls: stars ? 'bob' : '' })}</div>
        <div class="end-title">${G.lives <= 0 ? '小橘子用完啦，休息一下再来！' : stars === 3 ? '大满贯！太稳啦！' : stars ? '闯关成功，真棒！' : '差一点点，再试一次！'}</div>
        <div class="end-mode">${G.mode.icon} ${G.mode.name}</div>
        <div class="end-stars">${[0, 1, 2].map(k => `<span class="${k < stars ? 'on' : ''}" style="animation-delay:${0.25 + k * 0.22}s">★</span>`).join('')}</div>
        ${newRecord ? '<div class="record">🏅 刷新最高分纪录！</div>' : ''}
        <div class="end-stats">
          <div><b>${G.score}</b><small>总得分</small></div>
          <div><b>${acc}%</b><small>正确率</small></div>
          <div><b>${G.maxCombo}</b><small>最高连击</small></div>
        </div>
        ${G.wrongs.length
          ? `<div class="m-sub">📝 错题回顾（已加入错题温泉本，点字听原声）</div>
             <div class="chips">${G.wrongs.map(w => `<button class="chip" data-act="playChar" data-arg="${w.c}"><span>${w.e}</span><b>${w.c}</b><i class="py">${py(w)}</i></button>`).join('')}</div>`
          : '<div class="perfect">全部答对，卡皮巴拉请你泡头等温泉！♨️</div>'}
        <div class="end-btns">
          <button class="btn3d e-btn again" data-act="start" data-arg="${G.mode.id}">🔁 再玩一次</button>
          <button class="btn3d e-btn" data-act="go" data-arg="games">📋 返回关卡</button>
        </div>
      </div>
    </div>`;
  }

  /* ---------------- 模块 C：水豚小屋 ---------------- */
  function renderProfile() {
    const stats = Store.get('stats', {});
    const best = Store.get('best', {});
    const hatNow = currentHat();
    const mistakes = Object.keys(Store.get('mistakes', {})).filter(c => WORD_MAP[c]);
    const totalAns = Object.values(stats).reduce((s, x) => s + (x.t || 0), 0);

    const weakInfo = getWeakDim(stats);
    const tipHtml = weakInfo
      ? `<span>💡 「${DIM_NAME[weakInfo.dim]}」还可以更稳哦！</span><button class="r-go" data-act="start" data-arg="${weakInfo.dim}">去练习</button>`
      : (totalAns ? '<span>🌟 六大维度都很稳，卡皮巴拉为你骄傲！</span>' : '<span>♨️ 快去闯关大乐园玩一局，解锁能力档案吧！</span>');

    app.innerHTML = `<div class="screen profile">${hdr('水豚小屋')}
      <div class="scroll">
        <div class="hut-hero">
          <div class="hut-capy">${C.render('happy', { hat: hatNow, size: 128, cls: 'bob' })}</div>
          <div class="hut-stats">
            <div><b>⭐ ${totalStars()}</b><small>总星星</small></div>
            <div><b>📚 ${learnedCount()}/${totalLearnCards}</b><small>已学卡片</small></div>
            <div><b>✍️ ${totalAns}</b><small>累计答题</small></div>
          </div>
        </div>

        <div class="sec">🎀 水豚换装间（点击解锁的头饰即可佩戴）</div>
        <div class="hat-grid">
          ${D.hats.map(h => {
            const unlocked = isHatUnlocked(h);
            const equipped = hatNow === h.id;
            const reqTxt = unlocked ? (equipped ? '佩戴中' : '点击佩戴') : (h.reqType === 'stars' ? `需 ${h.req}⭐` : `学 ${h.req} 卡`);
            return `<button class="hat-card btn3d ${equipped ? 'on' : ''} ${unlocked ? '' : 'lock'}" data-act="equipHat" data-arg="${h.id}">
              <span class="hi">${unlocked ? h.icon : '🔒'}</span>
              <b>${h.name}</b>
              <small>${reqTxt}</small>
            </button>`;
          }).join('')}
        </div>

        <div class="sec">📊 六大拼音能力档案</div>
        <div class="r-card">
          ${DIMS.map(d => {
            const s = stats[d] || { c: 0, t: 0 };
            const p = s.t ? Math.round(s.c / s.t * 100) : 0;
            return `<div class="r-dim">
              <span class="dim-tag d-${d}">${DIM_NAME[d]}</span>
              <div class="bar"><i class="d-${d}" style="width:${p}%"></i></div>
              <em>${s.t ? p + '%' : '--'}</em>
            </div>`;
          }).join('')}
          <div class="r-tip">${tipHtml}</div>
        </div>

        <div class="sec">♨️ 错题温泉本（${mistakes.length}）</div>
        <div class="r-card">
          ${mistakes.length
            ? `<div class="chips" style="justify-content:flex-start">${mistakes.map(c => {
                const w = WORD_MAP[c];
                return `<span class="mistake-chip">
                  <button data-act="playChar" data-arg="${c}">${w.e} <b>${c}</b> <span class="py c-i">${py(w)}</span></button>
                  <button class="mx" data-act="clearMistake" data-arg="${c}" aria-label="标为已掌握">✓</button>
                </span>`;
              }).join('')}</div>
              <div class="q-hint" style="margin-top:8px">点字听课本原声，点 ✓ 标为已掌握</div>`
            : '<div class="q-hint" style="text-align:center">温泉本干干净净，太棒啦！🍊</div>'}
        </div>

        <div class="sec">🏆 关卡成绩单</div>
        <div class="r-card">
          ${MODES.map(m => `<div class="r-mode">
            <span>${m.icon} ${m.name}</span>
            <span class="stars">${starIcons((best[m.id] || {}).stars || 0)}</span>
            <em>${best[m.id] ? best[m.id].score + ' 分' : '未挑战'}</em>
          </div>`).join('')}
        </div>

        <button class="btn3d reset" data-act="reset">🗑️ 清空所有记录</button>
      </div>
    </div>`;
  }

  function getWeakDim(stats) {
    const arr = DIMS.map(d => ({ dim: d, s: stats[d] })).filter(x => x.s && x.s.t >= 2);
    if (!arr.length) return null;
    arr.sort((a, b) => a.s.c / a.s.t - b.s.c / b.s.t);
    return (arr[0].s.c / arr[0].s.t) < 0.85 ? arr[0] : null;
  }

  /* ---------------- 路由与事件 ---------------- */
  const ROUTES = { home: renderHome, learn: renderLearn, games: renderGames, profile: renderProfile };
  function go(name) {
    clearGameTimers();
    A.stop();
    closeModal();
    (ROUTES[name] || renderHome)();
  }

  const ACT = {
    go(arg) { A.sfx.click(); go(arg); },
    toggleSound(_, el) {
      const next = !A.isSoundOn();
      A.setSound(next);
      el.textContent = next ? '🔊' : '🔇';
      if (next) A.sfx.click();
    },
    petCapy() {
      A.sfx.pop();
      const b = $('#hBubble');
      if (b) b.textContent = pick(D.greet);
      const wrap = $('#hCapy');
      if (wrap) {
        wrap.innerHTML = C.render('wow', { hat: currentHat(), size: 176, cls: 'jump' });
        setTimeout(() => {
          const w2 = $('#hCapy');
          if (w2) w2.innerHTML = C.render('chill', { hat: currentHat(), size: 176, cls: 'bob' });
        }, 700);
      }
    },
    ltab(arg) {
      A.sfx.click();
      A.stop();
      L.tab = arg;
      $$('.tab').forEach(t => t.classList.toggle('on', t.dataset.arg === arg));
      const lc = $('#lc');
      lc.innerHTML = learnContent();
      lc.scrollTop = 0;
    },
    lcard(arg, el) {
      const [kind, sym] = arg.split(':');
      const learned = Store.get('learned', {});
      learned[arg] = 1;
      Store.set('learned', learned);
      el.classList.add('done', 'pop');
      setTimeout(() => el.classList.remove('pop'), 350);
      openLearnModal(kind, sym);
      setTimeout(() => {
        const lc = $('#lc');
        if (lc) {
          const top = lc.scrollTop;
          lc.innerHTML = learnContent();
          lc.scrollTop = top;
        }
      }, 0);
    },
    playSym(arg) {
      const [kind, sym] = arg.split(':');
      if (kind === 'i') A.playInit(sym);
      else if (kind === 'f') A.playFinal(sym);
      else A.playWhole(sym);
    },
    playTone(arg) {
      const [base, t] = arg.split(':');
      A.playTone(base, +t);
    },
    playToneSeq(base) { A.playToneSeq(base); },
    playChant(k) { A.playToneChant(k); },
    playChar(c) { A.playChar(c); },
    playPhrase(w) { A.playPhrase(w); },
    playSpell(pyStr) { A.playSpell(pyStr); },
    spellDemo(pyStr) { openSpellDemo(pyStr); },
    spFilter(arg) {
      A.sfx.click();
      L.spellFilter = arg;
      const lc = $('#lc');
      if (lc) {
        const top = lc.scrollTop;
        lc.innerHTML = learnContent();
        lc.scrollTop = top;
      }
    },
    ci(arg) {
      A.sfx.click();
      L.ci = arg;
      $$('.cchip.c-i').forEach(b => b.classList.toggle('on', b.dataset.arg === arg));
      $('#cbres').innerHTML = combinerResult();
    },
    cf(arg) {
      A.sfx.click();
      L.cf = arg;
      $$('.cchip.c-f').forEach(b => b.classList.toggle('on', b.dataset.arg === arg));
      $('#cbres').innerHTML = combinerResult();
    },
    playComb(arg) {
      const [p, ch, i, f, t] = arg.split('|');
      // 优先顺序：老师原声拼读 MP3 → 单字原声 MP3 → 单韵母四声 MP3 → 极少量 JS 语音兜底
      if (A.manifest.spell[p]) A.playSpell(p);
      else if (ch && A.manifest.char[ch]) A.playChar(ch);
      else if (!i && A.manifest.tone[f + t]) A.playTone(f, +t);
      else if (ch) A.speakFallback(ch);
    },
    start(arg) { A.sfx.click(); A.stop(); closeModal(); startGame(arg); },
    replayQ() { if (G && curQ() && curQ().playAudio) curQ().playAudio(); },
    answer(arg) { submitAnswer(+arg); },
    bsel(arg) {
      if (!G || G.locked) return;
      A.sfx.click();
      const [k, v] = arg.split(':');
      G.sel[k] = k === 't' ? +v : v;
      $$('.tile').forEach(b => {
        const [kk, vv] = b.dataset.arg.split(':');
        b.classList.toggle('on', String(G.sel[kk]) === vv);
      });
      $('#bp').innerHTML = buildPreview();
      $('#bok').disabled = !(G.sel.i && G.sel.f && G.sel.t);
    },
    buildOk() { submitBuild(); },
    quit() {
      A.sfx.click();
      showModal(`<div class="m-q">要暂时离开温泉闯关吗？<br><small>本关进度不会保存哦</small></div>
        <div class="m-btns">
          <button class="btn3d e-btn again" data-act="closeModal">继续闯关</button>
          <button class="btn3d e-btn" data-act="go" data-arg="games">退出</button>
        </div>`);
    },
    equipHat(id) {
      const h = D.hats.find(x => x.id === id);
      if (!h) return;
      if (!isHatUnlocked(h)) {
        A.sfx.bad();
        showModal(`<div class="m-big">${h.icon}</div><div class="m-rhyme">${h.name} 还未解锁</div><div class="q-hint" style="margin-bottom:14px">${h.desc}</div><button class="btn3d m-say" data-act="closeModal">加油解锁</button>`);
        return;
      }
      Store.set('hat', id);
      A.sfx.pop();
      renderProfile();
    },
    clearMistake(c) {
      A.sfx.ok();
      const mb = Store.get('mistakes', {});
      delete mb[c];
      Store.set('mistakes', mb);
      renderProfile();
    },
    reset() {
      showModal(`<div class="m-q">确定清空所有学习、装扮和闯关记录吗？</div>
        <div class="m-btns">
          <button class="btn3d e-btn" data-act="closeModal">取消</button>
          <button class="btn3d e-btn danger" data-act="resetYes">确定清空</button>
        </div>`);
    },
    resetYes() {
      ['best', 'stats', 'learned', 'mistakes', 'hat'].forEach(k => localStorage.removeItem('capy_' + k));
      go('profile');
    },
    closeModal() { closeModal(); },
    mask(_, el, e) { if (e.target === el) closeModal(); }
  };

  document.addEventListener('click', e => {
    const el = e.target.closest('[data-act]');
    if (!el || el.disabled) return;
    const fn = ACT[el.dataset.act];
    if (fn) fn(el.dataset.arg, el, e);
  });
  document.addEventListener('gesturestart', e => e.preventDefault());

  renderHome();
})();
