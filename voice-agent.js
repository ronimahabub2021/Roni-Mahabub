/* Roni Voice Agent — ChatGPT-style chat + voice mode.
   ALL replies come only from the Gemini LLM backend (/chat).
   No rule-based / auto-generated Q&A answers in the frontend.
   Lead capture is handled by the LLM prompt; WhatsApp is a manual chip.
   Natural Gemini TTS voice first, browser voice only as last fallback. */
(function () {
  'use strict';
  var WA = '8801305826058';
  var EMAIL = 'ronimahabub2021@gmail.com';
  function waLink(msg) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg); }
  function gmailLink(subject, body) {
    return 'https://mail.google.com/mail/?view=cm&fs=1&to=' + EMAIL +
      '&su=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }
  var ctx = { turns: 0, emotion: 'neutral', clientName: '' };
  /* Local-only analytics: counts stay in this browser, nothing is sent anywhere. */
  var stats = { questions: 0, intents: {}, langs: {}, emotions: {}, leads: 0, bookings: 0, recent: [] };
  try { var saved = JSON.parse(window.localStorage.getItem('va_stats_v1') || 'null'); if (saved && saved.intents) { stats = saved; if (!stats.emotions) stats.emotions = {}; } } catch (e) {}
  function saveStats() { try { window.localStorage.setItem('va_stats_v1', JSON.stringify(stats)); } catch (e) {} window.__vaStats = stats; }
  function track(intent, langCode, text) {
    stats.questions++; if (intent) stats.intents[intent] = (stats.intents[intent] || 0) + 1;
    if (langCode) stats.langs[langCode] = (stats.langs[langCode] || 0) + 1;
    if (text) { stats.recent.push(String(text).slice(0, 120)); stats.recent = stats.recent.slice(-20); }
    saveStats();
  }
  window.__vaStats = stats;
  /* Auto language: Bangla script or Banglish -> bn, otherwise English. */
  var BANGLISH = ['ami','amar','amake','chai','koto','dam','ki ','kore','hobe','lagbe','bolun','bolen','janao','janaben','session chai','book korte','kotha bolte','dekhao','shikhte','kaj','prokolpo','somoy','ajke','kalke','sokale','bikale','rate','dhonnobad','assalamu','valo','achen','apni','tumi','ektu','bujhte','parben','korben','diben','niben','lagbe','dorkar'];
  function detectLang(text) {
    var t = String(text || '');
    if (/[\u0980-\u09FF]/.test(t)) return 'bn';
    var q = ' ' + t.toLowerCase().replace(/[^a-z ]/g, ' ') + ' ', hits = 0;
    BANGLISH.forEach(function (w) { if (q.indexOf(w) > -1) hits++; });
    return hits >= 1 ? 'bn' : 'en';
  }
  /* ---------- Emotion detection: EN + Bangla + Banglish ---------- */
  var EMOTIONS = [
    ['frustrated', ['frustrated','annoyed','angry','terrible','awful','useless','not working','doesnt work',"doesn't work",'broken','fed up','hate','worst','stupid','waste of time','রাগ','বিরক্ত','কাজ করছে না','কাজ করে না','খারাপ','বাজে','অসহ্য','rag hocche','birokto','kaj kore na','kaj korche na','faltu','baje']],
    ['urgent', ['urgent','asap','immediately','right now','quickly','hurry','emergency','today itself','জরুরি','এখনই','তাড়াতাড়ি','দ্রুত','joruri','ekhoni','taratar','druto','ajkei lagbe']],
    ['sad', ['sad','unhappy','disappointed','depressed','upset','worried','anxious','stressed','hopeless','দুঃখ','মন খারাপ','হতাশ','চিন্তিত','কষ্ট','mon kharap','hotash','chintito','kosto','tension']],
    ['confused', ['confused','dont understand',"don't understand",'not clear','what do you mean','how does','explain again','lost','বুঝতে পারছি না','বুঝি না','বুঝলাম না','কীভাবে','মানে কী','bujhlam na','bujhi na','bujhte parchi na','mane ki','kivabe']],
    ['happy', ['happy','great','awesome','excellent','amazing','wonderful','fantastic','love it','perfect','delighted','খুশি','দারুণ','অসাধারণ','চমৎকার','ভালো লাগছে','darun','oshadharon','khushi','valo lagche','onek valo']]
  ];
  function detectEmotion(text) {
    var raw = String(text || ''), q = norm(raw), best = 'neutral', bestScore = 0;
    EMOTIONS.forEach(function (pair) {
      var sc = score(q, pair[1]);
      if (sc > bestScore) { bestScore = sc; best = pair[0]; }
    });
    if (best === 'neutral' && /!{2,}/.test(raw)) best = 'urgent';
    if (best === 'neutral' && raw.length > 12 && raw === raw.toUpperCase() && /[A-Z]/.test(raw)) best = 'frustrated';
    return best;
  }
  function norm(s) {
    return ' ' + String(s || '').toLowerCase()
      .replace(/[?.!,;:'"()]/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
  }
  function score(q, words) {
    var s = 0;
    words.forEach(function (w) { if (q.indexOf(w) > -1) s += w.length > 6 ? 3 : 2; });
    return s;
  }
  /* Explicit language-switch commands, spoken in either language */
  function langCommand(text) {
    var t = String(text || '').toLowerCase();
    if (/(speak|talk|reply|answer|continue).*(bangla|bengali)|bangla(y|te)? (bolo|bolun|kotha)|বাংলায় (বলুন|বলো|কথা)|বাংলা বলুন|বাংলাতে বলুন/.test(t)) return 'bn';
    if (/(speak|talk|reply|answer|continue).*(english)|english (e|te)? (bolo|bolun|kotha)|ইংরেজিতে (বলুন|বলো|কথা)|ইংলিশে বলুন|english please/.test(t)) return 'en';
    return null;
  }
  function extractName(text) {
    var m = String(text || '').match(/(?:my name is|i am|this is|amar nam|আমার নাম)\s+([A-Za-z\u0980-\u09FF]{2,30}(?:\s+[A-Za-z\u0980-\u09FF]{2,30})?)/i);
    if (!m) return '';
    var n = m[1].trim().replace(/\s+(and|from|আমি|এবং).*$/i, '');
    return /^(happy|sad|confused|urgent|interested|looking|from|a|the)$/i.test(n) ? '' : n;
  }
  var GREET = {
    en: 'Hello! How can I help you?',
    bn: 'হ্যালো! আমি কীভাবে সাহায্য করতে পারি?'
  };
  var CHIPS = {
    en: ['Show live demos', 'What services?', 'Book a session', 'Pricing?', 'Hire Roni'],
    bn: ['লাইভ ডেমো দেখাও', 'কী কী সার্ভিস?', 'সেশন বুক করতে চাই', 'দাম কত?', 'রনিকে হায়ার করতে চাই']
  };

  /* ---------- UI + continuous conversation ---------- */
  var lang = 'en', opened = false, muted = false, recog = null, listening = false;
  var sessionActive = false;  /* ONE click starts; stays on until Stop/close */
  var continuous = false;     /* legacy alias kept in sync with sessionActive */
  var speaking = false, processing = false, restartTimer = null, finalTimer = null;
  var errStreak = 0, greeted = false, recogLang = null, intentionalStop = false;
  var finalBuffer = '', lastFinalAt = 0;
  var btn, panel, log, input, micBtn, loopBtn, langBtns = {}, statusEl, voiceStatusEl;
  var voiceMode = false, voiceState = 'idle', connState = 'unknown';
  var connEl, connDot, connLabel, voiceOverlay, orbBtn, orbStateEl, orbTranscriptEl, connBanner;
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function SR() { return window.SpeechRecognition || window.webkitSpeechRecognition; }

  function statusText(kind) {
    var bn = lang === 'bn';
    if (kind === 'listening') return bn ? '🎯 শুনছি… বলুন' : '🎯 Listening… just speak';
    if (kind === 'speaking') return bn ? '🔊 বলছি…' : '🔊 Speaking…';
    if (kind === 'thinking') return bn ? 'ভাবছি…' : 'Thinking…';
    return bn ? 'সেশন চালু — বলুন' : 'Session on — just speak';
  }
  function setVoiceState(state) {
    voiceState = state;
    if (voiceOverlay) voiceOverlay.className = 'va-voice va-state-' + state;
    if (orbBtn) orbBtn.setAttribute('aria-label',
      (lang === 'bn' ? 'ভয়েস মোড বন্ধ করুন — এখন ' : 'Tap to stop voice mode — now ') + state);
    if (orbStateEl) {
      var bn = lang === 'bn';
      orbStateEl.textContent =
        state === 'listening' ? (bn ? 'শুনছি… বলুন' : 'Listening…') :
        state === 'speaking' ? (bn ? 'বলছি…' : 'Speaking…') :
        state === 'thinking' ? (bn ? 'ভাবছি…' : 'Thinking…') :
        state === 'error' ? (bn ? 'সংযোগে সমস্যা' : 'Connection problem') :
        (bn ? 'বলতে শুরু করুন' : 'Start speaking');
    }
    updateReticle();
  }
  function backendBase() {
    if (window.VA_LLM_ENDPOINT) return String(window.VA_LLM_ENDPOINT).replace(/\/chat\/?$/, '');
    return 'https://roni-voice-llm-backend.onrender.com';
  }
  function setConn(state, detail) {
    connState = state;
    if (connEl) connEl.className = 'va-conn va-conn-' + state;
    if (connLabel) {
      var bn = lang === 'bn';
      connLabel.textContent =
        state === 'checking' ? (bn ? 'সংযোগ পরীক্ষা…' : 'Checking connection…') :
        state === 'connected' ? ((detail || 'Gemini') + (bn ? ' সংযুক্ত' : ' connected')) :
        state === 'error' ? (bn ? 'সংযুক্ত নয়' : 'Not connected') :
        (bn ? 'অফলাইন মোড' : 'Offline mode');
    }
    if (connBanner) {
      connBanner.hidden = state !== 'error';
      if (state === 'error') connBanner.querySelector('span').textContent = lang === 'bn'
        ? '⚠️ Gemini ব্যাকএন্ডে সংযোগ হচ্ছে না — উত্তর পেতে Retry চাপুন। সার্ভার জাগতে প্রায় ১ মিনিট লাগতে পারে।'
        : '⚠️ Cannot reach the Gemini backend — tap Retry. The server may take about a minute to wake.';
    }
  }
  function checkConnection() {
    if (!window.fetch) { setConn('error'); return Promise.resolve(false); }
    setConn('checking');
    var ctrl = ('AbortController' in window) ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 75000) : null;
    return fetch(backendBase() + '/', ctrl ? { signal: ctrl.signal } : {})
      .then(function (r) { if (!r.ok) throw new Error('health ' + r.status); return r.json(); })
      .then(function (d) {
        if (timer) clearTimeout(timer);
        var ok = !!(d && d.ok);
        setConn(ok ? 'connected' : 'error', d && d.provider ? String(d.provider).replace(/^./, function(c){return c.toUpperCase();}) : 'Gemini');
        if (ok && d.tts) setVoiceStatus((lang === 'bn' ? 'প্রাকৃতিক ভয়েস: ' : 'Natural voice: ') + (d.tts.voice || 'Aoede') + ' · Gemini', 'natural');
        return ok;
      })
      .catch(function () { if (timer) clearTimeout(timer); setConn('error'); return false; });
  }
  function setSession(on) {
    sessionActive = !!on; continuous = sessionActive;
    updateLoopBtn(); updateReticle();
  }
  function pauseRecognition() {
    clearTimeout(restartTimer);
    if (recog && listening) { intentionalStop = true; try { recog.stop(); } catch (e) {} }
  }
  function resumeListening() {
    if (!sessionActive || !opened || speaking || processing) return;
    clearTimeout(restartTimer);
    restartTimer = setTimeout(startListening, 200); /* single delayed restart */
  }
  var currentAudio = null, speakSeq = 0;
  function stopAudio() {
    speakSeq++;
    if (currentAudio) { try { currentAudio.pause(); } catch (e) {} currentAudio = null; }
    if ('speechSynthesis' in window) { try { window.speechSynthesis.cancel(); } catch (e) {} }
  }
  function ttsEndpoint() {
    if (window.VA_TTS_ENDPOINT) return window.VA_TTS_ENDPOINT;
    if (window.VA_LLM_ENDPOINT) return String(window.VA_LLM_ENDPOINT).replace(/\/chat\/?$/, '/tts');
    /* Default to Roni's deployed Gemini backend even if this file is copied
       without the index.html endpoint line. Browser voice is only a fallback. */
    return 'https://roni-voice-llm-backend.onrender.com/tts';
  }
  var ttsCache = {};
  function prewarm() {
    if (!window.fetch) return;
    try { fetch(backendBase() + '/', { cache: 'no-store' }).catch(function () {}); } catch (e) {}
    prefetchGreeting();
  }
  function prefetchGreeting() {
    if (!window.fetch || muted) return;
    var key = GREET[lang] + '|' + lang;
    if (ttsCache[key]) return;
    ttsCache[key] = fetch(ttsEndpoint(), { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: GREET[lang], lang: lang, emotion: 'happy' }) })
      .then(function (r) { if (!r.ok) throw new Error('tts ' + r.status); return r.blob(); })
      .then(function (blob) { return { blob: blob, voice: 'Aoede', model: 'Gemini TTS' }; })
      .catch(function () { delete ttsCache[key]; return null; });
  }
  function speak(text, done, emotion) {
    pauseRecognition(); /* never listen to our own voice (echo loop) */
    stopAudio();
    if (muted) { if (done) done(); resumeListening(); return; }
    var emo = emotion || ctx.emotion;
    var seq = speakSeq;
    speaking = true; setStatus(statusText('speaking')); setVoiceState('speaking');
    var finished = false;
    var finish = function () {
      if (finished || seq !== speakSeq) return;
      finished = true; speaking = false; currentAudio = null;
      setStatus(sessionActive ? statusText('listening') : '');
      setVoiceState(sessionActive ? 'listening' : 'idle');
      if (done) done(); resumeListening();
    };
    /* Smooth sentence chunks: fetch next while current plays, tiny breath gap */
    var sentences = (String(text).match(/[^.!?।…]+[.!?।…]*/g) || [text])
      .map(function (x) { return x.trim(); }).filter(Boolean);
    var endpoint = ttsEndpoint();
    var browserSpeak = function (parts) {
      setVoiceStatus(lang === 'bn' ? 'ব্রাউজার ভয়েস (fallback)' : 'Browser voice fallback', 'fallback');
      if (!('speechSynthesis' in window)) { finish(); return; }
      var tone = { frustrated: [0.92, 0.98], urgent: [1.03, 1.03], sad: [0.93, 1.0], confused: [0.92, 1.03], happy: [1.0, 1.1], neutral: [0.98, 1.05] }[emo] || [0.98, 1.05];
      var voices = window.speechSynthesis.getVoices() || [];
      var pref = lang === 'bn' ? 'bn' : 'en';
      var v = voices.map(function (x) {
        var sc = 0;
        if (x.lang && x.lang.toLowerCase().indexOf(pref) === 0) sc += 4;
        if (/aria|jenny|samantha|zira|google.*female|natural|neural/i.test(x.name)) sc += 3;
        if (/female|zira|samantha|aria|jenny/i.test(x.name)) sc += 2;
        return { x: x, s: sc };
      }).sort(function (a, b) { return b.s - a.s; })[0];
      v = v && v.s > 0 ? v.x : null;
      var i = 0;
      var next = function () {
        if (finished || seq !== speakSeq) return;
        if (i >= parts.length) { finish(); return; }
        var u = new SpeechSynthesisUtterance(parts[i++]);
        u.lang = lang === 'bn' ? 'bn-BD' : 'en-US'; u.rate = tone[0]; u.pitch = tone[1];
        if (v) u.voice = v;
        u.onend = function () { setTimeout(next, 180); };
        u.onerror = function () { setTimeout(next, 100); };
        window.speechSynthesis.speak(u);
      };
      next();
    };
    if (!window.fetch || !window.Audio) { browserSpeak(sentences); return; }
    var fetchChunkOnce = function (part) {
      var ctrl = ('AbortController' in window) ? new AbortController() : null;
      var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 45000) : null;
      return fetch(endpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: part, lang: lang, emotion: emo }),
        signal: ctrl ? ctrl.signal : undefined
      }).then(function (r) {
        if (timer) clearTimeout(timer);
        if (!r.ok) throw new Error('tts ' + r.status);
        var meta = {
          voice: r.headers && r.headers.get ? (r.headers.get('X-TTS-Voice') || 'Aoede') : 'Aoede',
          model: r.headers && r.headers.get ? (r.headers.get('X-TTS-Model') || 'Gemini TTS') : 'Gemini TTS',
          type: r.headers && r.headers.get ? (r.headers.get('Content-Type') || '') : ''
        };
        return r.blob().then(function (blob) {
          if (!blob || blob.size < 1000 || /json|text\/html/i.test(blob.type || meta.type)) {
            throw new Error('tts invalid audio');
          }
          meta.blob = blob;
          return meta;
        });
      }).catch(function (e) { if (timer) clearTimeout(timer); throw e; });
    };
    var fetchChunk = function (part) {
      setVoiceStatus(lang === 'bn' ? 'প্রাকৃতিক Gemini ভয়েস লোড হচ্ছে…' : 'Loading natural Gemini voice…', 'loading');
      return fetchChunkOnce(part).catch(function (firstError) {
        if (finished || seq !== speakSeq) throw firstError;
        setVoiceStatus(lang === 'bn' ? 'প্রাকৃতিক ভয়েস আবার চেষ্টা করছি…' : 'Retrying natural voice…', 'loading');
        if (window.console && console.warn) console.warn('[Roni Voice] backend TTS retry:', firstError && firstError.message);
        return new Promise(function (resolve) { setTimeout(resolve, 800); })
          .then(function () { return fetchChunkOnce(part); });
      });
    };
    var idx = 0, greetKey = text + '|' + lang;
    var nextBlob = (sentences.length === 1 && ttsCache[greetKey]) ? ttsCache[greetKey].then(function (m) { return m || fetchChunk(sentences[0]); }) : fetchChunk(sentences[0]);
    var playNext = function () {
      if (finished || seq !== speakSeq) return;
      if (idx >= sentences.length) { finish(); return; }
      var cur = nextBlob; idx++;
      nextBlob = idx < sentences.length ? fetchChunk(sentences[idx]) : null;
      if (nextBlob) nextBlob.catch(function () {}); /* prefetch, handled on use */
      cur.then(function (meta) {
        if (finished || seq !== speakSeq) return;
        setVoiceStatus((lang === 'bn' ? 'প্রাকৃতিক ভয়েস: ' : 'Natural voice: ') + meta.voice + ' · Gemini', 'natural');
        var url = URL.createObjectURL(meta.blob);
        var audio = new Audio(url); currentAudio = audio;
        audio.onended = function () { URL.revokeObjectURL(url); setTimeout(playNext, 140); };
        audio.onerror = function () {
          URL.revokeObjectURL(url);
          if (window.console && console.warn) console.warn('[Roni Voice] backend audio playback failed; browser fallback');
          browserSpeak(sentences.slice(idx - 1));
        };
        var pr = audio.play();
        if (pr && pr.catch) pr.catch(function (e) {
          if (window.console && console.warn) console.warn('[Roni Voice] backend audio play rejected; browser fallback', e && e.message);
          browserSpeak(sentences.slice(idx - 1));
        });
      }).catch(function (e) {
        /* Only after the backend retry fails do we use browser voice. */
        if (!finished && seq === speakSeq) {
          if (window.console && console.warn) console.warn('[Roni Voice] backend TTS failed after retry; browser fallback:', e && e.message);
          browserSpeak(sentences.slice(idx - 1));
        }
      });
    };
    playNext();
    setTimeout(finish, Math.max(30000, text.length * 260)); /* safety: cold start + natural TTS */
  }

  function addMsg(text, who, links) {
    var m = el('div', 'va-msg va-' + who);
    m.appendChild(el('p', null, text));
    if (links && links.length) {
      var row = el('div', 'va-links');
      links.forEach(function (l) {
        if (l.action) {
          var b = el('button', 'va-link va-action', l.label);
          b.type = 'button';
          b.addEventListener('click', function () { if (l.action === '__retry__') retryLast(); else ask(l.action); });
          row.appendChild(b); return;
        }
        var a = el('a', 'va-link', l.label);
        a.href = l.href; a.target = '_blank'; a.rel = 'noopener';
        row.appendChild(a);
      });
      m.appendChild(row);
    }
    log.appendChild(m);
    log.scrollTop = log.scrollHeight;
    return m;
  }



  /* ---------- Gemini LLM only: every reply from backend /chat ---------- */
  var history = []; /* completed turns only: {role:'user'|'assistant', text} */
  var lastAssistantNorm = '', lastUserText = '', lastUserAt = 0, lastFailedText = '';
  function llmEndpoint() {
    if (window.VA_LLM_ENDPOINT) return window.VA_LLM_ENDPOINT;
    return 'https://roni-voice-llm-backend.onrender.com/chat';
  }
  function normText(t) { return String(t || '').toLowerCase().replace(/\s+/g, ' ').trim(); }
  function askLLM(text) {
    var ctrl = ('AbortController' in window) ? new AbortController() : null;
    /* 75s: free-tier backend cold start can take ~50s */
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 75000) : null;
    return fetch(llmEndpoint(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: text, lang: lang, emotion: ctx.emotion,
        name: ctx.clientName || '',
        /* History EXCLUDES the current message — backend appends it once.
           (Sending it in both places caused repeated/echoed replies.) */
        history: history.slice(-8)
      }),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (r) {
      if (!r.ok) throw new Error('llm ' + r.status);
      return r.json();
    }).then(function (d) {
      if (timer) clearTimeout(timer);
      var t = String((d && d.reply) || '').trim().replace(/\s+/g, ' ');
      /* Backend canned fallback is NOT an LLM answer — treat as failure */
      if (!t || t.length < 2 || (d && d.provider === 'fallback')) throw new Error('llm empty');
      return t.slice(0, 700);
    }).catch(function (e) { if (timer) clearTimeout(timer); throw e; });
  }
  function retryLast() { if (lastFailedText && !processing) ask(lastFailedText, { retry: true }); }
  function ask(text, opts) {
    opts = opts || {};
    var t = String(text || '').trim();
    if (!t) { resumeListening(); return; }
    if (processing) return; /* no double-submit / double-speak */
    var now = Date.now();
    if (!opts.retry && t === lastUserText && now - lastUserAt < 2500) return; /* duplicate submit */
    lastUserText = t; lastUserAt = now;
    processing = true; pauseRecognition();
    if (!opts.retry) addMsg(t, 'user'); /* instant feedback */
    var loading = addMsg('…', 'bot'); loading.classList.add('va-loading'); setVoiceState('thinking');
    var cmd = langCommand(t);
    var detected = cmd || detectLang(t);
    ctx.emotion = detectEmotion(t);
    var heardName = extractName(t);
    if (heardName) ctx.clientName = heardName;
    if (stats.emotions) stats.emotions[ctx.emotion] = (stats.emotions[ctx.emotion] || 0) + 1;
    if (detected !== lang) { /* switch language silently — LLM reply is the only reply, no ack */
      lang = detected;
      if (recog && listening) { intentionalStop = true; try { recog.abort(); } catch (e) {} listening = false; }
      recog = null; recogLang = null;
      if (panel) { Object.keys(langBtns).forEach(function (k) { langBtns[k].classList.toggle('on', k === lang); }); input.placeholder = lang === 'bn' ? 'মেসেজ লিখুন…' : 'Message Roni’s assistant…'; renderChips(); }
    }
    track('llm', lang, t);
    loading.querySelector('p').textContent = lang === 'bn' ? 'ভাবছি…' : 'Thinking…';
    setStatus(statusText('thinking')); setVoiceState('thinking');
    var attempt = function (isDupRetry) {
      return askLLM(t).then(function (replyText) {
        if (normText(replyText) === lastAssistantNorm && lastAssistantNorm) {
          if (!isDupRetry) return attempt(true); /* identical repeat: ask LLM once more */
          return null; /* still identical: suppress duplicate bubble/speech */
        }
        return replyText;
      });
    };
    attempt(false).then(function (replyText) {
      loading.remove(); processing = false; lastFailedText = '';
      setConn('connected', 'Gemini');
      if (replyText == null) {
        setStatus(lang === 'bn' ? 'একই উত্তর এসেছে — অন্যভাবে জিজ্ঞেস করুন' : 'Same reply received — please rephrase');
        setVoiceState(sessionActive ? 'listening' : 'idle');
        if (voiceMode) resumeListening();
        return;
      }
      lastAssistantNorm = normText(replyText);
      history.push({ role: 'user', text: t });
      history.push({ role: 'assistant', text: replyText });
      history = history.slice(-16);
      ctx.turns++;
      addMsg(replyText, 'bot');
      if (voiceMode) { speak(replyText, null, ctx.emotion); if (muted) resumeListening(); }
      else { setStatus(''); setVoiceState('idle'); }
    }).catch(function () {
      loading.remove(); processing = false; lastFailedText = t;
      setConn('error'); setVoiceState('error');
      /* Clear error + retry only — never a fake/auto-generated answer */
      addMsg(lang === 'bn'
        ? '⚠️ দুঃখিত, Gemini-র সঙ্গে সংযোগ হয়নি, তাই উত্তর দিতে পারছি না। Retry চাপুন, অথবা WhatsApp-এ রনিকে মেসেজ করুন।'
        : '⚠️ Sorry, I could not reach Gemini, so I cannot answer right now. Tap Retry, or message Roni on WhatsApp.',
        'bot', [
          { label: lang === 'bn' ? '↻ আবার চেষ্টা (Retry)' : '↻ Retry', action: '__retry__' },
          { label: 'WhatsApp', href: waLink(lang === 'bn' ? 'আসসালামু আলাইকুম রনি, আমার একটি প্রশ্ন আছে: ' + t : 'Hello Roni, I have a question: ' + t) }
        ]);
      setStatus(lang === 'bn' ? 'সংযোগ হয়নি — Retry চাপুন' : 'Not connected — tap Retry');
      if (voiceMode) resumeListening();
    });
  }

  /* One-click continuous session: ONE recognition instance, continuous=true.
     Restart only from onend (400ms) while session active and not speaking.
     Paused during TTS/thinking so the mic never hears the assistant. */
  function scheduleListen(delay) { /* legacy shim -> single resume path */
    if (!sessionActive || !opened || speaking || processing) return;
    clearTimeout(restartTimer);
    restartTimer = setTimeout(startListening, delay || 400);
  }
  function ensureRecognition() {
    var Rec = SR();
    if (!Rec) return null;
    var wantLang = lang === 'bn' ? 'bn-BD' : 'en-US';
    if (recog && recogLang === wantLang) return recog; /* reuse single instance */
    if (recog && listening) { intentionalStop = true; try { recog.abort(); } catch (e) {} listening = false; }
    recog = new Rec(); recogLang = wantLang;
    recog.lang = wantLang;
    recog.interimResults = true;
    recog.continuous = true;   /* stay on between sentences — no mic flicker */
    recog.maxAlternatives = 1;
    recog.onresult = function (ev) {
      errStreak = 0;
      var interim = '';
      for (var i = ev.resultIndex; i < ev.results.length; i++) {
        if (ev.results[i].isFinal) finalBuffer += ev.results[i][0].transcript + ' ';
        else interim += ev.results[i][0].transcript;
      }
      input.value = (finalBuffer + interim).trim();
      if (orbTranscriptEl) orbTranscriptEl.textContent = input.value;
      if (finalBuffer.trim()) {
        /* Debounce: wait for a natural pause, then ask once */
        lastFinalAt = Date.now();
        clearTimeout(finalTimer);
        finalTimer = setTimeout(function () {
          var t = finalBuffer.trim(); finalBuffer = ''; input.value = '';
          if (t && sessionActive && !speaking && !processing) ask(t);
        }, 650);
      }
    };
    recog.onerror = function (ev) {
      var err = ev && ev.error;
      if (err === 'not-allowed' || err === 'service-not-allowed') {
        setSession(false); /* permission denied once — never prompt repeatedly */
        setStatus(lang === 'bn' ? 'মাইকের অনুমতি দিন, অথবা লিখুন' : 'Please allow microphone, or type');
        return;
      }
      if (err === 'aborted' || err === 'no-speech') return; /* onend decides restart */
      errStreak++;
      if (errStreak >= 6) { setSession(false); setStatus(lang === 'bn' ? 'শুনতে পাচ্ছি না — লিখে জানান' : 'Cannot hear — please type'); }
    };
    recog.onend = function () {
      listening = false; updateReticle();
      var wasIntentional = intentionalStop; intentionalStop = false;
      if (sessionActive && opened && !speaking && !processing && !wasIntentional)
        resumeListening(); /* browser ended it (silence/timeout): restart once, 400ms */
      else if (sessionActive && !speaking && !processing) setStatus(statusText('ready'));
    };
    return recog;
  }
  function startListening() {
    if (!sessionActive || !opened || listening || speaking || processing) return;
    if ('speechSynthesis' in window && window.speechSynthesis.speaking) return;
    var r = ensureRecognition();
    if (!r) { setSession(false); setStatus(lang === 'bn' ? 'ভয়েস ইনপুট নেই — লিখে জানান' : 'No voice input here — please type'); return; }
    try { r.start(); setListening(true); }
    catch (e) { /* InvalidStateError = already running; do not loop */ if (listening) return; }
  }
  function stopListening() { /* full stop: ends the session */
    setSession(false);
    clearTimeout(restartTimer); clearTimeout(finalTimer); finalBuffer = '';
    if (recog && listening) { intentionalStop = true; try { recog.stop(); } catch (e) {} }
    setListening(false); setStatus('');
  }
  function setStatus(t) { if (statusEl) statusEl.textContent = t || ''; }
  function setVoiceStatus(t, kind) {
    if (voiceStatusEl) {
      voiceStatusEl.textContent = t || '';
      voiceStatusEl.className = 'va-voice-status' + (kind ? ' va-voice-' + kind : '');
    }
    if (window.console && console.info) console.info('[Roni Voice]', t);
  }
  function setListening(on) {
    listening = on;
    if (micBtn) { micBtn.classList.toggle('listening', on); micBtn.setAttribute('aria-pressed', on ? 'true' : 'false'); }
    setStatus(on ? statusText('listening') : (speaking ? statusText('speaking') : (sessionActive ? statusText('ready') : '')));
    if (on) setVoiceState('listening'); else updateReticle();
  }
  function updateReticle() {
    if (!btn) return;
    btn.classList.toggle('va-listening', listening);
    btn.classList.toggle('va-speaking', speaking);
    btn.classList.toggle('va-live', opened && sessionActive);
    if (micBtn) micBtn.classList.toggle('speaking', speaking);
  }
  function updateLoopBtn() {
    if (micBtn) {
      micBtn.classList.toggle('on', voiceMode);
      micBtn.setAttribute('aria-pressed', voiceMode ? 'true' : 'false');
      micBtn.title = voiceMode ? 'Voice mode on — tap to stop' : 'Start voice mode';
    }
    updateReticle();
  }

  function setLang(next, greet) {
    lang = next === 'bn' ? 'bn' : 'en';
    Object.keys(langBtns).forEach(function (k) {
      langBtns[k].classList.toggle('on', k === lang);
      langBtns[k].setAttribute('aria-pressed', k === lang ? 'true' : 'false');
    });
    input.placeholder = lang === 'bn' ? 'মেসেজ লিখুন…' : 'Message Roni’s assistant…';
    renderChips();
    if (greet) { /* language switch only — greeting is shown once, never repeated */
      if (recog && listening) { intentionalStop = true; try { recog.abort(); } catch (e) {} listening = false; }
      recog = null; recogLang = null; /* language change: one fresh instance */
      if (voiceMode && sessionActive) resumeListening();
    }
  }
  function renderChips() {
    var box = panel.querySelector('.va-chips');
    box.innerHTML = '';
    CHIPS[lang].forEach(function (c) {
      var b = el('button', 'va-chip', c);
      b.type = 'button';
      b.addEventListener('click', function () { ask(c); });
      box.appendChild(b);
    });
    /* Manual WhatsApp handoff chip — a link the visitor taps, not an answer */
    var wa = el('a', 'va-chip va-chip-wa', 'WhatsApp');
    wa.href = waLink(lang === 'bn' ? 'আসসালামু আলাইকুম রনি।' : 'Hello Roni.');
    wa.target = '_blank'; wa.rel = 'noopener';
    box.appendChild(wa);
  }

  function build() {
    btn = el('button', 'va-float va-reticle');
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Talk to Roni’s voice assistant');
    btn.setAttribute('aria-haspopup', 'dialog');
    btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML =
      '<span class="va-ring va-ring1" aria-hidden="true"></span>' +
      '<span class="va-ring va-ring2" aria-hidden="true"></span>' +
      '<span class="va-corner va-c-tl" aria-hidden="true"></span><span class="va-corner va-c-tr" aria-hidden="true"></span>' +
      '<span class="va-corner va-c-bl" aria-hidden="true"></span><span class="va-corner va-c-br" aria-hidden="true"></span>' +
      '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v5a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2z"/></svg>' +
      '<span class="va-float-label">Talk to me</span>';
    /* Mouse-follow glow */
    btn.addEventListener('pointermove', function (ev) {
      var r = btn.getBoundingClientRect();
      btn.style.setProperty('--mx', ((ev.clientX - r.left) / r.width * 100) + '%');
      btn.style.setProperty('--my', ((ev.clientY - r.top) / r.height * 100) + '%');
    });

    panel = el('section', 'va-panel');
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Roni voice assistant');
    panel.hidden = true;
    var head = el('div', 'va-head');
    var avatar = el('div', 'va-avatar'); avatar.setAttribute('aria-hidden', 'true');
    avatar.innerHTML = '<img src="assets/avatar.webp" alt="" width="38" height="38" loading="eager" decoding="async">';
    head.appendChild(avatar);
    var title = el('div', 'va-title');
    title.appendChild(el('strong', null, 'Roni’s Assistant'));
    connEl = el('span', 'va-conn va-conn-unknown');
    connDot = el('i', 'va-conn-dot'); connDot.setAttribute('aria-hidden', 'true');
    connLabel = el('span', 'va-conn-label', 'Checking connection…');
    connEl.appendChild(connDot); connEl.appendChild(connLabel);
    title.appendChild(connEl);
    head.appendChild(title);
    var langBox = el('div', 'va-lang');
    langBox.setAttribute('role', 'group'); langBox.setAttribute('aria-label', 'Language');
    [['en', 'EN'], ['bn', 'বাংলা']].forEach(function (pair) {
      var b = el('button', 'va-lang-btn', pair[1]);
      b.type = 'button';
      b.addEventListener('click', function () { if (lang !== pair[0]) setLang(pair[0], true); });
      langBtns[pair[0]] = b; langBox.appendChild(b);
    });
    head.appendChild(langBox);
    var muteBtn = el('button', 'va-icon-btn');
    muteBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';
    muteBtn.type = 'button';
    muteBtn.setAttribute('aria-label', 'Mute voice replies');
    muteBtn.setAttribute('aria-pressed', 'false');
    muteBtn.addEventListener('click', function () {
      muted = !muted;
      muteBtn.classList.toggle('is-muted', muted);
      muteBtn.setAttribute('aria-pressed', muted ? 'true' : 'false');
      if (muted) { stopAudio(); speaking = false; updateReticle(); resumeListening(); }
    });
    head.appendChild(muteBtn);
    var closeBtn = el('button', 'va-icon-btn', '✕');
    closeBtn.type = 'button';
    closeBtn.setAttribute('aria-label', 'Close voice assistant');
    closeBtn.addEventListener('click', togglePanel);
    head.appendChild(closeBtn);
    panel.appendChild(head);

    connBanner = el('div', 'va-conn-banner'); connBanner.hidden = true;
    connBanner.appendChild(el('span', null, ''));
    var retryBtn = el('button', 'va-retry', 'Retry');
    retryBtn.type = 'button';
    retryBtn.addEventListener('click', function () { checkConnection(); });
    connBanner.appendChild(retryBtn);
    panel.appendChild(connBanner);

    /* ChatGPT-style voice mode: full-panel orb overlay */
    voiceOverlay = el('div', 'va-voice va-state-idle');
    voiceOverlay.hidden = true;
    orbBtn = el('button', 'va-orb');
    orbBtn.type = 'button';
    orbBtn.setAttribute('aria-label', 'Tap to stop voice mode');
    orbBtn.innerHTML = '<span class="va-orb-core va-orb-avatar" aria-hidden="true"><img src="assets/avatar.webp" alt="" width="132" height="132"></span>' +
      '<span class="va-orb-ring" aria-hidden="true"></span>';
    orbBtn.addEventListener('click', exitVoiceMode);
    voiceOverlay.appendChild(orbBtn);
    var wave = el('div', 'va-wave'); wave.setAttribute('aria-hidden', 'true');
    for (var wi = 0; wi < 9; wi++) wave.appendChild(el('i'));
    voiceOverlay.appendChild(wave);
    orbStateEl = el('p', 'va-orb-state', 'Start speaking');
    orbStateEl.setAttribute('aria-live', 'polite');
    voiceOverlay.appendChild(orbStateEl);
    orbTranscriptEl = el('p', 'va-orb-transcript', '');
    voiceOverlay.appendChild(orbTranscriptEl);
    var voiceHint = el('p', 'va-orb-hint', 'Tap the orb to stop · বাংলা / English — just speak');
    voiceOverlay.appendChild(voiceHint);
    var exitBtn = el('button', 'va-voice-exit', '✕ End voice');
    exitBtn.type = 'button';
    exitBtn.addEventListener('click', exitVoiceMode);
    voiceOverlay.appendChild(exitBtn);
    panel.appendChild(voiceOverlay);

    log = el('div', 'va-log'); log.setAttribute('aria-live', 'polite');
    panel.appendChild(log);
    panel.appendChild(el('div', 'va-chips'));
    statusEl = el('p', 'va-status'); statusEl.setAttribute('aria-live', 'polite');
    panel.appendChild(statusEl);
    voiceStatusEl = el('p', 'va-voice-status', 'Natural voice: Aoede · Gemini');
    voiceStatusEl.setAttribute('aria-live', 'polite');
    panel.appendChild(voiceStatusEl);

    var form = el('form', 'va-form');
    micBtn = el('button', 'va-mic va-reticle-sm');
    micBtn.type = 'button';
    micBtn.setAttribute('aria-label', 'Start voice mode');
    micBtn.setAttribute('aria-pressed', 'false');
    micBtn.innerHTML = '<span class="va-ring va-ring1" aria-hidden="true"></span>' +
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v5a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2z"/></svg>';
    micBtn.addEventListener('click', function () {
      if (voiceMode) exitVoiceMode(); else enterVoiceMode();
    });
    form.appendChild(micBtn);
    input = el('input', 'va-input');
    input.type = 'text'; input.autocomplete = 'off';
    input.setAttribute('aria-label', 'Your question');
    form.appendChild(input);
    var send = el('button', 'va-send', '↑');
    send.type = 'submit'; send.setAttribute('aria-label', 'Send question');
    form.appendChild(send);
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var t = input.value; input.value = '';
      ask(t);
    });
    panel.appendChild(form);

    document.body.appendChild(btn);
    document.body.appendChild(panel);
    btn.addEventListener('click', togglePanel);
    document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && opened) togglePanel(); });
    setLang('en', false);
    updateLoopBtn();
    /* Prewarm backend + greeting audio so first reply feels instant */
    if (window.requestIdleCallback) requestIdleCallback(prewarm, { timeout: 2500 }); else setTimeout(prewarm, 1200);
    btn.addEventListener('pointerenter', prewarm, { once: true });
    btn.addEventListener('focus', prewarm, { once: true });
  }

  function enterVoiceMode() {
    voiceMode = true;
    panel.classList.add('va-voice-on');
    voiceOverlay.hidden = false;
    errStreak = 0; setSession(true); updateLoopBtn();
    setVoiceState('listening');
    if (!greeted) { /* greeting once only (chat open normally shows it) */
      greeted = true;
      addMsg(GREET[lang], 'bot');
      speak(GREET[lang]); /* then auto-listen */
      if (muted) resumeListening();
    } else startListening();
  }
  function exitVoiceMode() {
    voiceMode = false;
    panel.classList.remove('va-voice-on');
    voiceOverlay.hidden = true;
    stopAudio(); speaking = false; processing = false;
    stopListening(); setVoiceState('idle'); updateLoopBtn();
    setStatus('');
    if (input) input.focus();
  }
  function togglePanel() {
    opened = !opened;
    panel.hidden = !opened;
    document.body.classList.toggle('va-open', opened);
    btn.setAttribute('aria-expanded', opened ? 'true' : 'false');
    if (opened) {
      /* Chat first, like ChatGPT: type normally, mic starts voice mode. */
      checkConnection();
      if (!greeted) { greeted = true; addMsg(GREET[lang], 'bot'); }
      input.focus();
    } else {
      if (voiceMode) exitVoiceMode();
      stopAudio(); speaking = false; processing = false;
      stopListening();
      btn.focus();
    }
    updateReticle();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
  window.RoniVoiceAgent = {
    ask: ask, askLLM: askLLM, detectLang: detectLang, detectEmotion: detectEmotion, langCommand: langCommand,
    history: function () { return history.slice(); },
    stats: function () { return stats; },
    setLang: function (l) { setLang(l, false); },
    context: function () { return { lang: lang, emotion: ctx.emotion, clientName: ctx.clientName, turns: ctx.turns, continuous: sessionActive, sessionActive: sessionActive, speaking: speaking, listening: listening, voiceMode: voiceMode, voiceState: voiceState, connState: connState, processing: processing }; },
    checkConnection: checkConnection, enterVoiceMode: enterVoiceMode, exitVoiceMode: exitVoiceMode
  };
})();
