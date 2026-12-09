
(function(){
  var CFG = {"nabd": {"scene": "pulse", "lines": ["كل ما الأغنية تبدأ، برجع ليكي من أول سطر", "صوتك في ودني وأنا سايق في الزحمة", "لو الدنيا غيّمت، أنا عندي صوتك شمس", "مش محتاج أغنية، محتاج أشوفك بتسمعيها", "في كل لحن حاجة منك، وفي كل سكتة حاجة عليكي", "أنا بحفظ الأغاني لأنها بتفكرني بيكي"], "lineBeats": 4, "palette": {"bg": "#0a0708", "accent": "#ffb26b", "glow": "#ff7a45", "ink": "#fff7ee"}, "name": "نبض", "tag": "صورتك بتتنفس مع ضربات الأغنية", "n": 1}, "kalimat": {"scene": "karaoke", "lines": ["أنا بحفظ الأغاني لأنها بتفكرني بيكي", "الليل بيطول، والأغنية بتحلّي الوحدة", "كل ضربة في الموسيقى اسمها في دمي", "بسمعها وأنا مشغول، وبفتكرك وأنا فاضي", "الصورة ثابتة، واللي جواها بيدور", "لو تسأليني بحب إيه، هقول اسمع الأول"], "lineBeats": 3, "palette": {"bg": "#0b0a0c", "accent": "#ffd9a0", "glow": "#ff6b6b", "ink": "#fff"}, "name": "كلمات على الصورة", "tag": "سطر ورا سطر فوق صورتك، والتقدّم بيتحرك مع الأغنية", "n": 2}, "matar": {"scene": "rain", "lines": ["لو تسأليني بحب إيه، هقول اسمع الأول", "في وسط الضلمة، صوتك هو النور اللي فاضل", "غنية واحدة تكفي ترجعني سنة لورا", "وأنا بسمع، بحس إن إيدك في إيدي", "مافيش كلام أقوله، خلي الأغنية تقوله", "بتضحكي على نغمة، وأنا بضحك على حالي"], "lineBeats": 4, "palette": {"bg": "#070a10", "accent": "#9ec7ff", "glow": "#6ba8ff", "ink": "#eaf3ff"}, "name": "مطر على الوش", "tag": "المطر بيسرع مع إيقاع الأغنية", "n": 3}, "ghubar": {"scene": "dust", "lines": ["بتضحكي على نغمة، وأنا بضحك على حالي", "حبيبي في كل مرة بسمعها كأنها أول مرة", "لو الأغنية طالت، أنا مستني لآخرها", "كل ما أسمعها، أرجع أشوف وشك زي ما هو", "في نغمة واحدة شوفت عمر كامل", "قلبي بيدق على نفس الإيقاع"], "lineBeats": 5, "palette": {"bg": "#0a0806", "accent": "#ffd9a0", "glow": "#ffc46b", "ink": "#fff8ec"}, "name": "غبار في الضوء", "tag": "غبار متطاير على شكل صورة", "n": 4}, "film8": {"scene": "film", "lines": ["قلبي بيدق على نفس الإيقاع", "سيبك من الكلام، اسمعي النغمة وبس", "أنا مش بغني، أنا بس بفتكرك بصوت عالي", "خدت الأغنية معايا في كل مكان", "لو الدنيا سكتت، أنا لسه سامعك", "كل لحن له ذكرى، وكل ذكرى ليكي"], "lineBeats": 4, "palette": {"bg": "#0c0a07", "accent": "#e8c9a0", "glow": "#d9a066", "ink": "#f7ecd9"}, "name": "فيلم ٨ مللي", "tag": "صورة بتترعش زي فيلم قديم", "n": 5}, "maraya": {"scene": "shards", "lines": ["كل لحن له ذكرى، وكل ذكرى ليكي", "مفيش حاجة تفضل زي أول مرة سمعتها", "بحبك في السكتة اللي بين الكلمتين", "صورتك معلقة في ودني مش على الحيطة", "أنا بعيد، بس الأغنية بتقرّب", "في كل مرة بسمعها، بقول كلمة جديدة"], "lineBeats": 4, "palette": {"bg": "#05090d", "accent": "#b8e6ff", "glow": "#6bd0ff", "ink": "#eaf8ff"}, "name": "مرايا مكسورة", "tag": "صورتك متقطعة وبترجع تتلم مع الأغنية", "n": 6}, "qitar": {"scene": "train", "lines": ["في كل مرة بسمعها، بقول كلمة جديدة", "النغمة بتخلص وأنا لسه عندك", "كل ما الليل يهدى، الصوت يعلى", "لو تسمعي زي ما أنا سامع، هتفهمي", "بسمعها بالليل وبفتح الشباك على الفاضي", "ضيّ صوتك أحسن من ضيّ الشارع"], "lineBeats": 4, "palette": {"bg": "#07080c", "accent": "#ffb27a", "glow": "#ff7a45", "ink": "#fff4e8"}, "name": "قطار الليل", "tag": "أنوار الشارع بتجري ورا شباك القطر", "n": 7}, "shamaa": {"scene": "candle", "lines": ["ضيّ صوتك أحسن من ضيّ الشارع", "أنا واخد الأغنية زي ما هي، ومن غير تفسير", "في كل ضربة باص، قلبي بيقول اسمك", "مافيش أغنية تعبر، بس كلهم بيحاولوا", "خلي الأغنية تشتغل، وأنا هكمل حكايتي", "كل ما الأغنية تبدأ، برجع ليكي من أول سطر"], "lineBeats": 5, "palette": {"bg": "#0a0705", "accent": "#ffcf8a", "glow": "#ff9a3c", "ink": "#fff2dc"}, "name": "شمعة", "tag": "صورة بتنوّر بشمعة بترقص مع الأغنية", "n": 8}, "neon": {"scene": "neon", "lines": ["كل ما الأغنية تبدأ، برجع ليكي من أول سطر", "صوتك في ودني وأنا سايق في الزحمة", "لو الدنيا غيّمت، أنا عندي صوتك شمس", "مش محتاج أغنية، محتاج أشوفك بتسمعيها", "في كل لحن حاجة منك، وفي كل سكتة حاجة عليكي", "أنا بحفظ الأغاني لأنها بتفكرني بيكي"], "lineBeats": 4, "palette": {"bg": "#0a0509", "accent": "#ff5c8a", "glow": "#ff2d6b", "ink": "#ffe9f0"}, "name": "قلب نيون", "tag": "قلب مرسوم بالصوت حوالين صورتك", "n": 9}, "call": {"scene": "call", "lines": ["أنا بحفظ الأغاني لأنها بتفكرني بيكي", "الليل بيطول، والأغنية بتحلّي الوحدة", "كل ضربة في الموسيقى اسمها في دمي", "بسمعها وأنا مشغول، وبفتكرك وأنا فاضي", "الصورة ثابتة، واللي جواها بيدور", "لو تسأليني بحب إيه، هقول اسمع الأول"], "lineBeats": 4, "palette": {"bg": "#050c09", "accent": "#7ef0c0", "glow": "#3ddc97", "ink": "#e8fff6"}, "name": "مكالمة فايتة", "tag": "رنة بتدق على طول الأغنية", "n": 10}, "message": {"scene": "chat", "lines": ["لو تسأليني بحب إيه، هقول اسمع الأول", "في وسط الضلمة، صوتك هو النور اللي فاضل", "غنية واحدة تكفي ترجعني سنة لورا", "وأنا بسمع، بحس إن إيدك في إيدي", "مافيش كلام أقوله، خلي الأغنية تقوله", "بتضحكي على نغمة، وأنا بضحك على حالي"], "lineBeats": 4, "palette": {"bg": "#070a0f", "accent": "#8fd3ff", "glow": "#4aa8ff", "ink": "#ffffff"}, "name": "رسالة لسه مقروتش", "tag": "الكلام بيظهر في فقاعة زي رسالة", "n": 11}, "fenjan": {"scene": "coffee", "lines": ["بتضحكي على نغمة، وأنا بضحك على حالي", "حبيبي في كل مرة بسمعها كأنها أول مرة", "لو الأغنية طالت، أنا مستني لآخرها", "كل ما أسمعها، أرجع أشوف وشك زي ما هو", "في نغمة واحدة شوفت عمر كامل", "قلبي بيدق على نفس الإيقاع"], "lineBeats": 5, "palette": {"bg": "#0d0906", "accent": "#d9a066", "glow": "#b07a45", "ink": "#f3e6d8"}, "name": "فنجان بارد", "tag": "صورتك بتنعكس على وش الفنجان", "n": 12}, "zill": {"scene": "shadow", "lines": ["قلبي بيدق على نفس الإيقاع", "سيبك من الكلام، اسمعي النغمة وبس", "أنا مش بغني، أنا بس بفتكرك بصوت عالي", "خدت الأغنية معايا في كل مكان", "لو الدنيا سكتت، أنا لسه سامعك", "كل لحن له ذكرى، وكل ذكرى ليكي"], "lineBeats": 4, "palette": {"bg": "#08060d", "accent": "#c9b6ff", "glow": "#8a6bff", "ink": "#f0ebff"}, "name": "ظل على الحيطة", "tag": "ظلّك بيرقص على الحيطة", "n": 13}, "shabak": {"scene": "glass", "lines": ["كل لحن له ذكرى، وكل ذكرى ليكي", "مفيش حاجة تفضل زي أول مرة سمعتها", "بحبك في السكتة اللي بين الكلمتين", "صورتك معلقة في ودني مش على الحيطة", "أنا بعيد، بس الأغنية بتقرّب", "في كل مرة بسمعها، بقول كلمة جديدة"], "lineBeats": 5, "palette": {"bg": "#060b12", "accent": "#a8d8ff", "glow": "#6bb8ff", "ink": "#eaf6ff"}, "name": "شباك مالح", "tag": "قطرات على الإزاز وصورتك من وراها", "n": 14}, "nogoom": {"scene": "stars", "lines": ["في كل مرة بسمعها، بقول كلمة جديدة", "النغمة بتخلص وأنا لسه عندك", "كل ما الليل يهدى، الصوت يعلى", "لو تسمعي زي ما أنا سامع، هتفهمي", "بسمعها بالليل وبفتح الشباك على الفاضي", "ضيّ صوتك أحسن من ضيّ الشارع"], "lineBeats": 4, "palette": {"bg": "#05060c", "accent": "#ffe9a8", "glow": "#ffd166", "ink": "#fff9e6"}, "name": "نجوم", "tag": "صورتك في قلب نجمة", "n": 15}, "waraq": {"scene": "letters", "lines": ["ضيّ صوتك أحسن من ضيّ الشارع", "أنا واخد الأغنية زي ما هي، ومن غير تفسير", "في كل ضربة باص، قلبي بيقول اسمك", "مافيش أغنية تعبر، بس كلهم بيحاولوا", "خلي الأغنية تشتغل، وأنا هكمل حكايتي", "كل ما الأغنية تبدأ، برجع ليكي من أول سطر"], "lineBeats": 4, "palette": {"bg": "#17110b", "accent": "#b07a45", "glow": "#d9a066", "ink": "#2a2118", "paper": "#f6efe2"}, "name": "ورق", "tag": "ورقة رسالة بتترفع مع كل كوبليه", "n": 16}, "profile": {"scene": "profile", "lines": ["كل ما الأغنية تبدأ، برجع ليكي من أول سطر", "صوتك في ودني وأنا سايق في الزحمة", "لو الدنيا غيّمت، أنا عندي صوتك شمس", "مش محتاج أغنية، محتاج أشوفك بتسمعيها", "في كل لحن حاجة منك، وفي كل سكتة حاجة عليكي", "أنا بحفظ الأغاني لأنها بتفكرني بيكي"], "lineBeats": 3, "palette": {"bg": "#0a0b10", "accent": "#ff8fb1", "glow": "#ff5c8a", "ink": "#fff", "panel": "#171a21"}, "name": "بروفايل", "tag": "بروفايل بيحكي إنه بيسمع دلوقتي", "n": 17}, "raml": {"scene": "sand", "lines": ["أنا بحفظ الأغاني لأنها بتفكرني بيكي", "الليل بيطول، والأغنية بتحلّي الوحدة", "كل ضربة في الموسيقى اسمها في دمي", "بسمعها وأنا مشغول، وبفتكرك وأنا فاضي", "الصورة ثابتة، واللي جواها بيدور", "لو تسأليني بحب إيه، هقول اسمع الأول"], "lineBeats": 5, "palette": {"bg": "#0b0906", "accent": "#e8c9a0", "glow": "#d9a066", "ink": "#f7ecd9"}, "name": "ساعة رملية", "tag": "الرمل بينزل على إيقاع الأغنية", "n": 18}, "piano": {"scene": "piano", "lines": ["لو تسأليني بحب إيه، هقول اسمع الأول", "في وسط الضلمة، صوتك هو النور اللي فاضل", "غنية واحدة تكفي ترجعني سنة لورا", "وأنا بسمع، بحس إن إيدك في إيدي", "مافيش كلام أقوله، خلي الأغنية تقوله", "بتضحكي على نغمة، وأنا بضحك على حالي"], "lineBeats": 4, "palette": {"bg": "#08070a", "accent": "#ffd166", "glow": "#ffb347", "ink": "#fff8e6"}, "name": "بيانو", "tag": "مفاتيح بتنوّر مع نغمات الأغنية", "n": 19}, "ostwana": {"scene": "vinyl", "lines": ["بتضحكي على نغمة، وأنا بضحك على حالي", "حبيبي في كل مرة بسمعها كأنها أول مرة", "لو الأغنية طالت، أنا مستني لآخرها", "كل ما أسمعها، أرجع أشوف وشك زي ما هو", "في نغمة واحدة شوفت عمر كامل", "قلبي بيدق على نفس الإيقاع"], "lineBeats": 4, "palette": {"bg": "#08080a", "accent": "#ff9a76", "glow": "#ff6b45", "ink": "#fff2ea"}, "name": "أسطوانة", "tag": "أسطوانة بتلف وصورتك في نصها", "n": 20}}, PHOTO = "data:image/jpeg;base64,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";
  var slug = (location.hash || '').replace('#','') || Object.keys(CFG)[0];
  if (!CFG[slug]) slug = Object.keys(CFG)[0];
  var c = CFG[slug];
  document.title = c.name + ' — عامر كريم';
  var p = c.palette;
  document.body.style.background = p.bg;
  document.body.style.color = p.ink || '#fff';
  document.documentElement.style.setProperty('--accent', p.accent);
  var html = ''
   + '<canvas id="bg"></canvas>'
   + '<div class="hud"><div class="ttl">'+c.name+'</div><div class="sub">'+c.tag+'</div></div>'
   + '<div class="mid"><div id="lyric" class="lyric in">'+c.lines[0]+'</div><div id="line" class="line">01 / '+c.lines.length+'</div></div>'
   + '<div class="credit">Amer Karim</div>'
   + '<div class="bar"><button id="play" class="btn">شغّل</button>'
   + '<label class="btn ghost" for="file">اختار أغنية</label>'
   + '<input id="file" type="file" accept="audio/*" hidden>'
   + '<div id="trackname" class="tn">من غير أغنية</div></div>'
   + '<a class="home" href="./">كل المواقع</a>';
  var d = document.createElement('div'); d.innerHTML = html;
  while (d.firstChild) document.body.appendChild(d.firstChild);
  window.CONCEPT = {scene:c.scene, lines:c.lines, lineBeats:c.lineBeats, palette:c.palette};
  window.PHOTO = PHOTO;
})();

/* Amer Karim - romantic music pages engine */
(function(){
  var CFG = window.CONCEPT, PHOTO = window.PHOTO;
  var cvs = document.getElementById('bg'), ctx = cvs.getContext('2d');
  var W = 0, H = 0, DPR = Math.min(window.devicePixelRatio || 1, 2);
  var img = new Image(); var imgReady = false; img.onload = function(){ imgReady = true; makeSample(); };
  img.src = PHOTO;
  var sample = null;
  function makeSample(){
    var s = document.createElement('canvas'); s.width = 48; s.height = 48;
    var c = s.getContext('2d'); c.drawImage(img, 0, 0, 48, 48);
    sample = c.getImageData(0, 0, 48, 48).data;
  }
  function resize(){
    W = window.innerWidth; H = window.innerHeight;
    cvs.width = Math.floor(W * DPR); cvs.height = Math.floor(H * DPR);
    cvs.style.width = W + 'px'; cvs.style.height = H + 'px';
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  window.addEventListener('resize', resize); resize();

  /* ---------- audio ---------- */
  var ac = null, analyser = null, freq = null, audioEl = null, srcNode = null;
  var A = { bass: 0, mid: 0, treble: 0, energy: 0, beat: 0, beatAge: 9, bpm: 0, playing: false, t: 0 };
  var hist = [], lastBeat = 0, beatTimes = [];
  function ensureCtx(){
    if (ac) return ac;
    ac = new (window.AudioContext || window.webkitAudioContext)();
    analyser = ac.createAnalyser(); analyser.fftSize = 1024; analyser.smoothingTimeConstant = 0.75;
    freq = new Uint8Array(analyser.frequencyBinCount);
    return ac;
  }
  function playUrl(url){
    ensureCtx(); if (ac.state === 'suspended') ac.resume();
    if (audioEl) { try { audioEl.pause(); } catch(e){} }
    audioEl = new Audio(); audioEl.crossOrigin = 'anonymous'; audioEl.loop = true; audioEl.src = url;
    try { if (!srcNode) { srcNode = ac.createMediaElementSource(audioEl); srcNode.connect(analyser); analyser.connect(ac.destination); } } catch(e){}
    audioEl.play().then(function(){ A.playing = true; document.body.classList.add('playing'); }).catch(function(){ A.playing = false; });
    audioEl.addEventListener('playing', function(){ A.playing = true; document.body.classList.add('playing'); });
    audioEl.addEventListener('pause', function(){ A.playing = false; document.body.classList.remove('playing'); });
  }
  function playFile(file){
    var url = URL.createObjectURL(file); playUrl(url);
    var n = document.getElementById('trackname'); if (n) n.textContent = file.name.replace(/\.[a-z0-9]+$/i, '');
  }
  function analyse(dt){
    A.t += dt;
    var bass = 0, mid = 0, tre = 0;
    if (analyser && A.playing) {
      analyser.getByteFrequencyData(freq);
      var i; for (i = 1; i < 9; i++) bass += freq[i]; bass /= 8 * 255;
      for (i = 9; i < 60; i++) mid += freq[i]; mid /= 51 * 255;
      for (i = 60; i < 200; i++) tre += freq[i]; tre /= 140 * 255;
    } else {
      /* ambient: a slow breathing pulse so the page is alive before a song is chosen */
      var s = Math.sin(A.t * 1.05), s2 = Math.sin(A.t * 0.37);
      bass = 0.26 + 0.16 * Math.max(0, s) + 0.05 * s2;
      mid = 0.18 + 0.10 * Math.max(0, Math.sin(A.t * 0.71));
      tre = 0.12 + 0.08 * Math.max(0, Math.sin(A.t * 1.9));
    }
    A.bass += (bass - A.bass) * 0.35;
    A.mid += (mid - A.mid) * 0.30;
    A.treble += (tre - A.treble) * 0.45;
    A.energy = A.bass * 0.6 + A.mid * 0.3 + A.treble * 0.1;
    hist.push(A.bass); if (hist.length > 45) hist.shift();
    var avg = hist.reduce(function(a, b){ return a + b; }, 0) / hist.length;
    var now = performance.now();
    A.beatAge += dt;
    if (A.bass > avg * 1.22 && A.bass > 0.18 && now - lastBeat > 220) {
      lastBeat = now; A.beatAge = 0; A.beat = 1; beatTimes.push(now);
      if (beatTimes.length > 9) beatTimes.shift();
      if (beatTimes.length > 2) {
        var span = (beatTimes[beatTimes.length - 1] - beatTimes[0]) / (beatTimes.length - 1);
        var bpm = 60000 / span; if (bpm > 40 && bpm < 200) A.bpm = A.bpm ? A.bpm * 0.8 + bpm * 0.2 : bpm;
      }
      onBeat();
    } else { A.beat = 0; }
    A.beat *= 0.86;
    if (!A.bpm) A.bpm = A.playing ? 0 : 66;
  }

  /* ---------- lyrics ---------- */
  var lyricEl = document.getElementById('lyric'), lineEl = document.getElementById('line'), lines = CFG.lines, li = 0, beatCount = 0;
  var lineBeats = CFG.lineBeats || 4;
  function onBeat(){
    beatCount++;
    if (beatCount % lineBeats === 0 && lyricEl) {
      li = (li + 1) % lines.length;
      lyricEl.classList.remove('in'); void lyricEl.offsetWidth;
      lyricEl.textContent = lines[li]; lyricEl.classList.add('in');
      if (lineEl) lineEl.textContent = String(li + 1).padStart(2, '0') + ' / ' + String(lines.length).padStart(2, '0');
    }
  }

  /* ---------- helpers ---------- */
  function cover(c, w, h, scale, ox, oy){
    if (!imgReady) return;
    var r = Math.max(w / img.width, h / img.height) * (scale || 1);
    var dw = img.width * r, dh = img.height * r;
    c.drawImage(img, (w - dw) / 2 + (ox || 0), (h - dh) / 2 + (oy || 0), dw, dh);
  }
  function fit(c, x, y, w, h){
    if (!imgReady) return;
    var r = Math.min(w / img.width, h / img.height);
    var dw = img.width * r, dh = img.height * r;
    c.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
  }
  function portrait(c, cx, cy, r, zoom){
    if (!imgReady) return;
    var k = Math.min((2*r)/img.width, (2*r)/img.height) * (zoom || 1);
    var dw = img.width*k, dh = img.height*k;
    c.drawImage(img, cx-dw/2, cy-dh/2, dw, dh);
  }
  function hexA(hex, a){
    var n = parseInt(hex.slice(1), 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    return 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')';
  }
  function rnd(a, b){ return a + Math.random() * (b - a); }
  var P = CFG.palette;

  /* particles pool */
  var parts = [];
  function initParts(n, fn){ parts = []; for (var i = 0; i < n; i++) parts.push(fn(i)); }

  /* ---------- scenes ---------- */
  var scenes = {};

  scenes.pulse = function(t){
    ctx.fillStyle = P.bg; ctx.fillRect(0, 0, W, H);
    var g = ctx.createRadialGradient(W/2, H/2, 10, W/2, H/2, Math.max(W,H)*0.75);
    g.addColorStop(0, hexA(P.glow, 0.20 + A.bass * 0.45)); g.addColorStop(1, hexA(P.bg, 0));
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (var i = 0; i < 3; i++){
      var age = A.beatAge + i * 0.35;
      if (age < 1.4){
        ctx.beginPath(); ctx.arc(W/2, H*0.46, Math.min(W,H)*0.28 + age*Math.min(W,H)*0.55, 0, 7);
        ctx.strokeStyle = hexA(P.accent, 0.30 * (1 - age/1.4)); ctx.lineWidth = 2; ctx.stroke();
      }
    }
    var sc = 1 + A.bass * 0.07;
    ctx.save(); ctx.translate(W/2, H*0.46); ctx.scale(sc, sc); ctx.translate(-W/2, -H*0.46);
    ctx.save(); ctx.beginPath();
    var r = Math.min(W*0.34, H*0.30); ctx.arc(W/2, H*0.46, r, 0, 7); ctx.clip();
    portrait(ctx, W/2, H*0.46, r, 1.0); ctx.restore();
    ctx.restore();
    ctx.beginPath(); ctx.arc(W/2, H*0.46, Math.min(W*0.34, H*0.30) * sc, 0, 7);
    ctx.strokeStyle = hexA(P.accent, 0.55 + A.treble * 0.4); ctx.lineWidth = 1.5; ctx.stroke();
  };

  scenes.karaoke = function(t){
    ctx.fillStyle = P.bg; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.globalAlpha = 0.55 + A.bass * 0.25;
    ctx.filter = 'saturate(0.7) contrast(1.05)'; cover(ctx, W, H, 1.06 + A.bass*0.03); ctx.filter = 'none'; ctx.restore();
    var g = ctx.createLinearGradient(0, H*0.45, 0, H);
    g.addColorStop(0, hexA(P.bg, 0)); g.addColorStop(1, hexA(P.bg, 0.92));
    ctx.fillStyle = g; ctx.fillRect(0, H*0.45, W, H*0.55);
    /* progress bar of the song */
    var prog = Math.min(1, (A.t % 240) / 240);
    ctx.fillStyle = hexA(P.accent, 0.85); ctx.fillRect(0, H - 4, W * prog, 4);
  };

  scenes.rain = function(t){
    ctx.fillStyle = P.bg; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.globalAlpha = 0.42; ctx.filter = 'blur(1.5px) brightness(0.8)'; cover(ctx, W, H, 1.12); ctx.filter = 'none'; ctx.restore();
    if (!parts.length) initParts(120, function(){ return { x: Math.random()*W, y: Math.random()*H, v: rnd(0.6,1.4), l: rnd(10,26) }; });
    var speed = 6 + (A.bpm ? (A.bpm / 60) * 9 : 6) + A.energy * 16;
    ctx.strokeStyle = hexA(P.accent, 0.55); ctx.lineWidth = 1.2;
    for (var i = 0; i < parts.length; i++){
      var p = parts[i]; p.y += p.v * speed * 0.06; if (p.y > H){ p.y = -20; p.x = Math.random()*W; }
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - 1.5, p.y + p.l); ctx.stroke();
    }
    if (A.beatAge < 0.9){
      for (var k = 0; k < 3; k++){
        ctx.beginPath(); ctx.arc(W*(0.2+k*0.3), H*(0.55+k*0.1), A.beatAge*160, 0, 7);
        ctx.strokeStyle = hexA(P.glow, 0.25*(1-A.beatAge/0.9)); ctx.stroke();
      }
    }
  };

  scenes.dust = function(t){
    ctx.fillStyle = P.bg; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.globalAlpha = 0.28; cover(ctx, W, H, 1.05); ctx.restore();
    if (!parts.length && sample){
      var arr = [];
      for (var i = 0; i < 900; i++){
        var x = Math.random()*48|0, y = Math.random()*48|0, idx = (y*48+x)*4;
        var lum = (sample[idx] + sample[idx+1] + sample[idx+2]) / 3;
        if (lum > 110) arr.push({ x: Math.random()*W, y: Math.random()*H, r: rnd(0.6, 2.2), vx: rnd(-0.4,0.4), vy: rnd(-0.5,0.1), ph: Math.random()*6 });
      }
      parts = arr.slice(0, 260);
    }
    for (var i = 0; i < parts.length; i++){
      var p = parts[i];
      p.x += p.vx + Math.sin(t*0.6 + p.ph) * (0.4 + A.mid*2.4);
      p.y += p.vy - A.bass*0.7;
      if (p.y < -10){ p.y = H + 10; p.x = Math.random()*W; }
      if (p.x < -10) p.x = W + 10; if (p.x > W + 10) p.x = -10;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (1 + A.beat*1.4), 0, 7);
      ctx.fillStyle = hexA(P.accent, 0.25 + A.treble*0.6); ctx.fill();
    }
  };

  scenes.film = function(t){
    ctx.fillStyle = P.bg; ctx.fillRect(0, 0, W, H);
    var jx = A.beat * rnd(-3,3), jy = A.beat * rnd(-3,3);
    ctx.save(); ctx.globalAlpha = 0.9; ctx.filter = 'sepia(0.35) contrast(1.15) brightness(' + (0.85 + A.bass*0.25) + ')';
    cover(ctx, W, H, 1.08, jx, jy); ctx.filter = 'none'; ctx.restore();
    /* grain */
    for (var i = 0; i < 700; i++){
      var a = Math.random() * (0.05 + A.treble * 0.25);
      ctx.fillStyle = 'rgba(255,255,255,' + a + ')';
      ctx.fillRect(Math.random()*W, Math.random()*H, 1.4, 1.4);
    }
    /* scratches */
    if (A.beatAge < 0.5){
      ctx.strokeStyle = 'rgba(255,255,255,' + (0.5*(1-A.beatAge/0.5)) + ')'; ctx.lineWidth = 1;
      var sx = Math.random()*W; ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx + rnd(-8,8), H); ctx.stroke();
    }
    var v = ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*0.25,W/2,H/2,Math.max(W,H)*0.75);
    v.addColorStop(0,'rgba(0,0,0,0)'); v.addColorStop(1,'rgba(0,0,0,0.75)');
    ctx.fillStyle = v; ctx.fillRect(0,0,W,H);
    /* film gate */
    ctx.fillStyle = 'rgba(0,0,0,0.9)';
    ctx.fillRect(0,0,W,H*0.045); ctx.fillRect(0,H*0.955,W,H*0.045);
  };

  scenes.shards = function(t){
    ctx.fillStyle = P.bg; ctx.fillRect(0, 0, W, H);
    if (!parts.length){
      var cols = 5, rows = 6, cw = W/cols, ch = H/rows;
      for (var y = 0; y < rows; y++) for (var x = 0; x < cols; x++){
        parts.push({ x: x*cw, y: y*ch, w: cw, h: ch, ox: 0, oy: 0, rot: 0 });
      }
    }
    var push = A.bass * 46 + A.beat * 26;
    for (var i = 0; i < parts.length; i++){
      var p = parts[i];
      var cx = p.x + p.w/2 - W/2, cy = p.y + p.h/2 - H/2;
      var d = Math.hypot(cx, cy) || 1;
      p.ox += ((cx/d) * push - p.ox) * 0.12;
      p.oy += ((cy/d) * push - p.oy) * 0.12;
      ctx.save();
      ctx.beginPath(); ctx.rect(p.x, p.y, p.w, p.h); ctx.clip();
      ctx.translate(p.ox, p.oy);
      cover(ctx, W, H, 1.05);
      ctx.restore();
      ctx.strokeStyle = hexA(P.accent, 0.20); ctx.strokeRect(p.x + p.ox, p.y + p.oy, p.w, p.h);
    }
  };

  scenes.train = function(t){
    ctx.fillStyle = P.bg; ctx.fillRect(0, 0, W, H);
    var spd = 0.5 + A.energy * 6;
    for (var i = 0; i < 26; i++){
      var y = (i * 47) % H;
      var x = ((t * 60 * spd + i * 130) % (W + 300)) - 150;
      var len = 40 + (i % 5) * 60;
      var g = ctx.createLinearGradient(x, y, x + len, y);
      g.addColorStop(0, hexA(P.accent, 0)); g.addColorStop(0.5, hexA(P.accent, 0.35 + A.bass*0.4)); g.addColorStop(1, hexA(P.accent, 0));
      ctx.fillStyle = g; ctx.fillRect(x, y, len, 2 + (i%3));
    }
    var wW = Math.min(W*0.62, 420), wH = wW * 1.25, wx = (W - wW)/2, wy = (H - wH)/2 - 20;
    ctx.save();
    ctx.beginPath(); ctx.roundRect ? ctx.roundRect(wx, wy, wW, wH, 18) : ctx.rect(wx, wy, wW, wH); ctx.clip();
    ctx.filter = 'brightness(' + (0.75 + A.bass*0.4) + ')'; cover(ctx, W, H, 1.1); ctx.filter = 'none';
    ctx.fillStyle = hexA(P.bg, 0.25); ctx.fillRect(wx, wy, wW, wH);
    ctx.restore();
    ctx.strokeStyle = hexA(P.accent, 0.7); ctx.lineWidth = 6; ctx.strokeRect(wx, wy, wW, wH);
    ctx.beginPath(); ctx.moveTo(W/2, wy); ctx.lineTo(W/2, wy + wH);
    ctx.moveTo(wx, wy + wH/2); ctx.lineTo(wx + wW, wy + wH/2); ctx.stroke();
  };

  scenes.candle = function(t){
    ctx.fillStyle = P.bg; ctx.fillRect(0, 0, W, H);
    var flick = 0.72 + Math.sin(t*9)*0.05 + A.treble*0.35 + A.beat*0.2;
    var cx = W/2, cy = H*0.30;
    var g = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.max(W,H)*0.85);
    g.addColorStop(0, hexA(P.glow, 0.55*flick)); g.addColorStop(0.5, hexA(P.glow, 0.16*flick)); g.addColorStop(1, hexA(P.bg, 0));
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.globalAlpha = 0.45 + A.bass*0.3; ctx.filter = 'brightness(0.9)'; cover(ctx, W, H, 1.06); ctx.filter = 'none'; ctx.restore();
    /* flame */
    ctx.beginPath(); ctx.moveTo(cx, cy - 60 - A.bass*26);
    ctx.bezierCurveTo(cx+26, cy-10, cx+16, cy+34, cx, cy+40);
    ctx.bezierCurveTo(cx-16, cy+34, cx-26, cy-10, cx, cy-60 - A.bass*26);
    var fg = ctx.createLinearGradient(cx, cy-60, cx, cy+40);
    fg.addColorStop(0, hexA(P.accent, 0.95)); fg.addColorStop(1, hexA(P.glow, 0.35));
    ctx.fillStyle = fg; ctx.fill();
  };

  scenes.neon = function(t){
    ctx.fillStyle = P.bg; ctx.fillRect(0, 0, W, H);
    var cx = W/2, cy = H*0.44, s = Math.min(W,H)*0.34;
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, s*0.62, 0, 7); ctx.clip();
    ctx.globalAlpha = 0.95; portrait(ctx, cx, cy, s*0.62, 1.0); ctx.restore();
    /* heart from waveform */
    ctx.beginPath();
    for (var a = 0; a <= 64; a++){
      var ang = (a/64) * Math.PI * 2;
      var hx = 16*Math.pow(Math.sin(ang),3);
      var hy = -(13*Math.cos(ang) - 5*Math.cos(2*ang) - 2*Math.cos(3*ang) - Math.cos(4*ang));
      var amp = 1 + A.bass*0.35 + (analyser && A.playing ? (freq[a*2]/255)*0.5 : Math.sin(ang*6 + t*3)*0.06);
      var X = cx + hx * (s/16) * amp, Y = cy + hy * (s/16) * amp;
      if (a === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
    }
    ctx.closePath();
    ctx.shadowColor = hexA(P.accent, 0.9); ctx.shadowBlur = 18 + A.bass*40;
    ctx.strokeStyle = hexA(P.accent, 0.9); ctx.lineWidth = 2.4; ctx.stroke();
    ctx.shadowBlur = 0;
  };

  scenes.call = function(t){
    ctx.fillStyle = P.bg; ctx.fillRect(0, 0, W, H);
    var cx = W/2, cy = H*0.38;
    for (var i = 0; i < 4; i++){
      var age = (A.beatAge + i*0.5) % 2;
      ctx.beginPath(); ctx.arc(cx, cy, Math.min(W,H)*0.16 + age*Math.min(W,H)*0.28, 0, 7);
      ctx.strokeStyle = hexA(P.accent, 0.35*(1-age/2)); ctx.lineWidth = 2; ctx.stroke();
    }
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, Math.min(W,H)*0.155, 0, 7); ctx.clip();
    var sc = 1 + A.bass*0.05; ctx.translate(cx, cy); ctx.scale(sc, sc); ctx.translate(-cx, -cy);
    portrait(ctx, cx, cy, Math.min(W,H)*0.155, 1.0); ctx.restore();
  };

  scenes.chat = function(t){
    ctx.fillStyle = P.bg; ctx.fillRect(0, 0, W, H);
    var av = Math.min(W*0.16, 74);
    ctx.save(); ctx.beginPath(); ctx.arc(W*0.5, av*0.9 + 18, av/2, 0, 7); ctx.clip(); portrait(ctx, W*0.5, av*0.9 + 18, av/2, 1.0); ctx.restore();
    if (!parts.length) parts = [];
    var msg = lines[li];
    ctx.font = '600 ' + Math.round(Math.min(W*0.055, 26)) + 'px "Segoe UI", Tahoma, sans-serif';
    var maxW = Math.min(W*0.74, 420);
    var words = msg.split(' '), rows = [], cur = '';
    for (var i = 0; i < words.length; i++){
      var test = cur ? cur + ' ' + words[i] : words[i];
      if (ctx.measureText(test).width > maxW - 44){ rows.push(cur); cur = words[i]; } else cur = test;
    }
    if (cur) rows.push(cur);
    var bh = rows.length * 34 + 34, by = H*0.55 - bh/2;
    ctx.fillStyle = hexA(P.accent, 0.14 + A.bass*0.16);
    var bw = 0;
    for (var i = 0; i < rows.length; i++) bw = Math.max(bw, ctx.measureText(rows[i]).width);
    bw += 44;
    if (ctx.roundRect){ ctx.beginPath(); ctx.roundRect(W/2 - bw/2, by, bw, bh, 20); ctx.fill(); }
    else ctx.fillRect(W/2 - bw/2, by, bw, bh);
    ctx.fillStyle = P.ink; ctx.textAlign = 'center';
    for (var i = 0; i < rows.length; i++) ctx.fillText(rows[i], W/2, by + 34 + i*34);
    ctx.textAlign = 'left';
  };

  scenes.coffee = function(t){
    ctx.fillStyle = P.bg; ctx.fillRect(0, 0, W, H);
    var cx = W/2, cy = H*0.58, R = Math.min(W,H)*0.34;
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.clip();
    ctx.globalAlpha = 0.62; ctx.filter = 'blur(0.6px)'; portrait(ctx, cx, cy, R, 1.0); ctx.filter = 'none'; ctx.restore();
    for (var i = 0; i < 4; i++){
      var age = (A.beatAge + i*0.5) % 2;
      ctx.beginPath(); ctx.arc(cx, cy, R*(0.2 + age*0.5), 0, 7);
      ctx.strokeStyle = hexA(P.accent, 0.30*(1-age/2)); ctx.lineWidth = 1.6; ctx.stroke();
    }
    /* steam */
    ctx.strokeStyle = hexA(P.ink, 0.25 + A.treble*0.3); ctx.lineWidth = 2;
    for (var s = 0; s < 5; s++){
      ctx.beginPath();
      for (var y = 0; y < 140; y += 6){
        var x = cx + Math.sin((y*0.06) + t*1.6 + s) * (12 + A.treble*30);
        if (y === 0) ctx.moveTo(x, cy - R - y); else ctx.lineTo(x, cy - R - y);
      }
      ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.strokeStyle = hexA(P.accent, 0.6); ctx.lineWidth = 2; ctx.stroke();
  };

  scenes.shadow = function(t){
    ctx.fillStyle = P.bg; ctx.fillRect(0, 0, W, H);
    var cx = W/2, cy = H*0.5;
    var sway = Math.sin(t*0.9) * 0.05 + A.bass * 0.10;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(sway*0.3); ctx.scale(1 + A.bass*0.06, 1 - A.bass*0.02);
    ctx.globalAlpha = 0.9; ctx.filter = 'brightness(0.55) contrast(1.1)';
    var r = Math.min(W*0.62, H*0.66);
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r/2, 0, 7); ctx.clip(); portrait(ctx, 0, 0, r/2, 1.0); ctx.restore();
    ctx.filter = 'none'; ctx.restore();
    var g = ctx.createRadialGradient(cx - r*0.3, cy - r*0.3, 10, cx, cy, r);
    g.addColorStop(0, hexA(P.glow, 0.25 + A.treble*0.3)); g.addColorStop(1, hexA(P.bg, 0));
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  };

  scenes.glass = function(t){
    ctx.fillStyle = P.bg; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.globalAlpha = 0.55; ctx.filter = 'blur(3px) brightness(0.75)'; cover(ctx, W, H, 1.14); ctx.filter = 'none'; ctx.restore();
    if (!parts.length) initParts(90, function(){ return { x: Math.random()*W, y: Math.random()*H, r: rnd(2,7), vy: rnd(0,0.3), ph: Math.random()*6 }; });
    for (var i = 0; i < parts.length; i++){
      var p = parts[i];
      p.y += p.vy * (1 + A.energy*8); p.x += Math.sin(t + p.ph) * 0.2;
      if (p.y > H + 10){ p.y = -10; p.x = Math.random()*W; }
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (1 + A.bass*0.5), 0, 7);
      ctx.fillStyle = 'rgba(255,255,255,0.14)'; ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 1; ctx.stroke();
      ctx.beginPath(); ctx.arc(p.x - p.r*0.3, p.y - p.r*0.35, p.r*0.28, 0, 7);
      ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.fill();
    }
  };

  scenes.stars = function(t){
    ctx.fillStyle = P.bg; ctx.fillRect(0, 0, W, H);
    if (!parts.length) initParts(220, function(){ return { a: Math.random()*Math.PI*2, d: Math.random(), z: rnd(0.3,1) }; });
    var cx = W/2, cy = H/2;
    for (var i = 0; i < parts.length; i++){
      var p = parts[i];
      p.d += 0.0012 + A.bass * 0.02 * p.z;
      if (p.d > 1) p.d -= 1;
      var R = p.d * Math.max(W,H) * 0.7;
      var x = cx + Math.cos(p.a) * R, y = cy + Math.sin(p.a) * R * 0.85;
      var s = 1 + p.z * 2 * (1 + A.beat);
      ctx.fillStyle = hexA(P.accent, 0.25 + (1-p.d) * 0.7);
      ctx.fillRect(x, y, s, s);
    }
    var r = Math.min(W*0.32, H*0.30) * (1 + A.bass*0.05);
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.clip();
    ctx.globalAlpha = 0.95; portrait(ctx, cx, cy, r, 1.0); ctx.restore();
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.strokeStyle = hexA(P.accent, 0.5); ctx.stroke();
  };

  scenes.letters = function(t){
    ctx.fillStyle = P.bg; ctx.fillRect(0, 0, W, H);
    var pw = Math.min(W*0.8, 460), ph = Math.min(H*0.62, 560), px = (W-pw)/2, py = (H-ph)/2;
    var flip = Math.abs(Math.sin(t*0.6)) * 0.06 + A.beat * 0.05;
    ctx.save(); ctx.translate(px + pw/2, py + ph/2); ctx.rotate(-0.02 + flip*0.2); ctx.translate(-pw/2, -ph/2);
    ctx.fillStyle = hexA(P.paper, 0.96); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 30;
    if (ctx.roundRect){ ctx.beginPath(); ctx.roundRect(0, 0, pw, ph, 6); ctx.fill(); } else ctx.fillRect(0,0,pw,ph);
    ctx.shadowBlur = 0;
    var av = Math.min(pw*0.34, 130);
    ctx.save(); ctx.beginPath(); ctx.arc(pw/2, av*0.62 + 18, av/2, 0, 7); ctx.clip(); fit(ctx, pw/2-av/2, 18, av, av); ctx.restore();
    ctx.fillStyle = hexA(P.ink, 0.85);
    ctx.font = '600 ' + Math.round(Math.min(pw*0.055, 22)) + 'px "Segoe UI", Tahoma, sans-serif';
    ctx.textAlign = 'center';
    var msg = lines[li]; var words = msg.split(' '), rows = [], cur = '';
    for (var i = 0; i < words.length; i++){
      var test = cur ? cur + ' ' + words[i] : words[i];
      if (ctx.measureText(test).width > pw - 50){ rows.push(cur); cur = words[i]; } else cur = test;
    }
    if (cur) rows.push(cur);
    for (var i = 0; i < rows.length; i++) ctx.fillText(rows[i], pw/2, av + 70 + i*30);
    ctx.textAlign = 'left';
    ctx.restore();
  };

  scenes.profile = function(t){
    ctx.fillStyle = P.bg; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.globalAlpha = 0.25; ctx.filter = 'blur(6px)'; cover(ctx, W, H, 1.2); ctx.filter='none'; ctx.restore();
    var cw = Math.min(W*0.82, 400), ch = Math.min(H*0.7, 520), x = (W-cw)/2, y = (H-ch)/2;
    ctx.fillStyle = hexA(P.panel, 0.92); 
    if (ctx.roundRect){ ctx.beginPath(); ctx.roundRect(x, y, cw, ch, 24); ctx.fill(); } else ctx.fillRect(x,y,cw,ch);
    var av = Math.min(cw*0.34, 120) * (1 + A.bass*0.05);
    ctx.save(); ctx.beginPath(); ctx.arc(x+cw/2, y+av*0.75+26, av/2, 0, 7); ctx.clip(); fit(ctx, x+cw/2-av/2, y+26, av, av); ctx.restore();
    ctx.beginPath(); ctx.arc(x+cw/2, y+av*0.75+26, av/2, 0, 7);
    ctx.strokeStyle = hexA(P.accent, 0.6 + A.beat*0.4); ctx.lineWidth = 3; ctx.stroke();
    /* equaliser bars */
    var bars = 9, bw = 6, gap = 5, totalW = bars*bw + (bars-1)*gap;
    for (var i = 0; i < bars; i++){
      var h = 6 + Math.abs(Math.sin(t*3 + i*0.7)) * (14 + A.energy*46);
      ctx.fillStyle = hexA(P.accent, 0.55 + A.bass*0.4);
      ctx.fillRect(x+cw/2-totalW/2 + i*(bw+gap), y+ch-70-h, bw, h);
    }
  };

  scenes.sand = function(t){
    ctx.fillStyle = P.bg; ctx.fillRect(0, 0, W, H);
    var cx = W/2, cy = H/2, s = Math.min(W,H)*0.30;
    if (!parts.length) initParts(260, function(){ return { x: rnd(-8,8), y: Math.random()*2-1, v: rnd(0.5,1.5) }; });
    var rate = 0.6 + A.energy*3.2;
    for (var i = 0; i < parts.length; i++){
      var p = parts[i];
      p.y += p.v * 0.006 * rate; if (p.y > 1) p.y -= 2;
      ctx.fillStyle = hexA(P.accent, 0.35 + A.bass*0.4);
      ctx.fillRect(cx + p.x, cy + p.y*s*0.9, 1.6, 1.6);
    }
    var reveal = 0.45 + 0.3*Math.sin(t*0.5) + A.bass*0.25;
    ctx.save(); ctx.globalAlpha = reveal; ctx.beginPath(); ctx.arc(cx, cy, s*0.55, 0, 7); ctx.clip(); portrait(ctx, cx, cy, s*0.55, 1.0); ctx.restore();
    ctx.beginPath(); ctx.moveTo(cx - s*0.5, cy - s*0.5); ctx.lineTo(cx + s*0.5, cy - s*0.5); ctx.lineTo(cx, cy + s*0.5); ctx.closePath();
    ctx.strokeStyle = hexA(P.accent, 0.5); ctx.lineWidth = 1.5; ctx.stroke();
  };

  scenes.piano = function(t){
    ctx.fillStyle = P.bg; ctx.fillRect(0, 0, W, H);
    var ph = H*0.52;
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, ph); ctx.clip();
    ctx.globalAlpha = 0.9; ctx.filter = 'brightness(' + (0.7 + A.bass*0.5) + ')'; cover(ctx, W, H, 1.06); ctx.filter = 'none'; ctx.restore();
    var keys = 14, kw = W/keys, kh = H - ph;
    for (var i = 0; i < keys; i++){
      var act = 0;
      if (analyser && A.playing){ act = freq[3 + i*6] / 255; }
      else act = Math.max(0, Math.sin(t*2 + i*0.5)) * 0.5 + A.bass*0.4;
      var h = kh * (0.55 + act*0.45);
      ctx.fillStyle = 'rgba(250,248,244,' + (0.75 + act*0.25) + ')';
      ctx.fillRect(i*kw + 2, ph, kw - 4, h);
      ctx.fillStyle = hexA(P.accent, 0.15 + act*0.7);
      ctx.fillRect(i*kw + 2, ph + h - 8, kw - 4, 8);
    }
    ctx.fillStyle = hexA(P.bg, 0.9); ctx.fillRect(0, ph + kh, W, H);
  };

  scenes.vinyl = function(t){
    ctx.fillStyle = P.bg; ctx.fillRect(0, 0, W, H);
    var cx = W/2, cy = H*0.46, R = Math.min(W*0.36, H*0.34);
    var spin = t * (0.35 + (A.bpm ? A.bpm/180 : 0.3));
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(spin);
    for (var i = 6; i > 0; i--){
      ctx.beginPath(); ctx.arc(0, 0, R*(i/6), 0, 7);
      ctx.strokeStyle = 'rgba(255,255,255,' + (0.05 + A.treble*0.06) + ')'; ctx.lineWidth = 1; ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.fillStyle = '#0b0b0d'; ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R*0.42, 0, 7); ctx.clip(); cover(ctx, R*2.4, R*2.4, 1.0); ctx.restore();
    ctx.beginPath(); ctx.arc(0, 0, R*0.42, 0, 7); ctx.strokeStyle = hexA(P.accent, 0.6); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, R*0.03, 0, 7); ctx.fillStyle = P.bg; ctx.fill();
    ctx.restore();
    ctx.save(); ctx.translate(cx + R*0.55, cy - R*0.95); ctx.rotate(0.5 + A.bass*0.05);
    ctx.fillStyle = 'rgba(230,230,235,0.85)'; ctx.fillRect(0, 0, 6, R*1.1); ctx.restore();
  };

  var scene = scenes[CFG.scene] || scenes.pulse;

  /* ---------- loop ---------- */
  var last = performance.now(), t = 0;
  function frame(now){
    var dt = Math.min(0.05, (now - last) / 1000); last = now; t += dt;
    analyse(dt);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    scene(t);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* ---------- controls ---------- */
  var input = document.getElementById('file');
  if (input) input.addEventListener('change', function(e){ if (e.target.files[0]) playFile(e.target.files[0]); });
  var btn = document.getElementById('play');
  if (btn) btn.addEventListener('click', function(){
    if (A.playing && audioEl) { audioEl.pause(); btn.textContent = 'شغّل'; return; }
    if (audioEl) { audioEl.play(); btn.textContent = 'وقف'; return; }
    if (window.TRACK_URL) { playUrl(window.TRACK_URL); btn.textContent = 'وقف'; }
    else { var f = document.getElementById('file'); if (f) f.click(); }
  });
  var qs = new URLSearchParams(location.search).get('song');
  if (qs) { window.TRACK_URL = qs; playUrl(qs); }
  else if (window.TRACK_URL) { /* ready but not autoplaying */ }
})();

