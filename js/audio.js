/* 卡皮巴拉学拼音 - 音频中心（优先调用提取的课本原声 MP3） */
(function () {
  'use strict';

  const M = window.AUDIO_MANIFEST || {};
  let activeAudio = null;
  let seqToken = 0;
  let soundOn = true;
  let ctx = null;
  let voice = null;

  try {
    const saved = JSON.parse(localStorage.getItem('capy_sound'));
    if (saved !== null) soundOn = !!saved;
  } catch (e) { }

  // 极少量兜底语音：仅用于自由拼读器中不在 MP3 清单内的音节
  function initSpeech() {
    if (!('speechSynthesis' in window)) return;
    const load = () => {
      const vs = speechSynthesis.getVoices();
      voice = vs.find(v => /zh[-_]CN/i.test(v.lang)) || vs.find(v => /^zh/i.test(v.lang)) || null;
    };
    load();
    speechSynthesis.onvoiceschanged = load;
  }
  initSpeech();

  function setSound(on) {
    soundOn = !!on;
    try { localStorage.setItem('capy_sound', JSON.stringify(soundOn)); } catch (e) { }
    if (!soundOn) stop();
  }
  function isSoundOn() { return soundOn; }

  function stop() {
    seqToken++;
    if (activeAudio) {
      try { activeAudio.pause(); activeAudio.currentTime = 0; } catch (e) { }
      activeAudio = null;
    }
    if ('speechSynthesis' in window) {
      try { speechSynthesis.cancel(); } catch (e) { }
    }
  }

  function playUrl(url, onEnd) {
    if (!soundOn || !url) {
      if (onEnd) onEnd(false);
      return false;
    }
    stop();
    const token = seqToken;
    const audio = new Audio(url);
    activeAudio = audio;
    audio.onended = () => {
      if (activeAudio === audio) activeAudio = null;
      if (token === seqToken && onEnd) onEnd(true);
    };
    audio.onerror = () => {
      if (activeAudio === audio) activeAudio = null;
      if (token === seqToken && onEnd) onEnd(false);
    };
    audio.play().catch(() => {
      if (activeAudio === audio) activeAudio = null;
      if (token === seqToken && onEnd) onEnd(false);
    });
    return true;
  }

  // 依次播放多个 MP3（如单韵母四声连读）
  function playSeq(urls, gapMs = 140, onDone) {
    const list = (urls || []).filter(Boolean);
    if (!soundOn || !list.length) {
      if (onDone) onDone();
      return;
    }
    stop();
    const token = seqToken;
    let i = 0;
    const step = () => {
      if (token !== seqToken) return;
      if (i >= list.length) {
        if (onDone) onDone();
        return;
      }
      const audio = new Audio(list[i++]);
      activeAudio = audio;
      const next = () => {
        if (token !== seqToken) return;
        setTimeout(step, gapMs);
      };
      audio.onended = next;
      audio.onerror = next;
      audio.play().catch(next);
    };
    step();
  }

  // 少量兜底 TTS（仅自由拼读未收录音节调用）
  function speakFallback(text) {
    if (!soundOn || !text || !('speechSynthesis' in window)) return;
    stop();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'zh-CN';
    if (voice) u.voice = voice;
    u.rate = 0.78;
    u.pitch = 1.05;
    speechSynthesis.speak(u);
  }

  function playInit(sym, cb) { return playUrl(M.init && M.init[sym], cb); }
  function playFinal(sym, cb) { return playUrl(M.final && M.final[sym], cb); }
  function playWhole(sym, cb) { return playUrl(M.whole && M.whole[sym], cb); }
  function playTone(base, t, cb) { return playUrl(M.tone && M.tone[base + t], cb); }
  function playToneChant(f, cb) { return playUrl(M.toneChant && M.toneChant[f], cb); }
  function playChar(ch, cb) {
    const url = M.char && M.char[ch];
    if (url) return playUrl(url, cb);
    return false;
  }
  function playSpell(pyStr, cb) { return playUrl(M.spell && M.spell[pyStr], cb); }
  function playPhrase(word, cb) { return playUrl(M.phrase && M.phrase[word], cb); }
  function playToneSeq(base, onDone) {
    const urls = [1, 2, 3, 4].map(t => M.tone && M.tone[base + t]);
    playSeq(urls, 160, onDone);
  }

  // 温暖轻松的水豚木琴/马林巴音效（Web Audio）
  function getCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => { });
    return ctx;
  }
  function note(freq, dur, type = 'sine', delay = 0, vol = 0.12) {
    if (!soundOn) return;
    const c = getCtx();
    if (!c) return;
    const t = c.currentTime + delay;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g).connect(c.destination);
    o.start(t);
    o.stop(t + dur + 0.03);
  }

  const sfx = {
    click() { note(540, 0.07, 'triangle', 0, 0.07); },
    pop() {
      if (!soundOn) return;
      const c = getCtx();
      if (!c) return;
      const t = c.currentTime;
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(320, t);
      o.frequency.exponentialRampToValueAtTime(680, t + 0.09);
      g.gain.setValueAtTime(0.11, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
      o.connect(g).connect(c.destination);
      o.start(t);
      o.stop(t + 0.13);
    },
    ok() {
      note(523.25, 0.16, 'triangle', 0, 0.12);
      note(659.25, 0.18, 'triangle', 0.08, 0.12);
      note(783.99, 0.28, 'sine', 0.16, 0.12);
    },
    bad() {
      note(260, 0.18, 'sine', 0, 0.10);
      note(210, 0.26, 'sine', 0.10, 0.09);
    },
    win() {
      [523.25, 587.33, 659.25, 783.99, 1046.5].forEach((f, i) => {
        note(f, 0.34, 'triangle', i * 0.11, 0.12);
      });
    }
  };

  window.AudioHub = {
    isSoundOn, setSound, stop, playUrl, playSeq, speakFallback,
    playInit, playFinal, playWhole, playTone, playToneChant, playToneSeq,
    playChar, playSpell, playPhrase, sfx, manifest: M
  };
})();
