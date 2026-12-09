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
