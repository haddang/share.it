// SHARE.IT 소개 페이지 — 시간대 전환 · 비교 슬라이더 · 트래커 데모 · 촬영 가이드 탭
(function () {
  var root = document.documentElement;

  // ---------------------------------------------------------------- 시간대
  var LABEL = { am: "아침 9시", noon: "점심 1시", pm: "저녁 7시" };
  var clockBtns = document.querySelectorAll(".clock [data-set]");
  var hintLabel = document.querySelector("[data-label]");
  var pill = document.querySelector("[data-label-short]");

  function setTime(t, focus) {
    root.setAttribute("data-time", t);
    clockBtns.forEach(function (b) {
      var on = b.getAttribute("data-set") === t;
      b.setAttribute("aria-checked", on ? "true" : "false");
      b.tabIndex = on ? 0 : -1;
      if (on && focus) b.focus();
    });
    if (hintLabel) hintLabel.textContent = "지금 " + LABEL[t] + "의 공간을 보고 있어요.";
    if (pill) pill.textContent = LABEL[t];
  }
  clockBtns.forEach(function (b, i) {
    b.addEventListener("click", function () { setTime(b.getAttribute("data-set")); });
    b.addEventListener("keydown", function (e) {     // 라디오 그룹: 좌우 화살표로 이동
      var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      var next = clockBtns[(i + d + clockBtns.length) % clockBtns.length];
      setTime(next.getAttribute("data-set"), true);
    });
  });
  setTime(root.getAttribute("data-time") || "am");

  // ---------------------------------------------------------------- 기존 ↔ 리디자인
  var PAIRS = {
    detail: {
      before: "assets/asis-detail.webp", after: "assets/screen-p08.webp",
      b: "사진 몇 장과 긴 설명이 전부였어요.",
      a: "시간대를 바꿔 그 시간의 빛으로 공간을 봐요. 인원, 면적, 거울 길이도 숫자로 보여줘요.",
      altB: "기존 공간 상세 화면", altA: "리디자인된 공간 상세 화면"
    },
    purpose: {
      before: "assets/asis-purpose.webp", after: "assets/screen-p04.webp",
      b: "목적과 해시태그를 한 화면에서 한꺼번에 골라야 했어요.",
      a: "몇 명이 무엇을 하는지, 한 단계에 하나씩만 물어봐요.",
      altB: "기존 용도 선택 화면", altA: "리디자인된 인원·용도 선택 화면"
    },
    book: {
      before: "assets/asis-form.webp", after: "assets/screen-p15.webp",
      b: "상담 접수 폼을 세 화면에 걸쳐 채워야 예약이 됐어요.",
      a: "날짜와 시간을 고르면 환불 금액까지 보고 바로 결제해요.",
      altB: "기존 상담예약 접수 화면", altA: "리디자인된 날짜·시간 선택과 환불 금액 화면"
    }
  };
  var ba = document.getElementById("ba");
  var range = ba.querySelector(".ba__range");
  var imgB = ba.querySelector(".ba__before"), imgA = ba.querySelector(".ba__after");
  var ddB = document.querySelector("[data-before]"), ddA = document.querySelector("[data-after]");
  function setPos(v) { ba.style.setProperty("--pos", v + "%"); }
  range.addEventListener("input", function () { setPos(range.value); });

  var tabs = document.querySelectorAll("[data-pair]");
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { selectPair(t); });
    t.addEventListener("keydown", function (e) {
      var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      var n = tabs[(i + d + tabs.length) % tabs.length]; selectPair(n); n.focus();
    });
  });
  function selectPair(t) {
    var p = PAIRS[t.getAttribute("data-pair")];
    tabs.forEach(function (x) { var on = x === t; x.setAttribute("aria-selected", on); x.tabIndex = on ? 0 : -1; });
    imgB.src = p.before; imgA.src = p.after; imgB.alt = p.altB; imgA.alt = p.altA;
    ddB.textContent = p.b; ddA.textContent = p.a;
    ba.setAttribute("aria-labelledby", t.id);
    range.value = 50; setPos(50);
  }

  // ---------------------------------------------------------------- 트래커 데모
  var tracker = document.getElementById("tracker");
  var cbtn = document.getElementById("confirm-btn");
  cbtn.addEventListener("click", function () {
    var done = tracker.getAttribute("data-state") === "done";
    tracker.setAttribute("data-state", done ? "pending" : "done");
    cbtn.textContent = done ? "호스트가 수락하면?" : "처음 상태로";
  });

  // ---------------------------------------------------------------- 촬영 가이드 탭
  var GUIDE = {
    full: "전체샷 촬영 가이드: 방 모서리에 서서 대각선으로, 바닥이 1/3 보이게",
    window: "창가 촬영 가이드: 창이 화면 왼쪽 1/3에 오게, 창 정면은 역광이라 피하기",
    mirror: "거울 벽 촬영 가이드: 거울 정면에서 수평 맞추기, 내가 비치지 않게 살짝 비스듬히",
    door: "입구 촬영 가이드: 입구에서 방 안쪽으로, 문틀이 살짝 보이게"
  };
  var gimg = document.querySelector("#guide img");
  var gtabs = document.querySelectorAll("[data-guide]");
  gtabs.forEach(function (t, i) {
    t.addEventListener("click", function () { pick(t); });
    t.addEventListener("keydown", function (e) {
      var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      var n = gtabs[(i + d + gtabs.length) % gtabs.length]; pick(n); n.focus();
    });
  });
  function pick(t) {
    var k = t.getAttribute("data-guide");
    gtabs.forEach(function (x) { var on = x === t; x.setAttribute("aria-selected", on); x.tabIndex = on ? 0 : -1; });
    gimg.classList.add("is-swapping");
    setTimeout(function () {
      gimg.src = "assets/guide-" + k + ".webp"; gimg.alt = GUIDE[k];
      gimg.onload = function () { gimg.classList.remove("is-swapping"); };
    }, 180);
  }
})();

// ================================================================
//  로딩 화면
// ================================================================
(function () {
  var root = document.documentElement;
  var loader = document.querySelector(".loader");
  if (!loader) { root.classList.add("is-ready"); return; }
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var started = false, finished = false;
  function finish() {
    if (finished) return; finished = true;
    loader.classList.add("is-out");
    root.classList.remove("is-loading");
    root.classList.add("is-ready");               // 첫 화면 등장 모션 시작
    setTimeout(function () { loader.remove(); }, reduce ? 400 : 1100);
  }
  function start() {
    if (started) return; started = true;
    loader.classList.add("is-in");
    setTimeout(finish, reduce ? 500 : 1900);
  }
  var img = loader.querySelector("img");
  if (img.complete) start(); else { img.addEventListener("load", start); img.addEventListener("error", finish); }
  setTimeout(start, 1200);                       // 로고가 늦어도 멈춰 있지 않게
  loader.addEventListener("click", finish);      // 누르면 바로 넘어감
  document.addEventListener("keydown", function k() { finish(); document.removeEventListener("keydown", k); });
})();

// ================================================================
//  360° 둘러보기 — 원통형 투영으로 실제로 방 안에서 고개를 돌리는 느낌
// ================================================================
(function () {
  var app = document.getElementById("pano");
  if (!app) return;
  var root = document.documentElement;
  var view = app.querySelector(".pa-view"), cv = view.querySelector("canvas"), ctx = cv.getContext("2d");
  var label = app.querySelector("[data-pano-label]");
  var cone = app.querySelector(".pa-cone");
  var btns = app.querySelectorAll("[data-pano-set]");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var LABEL = { am: "아침 9시", noon: "점심 1시", pm: "저녁 7시" };
  var SRC = { am: "assets/studio-am.webp", noon: "assets/studio-noon.webp", pm: "assets/studio-pm.webp" };
  var TAU = Math.PI * 2;

  // 사진 한 장을 [원본 | 좌우 반전]으로 이어 붙여 끊김 없이 한 바퀴 도는 파노라마를 만듦
  var panos = {};
  function makePano(key, cb) {
    if (panos[key]) { cb(); return; }
    var im = new Image();
    im.onload = function () {
      var h = Math.min(800, im.naturalHeight), w = Math.round(im.naturalWidth * h / im.naturalHeight);
      var c = document.createElement("canvas"); c.width = w * 2; c.height = h;
      var g = c.getContext("2d");
      g.drawImage(im, 0, 0, w, h);
      g.save(); g.translate(w * 2, 0); g.scale(-1, 1); g.drawImage(im, 0, 0, w, h); g.restore();
      panos[key] = c; cb();
    };
    im.src = SRC[key];
  }

  var yaw = 0.62, vel = 0, cur = null, prev = null, fade = 1;
  var dragging = false, lastX = 0, lastT = 0, idleUntil = 0, visible = false, running = false;

  function size() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = Math.round(view.clientWidth * dpr), h = Math.round(view.clientHeight * dpr);
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  }
  function drawPano(p, alpha) {
    var W = cv.width, H = cv.height, P = p.width, Hs = p.height;
    var vs = H / Hs * 1.04, f = vs * P / TAU, cx = W / 2, step = 2;
    ctx.globalAlpha = alpha;
    for (var x = 0; x < W; x += step) {
      var dx = x + step / 2 - cx, th = Math.atan(dx / f);
      var u = ((yaw + th) / TAU) * P; u = ((u % P) + P) % P;
      var sw = Math.max(1, P / TAU * f / (f * f + dx * dx) * step);
      var s = vs / Math.pow(Math.cos(th), 0.65), h = Hs * s;   // 가장자리가 살짝 커지는 원통 투영 (너무 휘지 않게 완화)
      ctx.drawImage(p, Math.min(u, P - sw), 0, sw, Hs, x, (H - h) / 2, step + .5, h);
    }
    ctx.globalAlpha = 1;
  }
  function draw() {
    size();
    if (!cur) return;
    ctx.fillStyle = "#000"; ctx.fillRect(0, 0, cv.width, cv.height);
    if (prev && fade < 1) drawPano(panos[prev], 1);
    drawPano(panos[cur], prev ? fade : 1);
    // 도면의 시야 부채꼴도 같이 돎 (처음엔 왼쪽 위 창 쪽)
    cone.setAttribute("transform", "rotate(" + ((yaw - 0.62) * 180 / Math.PI - 42).toFixed(2) + " 85 153)");
  }

  function tick(t) {
    running = false;
    if (!visible) return;
    var now = performance.now();
    if (!dragging) {
      if (Math.abs(vel) > 0.00002) { yaw += vel * 16; vel *= 0.93; }
      else if (!reduce && now > idleUntil) yaw += 0.00018 * 16;   // 가만히 있으면 천천히 돎
    }
    if (prev && fade < 1) { fade = Math.min(1, fade + 0.045); if (fade >= 1) prev = null; }
    draw();
    var moving = dragging || Math.abs(vel) > 0.00002 || (!reduce && now > idleUntil) || (prev && fade < 1);
    if (moving || now <= idleUntil) loop();
  }
  function loop() { if (!running) { running = true; requestAnimationFrame(tick); } }

  // 끌기
  view.addEventListener("pointerdown", function (e) {
    dragging = true; vel = 0; lastX = e.clientX; lastT = performance.now();
    view.setPointerCapture(e.pointerId); view.classList.add("is-touched"); loop();
  });
  view.addEventListener("pointermove", function (e) {
    if (!dragging) return;
    var now = performance.now(), dx = e.clientX - lastX, dt = Math.max(1, now - lastT);
    var radPerPx = 1.25 / view.clientWidth;               // 화면 폭만큼 끌면 약 72°
    yaw -= dx * radPerPx; vel = -dx * radPerPx / dt;
    lastX = e.clientX; lastT = now; loop();
  });
  function up() { if (!dragging) return; dragging = false; idleUntil = performance.now() + 2600; if (reduce) vel = 0; loop(); }
  view.addEventListener("pointerup", up);
  view.addEventListener("pointercancel", up);
  view.addEventListener("mouseenter", function () { idleUntil = Infinity; });
  view.addEventListener("mouseleave", function () { idleUntil = performance.now() + 1200; loop(); });
  view.addEventListener("keydown", function (e) {
    var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault(); view.classList.add("is-touched");
    vel = d * 0.0035; idleUntil = performance.now() + 2600; loop();
  });
  view.addEventListener("focus", function () { idleUntil = Infinity; });
  view.addEventListener("blur", function () { idleUntil = performance.now() + 1200; loop(); });

  // 시간대: 페이지 전체 시간과 같이 움직임
  function apply(t) {
    btns.forEach(function (b) {
      var on = b.getAttribute("data-pano-set") === t;
      b.setAttribute("aria-checked", on ? "true" : "false"); b.tabIndex = on ? 0 : -1;
    });
    label.textContent = LABEL[t] + " 촬영";
    makePano(t, function () {
      if (cur === t) return;
      if (cur) { prev = cur; fade = 0; }
      cur = t; loop(); if (!visible) draw();
    });
  }
  btns.forEach(function (b, i) {
    b.addEventListener("click", function () {
      var k = b.getAttribute("data-pano-set");
      var pageBtn = document.querySelector('.clock [data-set="' + k + '"]');
      if (pageBtn) pageBtn.click(); else root.setAttribute("data-time", k);
    });
    b.addEventListener("keydown", function (e) {
      var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      var n = btns[(i + d + btns.length) % btns.length]; n.click(); n.focus();
    });
  });
  new MutationObserver(function () { apply(root.getAttribute("data-time")); })
    .observe(root, { attributes: true, attributeFilter: ["data-time"] });

  // 화면에 보일 때만 그림
  new IntersectionObserver(function (es) {
    visible = es[0].isIntersecting;
    if (visible) { ["am", "noon", "pm"].forEach(function (k) { makePano(k, function () {}); }); loop(); }
  }, { rootMargin: "200px" }).observe(view);
  window.addEventListener("resize", function () { draw(); });

  apply(root.getAttribute("data-time") || "am");
})();

// ================================================================
//  스크롤 모션
// ================================================================
(function () {
  var root = document.documentElement;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var $ = function (q, el) { return Array.prototype.slice.call((el || document).querySelectorAll(q)); };

  // ---- 등장 종류 지정
  function mark(el, kind, delay) { if (!el) return; el.classList.add("rv", kind); if (delay) el.style.setProperty("--d", delay + "s"); }
  // 섹션 제목 → 줄 단위로 쪼개서 밀어 올림
  $("main section:not(.hero) h2").forEach(function (h) {
    var lines = h.innerHTML.split(/<br\s*\/?>/i);
    h.innerHTML = lines.map(function (l, i) { return '<span class="ln" style="--i:' + i + '">' + l.trim() + "</span>"; }).join("");
    mark(h, "rv-lines");
  });
  mark(document.querySelector(".problem__head p"), "rv-up", .25);
  $(".facts li").forEach(function (li, i) { mark(li, "rv-up", .1 + i * .12); });
  mark(document.querySelector(".compare__side"), "rv-up", .1);
  mark(document.querySelector(".compare__body .phone"), "rv-pop", .2);
  $(".row").forEach(function (r) {
    var flip = r.classList.contains("row--flip");
    $(".row__text > *", r).forEach(function (el, i) { mark(el, "rv-up", i * .1); });
    var media = r.querySelector(".row__media > *");
    if (media && media.classList.contains("plan")) mark(media, "rv-clip", .1);
    else mark(media, flip ? "rv-left" : "rv-right", .15);
  });
  $(".refund li").forEach(function (li, i) { mark(li, "rv-up", .35 + i * .1); });
  var tracker = document.getElementById("tracker");
  if (tracker) { tracker.classList.add("rv"); $("li i", tracker).forEach(function (d, i) { d.style.setProperty("--d2", (.3 + i * .25) + "s"); }); }
  $(".steps__list li").forEach(function (li, i) { mark(li, "rv-up", i * .14); });
  mark(document.querySelector(".host__text p"), "rv-up", .2);
  mark(document.querySelector(".host .tabs"), "rv-up", .3);
  mark(document.querySelector(".host__guide"), "rv-pop", .15);
  var shots = document.querySelector(".host__shots"); if (shots) shots.classList.add("rv");
  var ologo = document.querySelector(".outro__logo"); mark(ologo, "rv-pop");
  mark(document.querySelector(".outro p"), "rv-up", .3);
  mark(document.querySelector(".outro .btn"), "rv-up", .45);
  mark(document.querySelector(".footnote"), "rv-up", .5);

  // ---- 들어오면 한 번 재생
  var onIn = {};
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add("in"); io.unobserve(e.target);
      (onIn[e.target.dataset.rvid] || function () {})();
    });
  }, { rootMargin: "0px 0px -12% 0px", threshold: .15 });
  $(".rv").forEach(function (el, i) { el.dataset.rvid = i; io.observe(el); });

  // 숫자 카운트업 (64%, 2.7번, 17%)
  $(".facts strong").forEach(function (s) {
    var li = s.closest("li"), m = s.textContent.match(/^([\d.]+)(.*)$/);
    if (!m) return;
    var to = parseFloat(m[1]), dec = (m[1].split(".")[1] || "").length, unit = m[2];
    s.textContent = (0).toFixed(dec) + unit;
    onIn[li.dataset.rvid] = function () {
      var t0 = performance.now() + parseFloat(li.style.getPropertyValue("--d") || 0) * 1000, D = 1300;
      (function step(now) {
        var k = Math.min(1, Math.max(0, (now - t0) / D)); k = 1 - Math.pow(1 - k, 3);
        s.textContent = (to * k).toFixed(dec) + unit;
        if (k < 1) requestAnimationFrame(step);
      })(performance.now());
    };
  });

  // 비교 슬라이더: 처음 보일 때 한 번 좌우로 쓸어서 "끌 수 있다"는 걸 보여줌
  var ba = document.getElementById("ba"), range = ba && ba.querySelector(".ba__range"), touched = false;
  if (range) {
    ["pointerdown", "keydown", "input"].forEach(function (ev) { range.addEventListener(ev, function (e) { if (e.isTrusted) touched = true; }); });
    var bphone = document.querySelector(".compare__body .phone");
    onIn[bphone.dataset.rvid] = function () {
      var keys = [[0, 50], [700, 50], [1400, 16], [2300, 84], [3000, 50]], t0 = performance.now();
      (function step(now) {
        if (touched) return;
        var t = now - t0, v = 50;
        for (var i = 0; i < keys.length - 1; i++) if (t >= keys[i][0] && t < keys[i + 1][0]) {
          var u = (t - keys[i][0]) / (keys[i + 1][0] - keys[i][0]); u = u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
          v = keys[i][1] + (keys[i + 1][1] - keys[i][1]) * u;
        }
        ba.style.setProperty("--pos", v + "%"); range.value = v;
        if (t < 3000) requestAnimationFrame(step);
      })(t0);
    };
  }

  // ---- 스크롤에 따라 계속 움직이는 것들
  var par = [
    [".hero__stage .photo", -0.10], [".hero__phone", 0.16],
    [".problem__head", 0.06], [".facts", -0.05],
    [".plan", -0.08], [".preview .pano-phone", 0.07],
    [".steps__list li:nth-child(1) .phone", 0.04], [".steps__list li:nth-child(2) .phone", -0.05], [".steps__list li:nth-child(3) .phone", 0.07],
    [".host__guide", 0.08]
  ].map(function (p) { var el = document.querySelector(p[0]); if (el) el.setAttribute("data-par", ""); return el ? [el, p[1]] : null; }).filter(Boolean);
  var nav = document.querySelector(".nav"), bar = document.querySelector(".progress");
  var heroText = document.querySelector(".hero__text");
  var ticking = false;
  function update() {
    ticking = false;
    var y = window.scrollY, vh = window.innerHeight;
    var max = document.documentElement.scrollHeight - vh;
    bar.style.setProperty("--p", max > 0 ? (y / max).toFixed(4) : 0);
    nav.classList.toggle("is-scrolled", y > 30);
    par.forEach(function (p) {
      var r = p[0].getBoundingClientRect();
      var off = (r.top + r.height / 2 - vh / 2);            // 화면 가운데와의 거리
      if (r.bottom < -200 || r.top > vh + 200) return;
      p[0].style.setProperty("--py", (off * p[1]).toFixed(1) + "px");
    });
    // 히어로 글: 내려갈수록 살짝 올라가며 흐려짐
    if (heroText && y < vh * 1.2) {
      heroText.style.translate = "0 " + (-y * 0.18).toFixed(1) + "px";
      heroText.style.opacity = Math.max(0, 1 - y / (vh * 0.75)).toFixed(3);
    }
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();
})();
