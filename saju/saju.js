/* 리치온 사주 계산 엔진 v1
   - 연주: 입춘(태양 황경 315°) 기준
   - 월주: 12절기(태양 황경 30° 간격) 기준
   - 일주: 율리우스 적일(JDN) 기준, 23시(자시)부터 다음 날
   - 시주: 2시간 단위 12지
   태양 황경은 Meeus 저정밀 공식(오차 약 0.01°, 절기 시각 오차 15분 안팎)으로 계산한다. */
(function (root) {
  'use strict';
  var STEMS = ['갑', '을', '병', '정', '무', '기', '경', '신', '임', '계'];
  var STEMS_H = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
  var BRANCHES = ['자', '축', '인', '묘', '진', '사', '오', '미', '신', '유', '술', '해'];
  var BRANCHES_H = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
  var ANIMALS = ['쥐', '소', '호랑이', '토끼', '용', '뱀', '말', '양', '원숭이', '닭', '개', '돼지'];
  // 오행: 0 목, 1 화, 2 토, 3 금, 4 수
  var STEM_EL = [0, 0, 1, 1, 2, 2, 3, 3, 4, 4];
  var BRANCH_EL = [4, 2, 0, 0, 2, 1, 1, 2, 3, 3, 2, 4];
  var EL_NAME = ['목', '화', '토', '금', '수'];
  var EL_HANJA = ['木', '火', '土', '金', '水'];

  function mod(n, m) { return ((n % m) + m) % m; }

  // 그레고리력 날짜 → 율리우스 적일(정오 기준 정수)
  function jdn(y, m, d) {
    var a = Math.floor((14 - m) / 12);
    var yy = y + 4800 - a;
    var mm = m + 12 * a - 3;
    return d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) -
      Math.floor(yy / 100) + Math.floor(yy / 400) - 32045;
  }

  // UTC 시각(ms) → 태양 겉보기 황경(도)
  function sunLongitude(utcMs) {
    var jd = utcMs / 86400000 + 2440587.5 + 69 / 86400; // TT 근사
    var T = (jd - 2451545.0) / 36525;
    var rad = Math.PI / 180;
    var L0 = 280.46646 + 36000.76983 * T + 0.0003032 * T * T;
    var M = (357.52911 + 35999.05029 * T - 0.0001537 * T * T) * rad;
    var C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(M) +
      (0.019993 - 0.000101 * T) * Math.sin(2 * M) + 0.000289 * Math.sin(3 * M);
    var omega = (125.04 - 1934.136 * T) * rad;
    return mod(L0 + C - 0.00569 - 0.00478 * Math.sin(omega), 360);
  }

  /* opts: { year, month, day, hour(0-23 또는 null=모름), minute, localTimeFix(분, 기본 -30) }
     입력 시각은 한국 표준시(KST, UTC+9)로 본다. */
  function calculate(opts) {
    var y = opts.year, m = opts.month, d = opts.day;
    var hourKnown = opts.hour !== null && opts.hour !== undefined && opts.hour !== '';
    var h = hourKnown ? Number(opts.hour) : 12;
    var mi = hourKnown ? Number(opts.minute || 0) : 0;
    var fix = hourKnown ? Number(opts.localTimeFix || 0) : 0;

    // 절기 판단은 실제 시각(KST → UTC)으로
    var utcMs = Date.UTC(y, m - 1, d, h, mi) - 9 * 3600000;
    var lon = sunLongitude(utcMs);

    // 연주: 1~2월이면서 아직 입춘(315°) 전이면 전년도
    var sajuYear = y;
    if (m <= 2 && lon >= 270 && lon < 315) sajuYear = y - 1;
    var yStem = mod(sajuYear - 4, 10), yBranch = mod(sajuYear - 4, 12);

    // 월주: 입춘(315°)부터 30°마다 인월, 묘월 ...
    var mIdx = Math.floor(mod(lon - 315, 360) / 30); // 0=인월
    var mBranch = mod(mIdx + 2, 12);
    var mStem = mod((yStem % 5) * 2 + 2 + mIdx, 10);

    // 일주·시주는 지역 시각 보정을 적용한 시각으로
    var local = new Date(Date.UTC(y, m - 1, d, h, mi) + fix * 60000);
    var ly = local.getUTCFullYear(), lm = local.getUTCMonth() + 1, ld = local.getUTCDate();
    var lh = local.getUTCHours();
    var dayNum = jdn(ly, lm, ld) + (hourKnown && lh >= 23 ? 1 : 0);
    var dIdx = mod(dayNum + 49, 60);
    var dStem = dIdx % 10, dBranch = dIdx % 12;

    var pillars = {
      year: { stem: yStem, branch: yBranch },
      month: { stem: mStem, branch: mBranch },
      day: { stem: dStem, branch: dBranch },
      hour: null
    };
    if (hourKnown) {
      var hBranch = Math.floor((lh + 1) / 2) % 12;
      pillars.hour = { stem: mod((dStem % 5) * 2 + hBranch, 10), branch: hBranch };
    }

    var count = [0, 0, 0, 0, 0];
    ['year', 'month', 'day', 'hour'].forEach(function (k) {
      var p = pillars[k];
      if (!p) return;
      count[STEM_EL[p.stem]]++;
      count[BRANCH_EL[p.branch]]++;
    });

    return {
      pillars: pillars,
      elements: count,
      dayMaster: dStem,
      animal: ANIMALS[yBranch],
      sajuYear: sajuYear,
      sunLongitude: lon,
      hourKnown: hourKnown
    };
  }

  function label(p) {
    if (!p) return { ko: '??', hanja: '??' };
    return { ko: STEMS[p.stem] + BRANCHES[p.branch], hanja: STEMS_H[p.stem] + BRANCHES_H[p.branch] };
  }

  var api = {
    calculate: calculate, label: label, sunLongitude: sunLongitude, jdn: jdn,
    STEMS: STEMS, STEMS_H: STEMS_H, BRANCHES: BRANCHES, BRANCHES_H: BRANCHES_H,
    STEM_EL: STEM_EL, BRANCH_EL: BRANCH_EL, EL_NAME: EL_NAME, EL_HANJA: EL_HANJA, ANIMALS: ANIMALS
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Saju = api;
})(this);
