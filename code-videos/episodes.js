// ===== 리치온 코드영상 10편 — 레시피 데이터 =====
// 각 단계 시간(lt)은 0 ~ 4.6초. ops = [연출이름, 옵션] 순서대로 그림.
const C = (type, o = {}) => ['container', { type, ...o }];
const OIL = '#FFE7A3', WATER = '#CFE6F7', SOY = '#5A3520';

const EPISODES = [
  // 1 ─────────────────────────────
  {
    id: 1, slug: 'ep01-dumpling', title: '냉동만두 바삭 굽기',
    hook: ['튀김 없이', '냉동만두 바삭하게', '물 3큰술의 마법'],
    steps: [
      { step: '준비', title: '팬 달구기', cap: ['식용유 2큰술'], sub: '팬을 먼저 달궈요', ops: [C('pan'), ['liquid', { color: OIL, fill: [.4, 1.4], alpha: .3 }], ['flame', { level: 'mid', at: [.6, 1 ] }], ['badge', { text: '식용유 2큰술', at: [1.2, 1.7], y: 470 }]] },
      { title: '만두 올리기', cap: ['냉동 그대로 올리기'], sub: '해동하지 않아도 OK', ops: [C('pan'), ['liquid', { color: OIL, alpha: .3 }], ['items', { type: 'dumpling', n: 8, layout: 'ring', r: 235, s: 1, appear: [.3, 3], rotOff: Math.PI / 2 }], ['flame', { level: 'mid' }]] },
      { title: '바닥 노릇하게', cap: ['중불 2분'], sub: '바닥만 노릇하게 지져요', ops: [C('pan'), ['liquid', { color: OIL, alpha: .3 }], ['items', { type: 'dumpling', n: 8, layout: 'ring', r: 235, s: 1, cook: [.3, 3.8], to: .6, rotOff: Math.PI / 2 }], ['flame', { level: 'mid' }], ['timer', { sec: 120, at: [.3, 3.8] }]] },
      { title: '물 + 뚜껑', cap: ['물 3큰술 + 뚜껑'], sub: '약불로 3분 쪄내기', ops: [C('pan'), ['liquid', { color: OIL, alpha: .3 }], ['items', { type: 'dumpling', n: 8, layout: 'ring', r: 235, s: 1, cook: .6, rotOff: Math.PI / 2 }], ['pour', { color: WATER, at: [.3, 1.5], label: '물 3큰술' }], ['liquid', { color: WATER, fill: [.8, 1.6], alpha: .35, boil: [1, 1.6] }], ['lid', { at: [1.7, 2.2] }], ['steam', { at: [2, 2.5] }], ['flame', { level: 'low' }], ['timer', { sec: 180, at: [2.2, 4.2] }]] },
      { title: '수분 날리기', cap: ['뚜껑 열고 1분'], sub: '물기 날려 바삭하게 완성', ops: [C('pan'), ['liquid', { color: OIL, alpha: .3 }], ['items', { type: 'dumpling', n: 8, layout: 'ring', r: 235, s: 1, cook: [.5, 3.5], from: .6, to: 1, rotOff: Math.PI / 2 }], ['sprinkle', { colors: ['#4CAF50', '#FFF4D6'], kinds: ['ring', 'seed'], at: [3.2, 4.2], r: 120, n: 20 }], ['flame', { level: 'mid' }], ['badge', { text: '바삭!', at: [3.4, 3.9], y: 470, color: '#F29A0F' }]] },
    ],
    end: { sub: '겉바속촉 군만두', tip: 'TIP. 물 대신 전분물이면 날개만두' },
  },
  // 2 ─────────────────────────────
  {
    id: 2, slug: 'ep02-steak', title: '집에서 스테이크 굽기',
    hook: ['집에서도', '레스토랑 스테이크', '순서만 지키면 끝'],
    steps: [
      { step: '준비', title: '실온에 꺼내기', cap: ['굽기 30분 전 꺼내기'], sub: '속까지 고르게 익어요', ops: [C('board'), ['items', { type: 'steak', s: 1.6, appear: [.3, .9] }], ['timer', { sec: 1800, at: [1, 3.8] }]] },
      { step: '준비', title: '밑간하기', cap: ['소금 · 후추 넉넉히'], sub: '굽기 직전에 뿌려요', ops: [C('board'), ['items', { type: 'steak', s: 1.6 }], ['sprinkle', { colors: ['#FFFFFF', '#2B2B2B'], kinds: ['dot', 'dot'], at: [.4, 3.2], r: 150, n: 60 }]] },
      { title: '센불에 굽기', cap: ['앞뒤 2분씩'], sub: '연기 날 만큼 달군 팬에', ops: [C('pan'), ['liquid', { color: OIL, alpha: .3 }], ['items', { type: 'steak', s: 1.4, cook: [.3, 3.8], to: .65, flip: [2, 2.6] }], ['flip', { at: [1.8, 2.8] }], ['flame', { level: 'high' }], ['timer', { sec: 240, at: [.3, 3.8] }]] },
      { title: '버터 끼얹기', cap: ['버터 · 마늘 넣고 끼얹기'], sub: '약불로 줄여 향 입히기', ops: [C('pan'), ['liquid', { color: OIL, alpha: .3 }], ['liquid', { color: '#F7D36A', fill: [.8, 2.6], alpha: .6 }], ['items', { type: 'steak', s: 1.4, cook: [.3, 4], from: .65, to: .85 }], ['items', { type: 'butter', x: 210, y: -150, s: 1.1, appear: [.2, .6], cook: [.8, 3] }], ['items', { type: 'garlic', n: 3, layout: 'grid', cols: 3, gx: 90, y: 230, s: .9, appear: [.6, 1.4] }], ['stir', { at: [1.6, 2], color: '#8D8D8D', head: '#A9A9A9' }], ['flame', { level: 'low' }]] },
      { title: '레스팅', cap: ['5분 쉬었다 썰기'], sub: '육즙이 안 빠져요', ops: [C('board'), ['items', { type: 'steak', s: 1.6, cook: .85, ex: { sliced: false } }], ['items', { type: 'garlic', n: 2, layout: 'grid', cols: 2, gx: 520, y: 220, s: .9 }], ['sprinkle', { colors: ['#3F8F3A', '#FFFFFF'], kinds: ['bit', 'dot'], at: [3.4, 4.3], r: 120, n: 18 }], ['timer', { sec: 300, at: [.4, 3.4] }]] },
    ],
    end: { sub: '육즙 가득 스테이크', tip: 'TIP. 굽는 시간은 고기 두께 따라 조절' },
  },
  // 3 ─────────────────────────────
  {
    id: 3, slug: 'ep03-ramen', title: '꼬들꼬들 라면 끓이기',
    hook: ['같은 라면인데', '훨씬 맛있게', '꼬들 라면 공식'],
    steps: [
      { step: '준비', title: '물 계량', cap: ['물 550ml'], sub: '봉지 표기량 그대로', ops: [C('pot'), ['pour', { color: WATER, at: [.3, 2.4], label: '550ml' }], ['liquid', { color: WATER, fill: [.6, 2.4], alpha: .8 }], ['badge', { text: '550ml', at: [2.4, 2.9], y: 470 }]] },
      { title: '팔팔 끓이기', cap: ['물이 팔팔 끓으면'], sub: '센불 유지', ops: [C('pot'), ['liquid', { color: WATER, alpha: .8, boil: [.4, 2.4] }], ['flame', { level: 'high' }], ['steam', { at: [1.5, 2.5] }]] },
      { title: '면 + 스프', cap: ['면 · 스프 함께 넣기'], sub: '스프부터 넣으면 더 빨리 끓어요', ops: [C('pot'), ['liquid', { color: WATER, to: '#E0662E', tint: [.6, 2.6], alpha: .85, boil: [0, .1] }], ['items', { type: 'ramen', s: 1.2, appear: [.2, .7], cook: [1.4, 4], to: .7 }], ['sprinkle', { colors: ['#C9542E', '#7A3A1A'], kinds: ['dot', 'dot'], at: [.6, 1.5], r: 200, n: 40 }], ['flame', { level: 'high' }]] },
      { title: '4분 30초', cap: ['4분 30초 끓이기'], sub: '면을 들었다 놨다 하면 꼬들', ops: [C('pot'), ['liquid', { color: '#E0662E', alpha: .85, boil: [0, .1] }], ['items', { type: 'ramen', s: 1.2, cook: [.2, 1.5], from: .7, to: 1 }], ['steam', { at: [0, .5] }], ['flame', { level: 'high' }], ['timer', { sec: 270, at: [.3, 4] }]] },
      { title: '계란 · 파', cap: ['불 끄기 30초 전 계란'], sub: '파 송송 올려 완성', ops: [C('pot'), ['liquid', { color: '#E0662E', alpha: .85 }], ['items', { type: 'ramen', s: 1.2, cook: 1 }], ['items', { type: 'eggFried', s: .9, appear: [.3, .8], cook: [.8, 3], from: .2, to: .9 }], ['sprinkle', { colors: ['#4CAF50', '#E8F5D0'], kinds: ['ring', 'ring'], at: [2.6, 3.8], r: 230, n: 26 }], ['steam', { at: [0, .5] }]] },
    ],
    end: { sub: '꼬들꼬들 완벽 라면', tip: 'TIP. 면을 들어 공기 쐬면 더 꼬들' },
  },
  // 4 ─────────────────────────────
  {
    id: 4, slug: 'ep04-egg-roll', title: '폭신 계란말이',
    hook: ['찢어지지 않는', '폭신 계란말이', '약불이 전부예요'],
    steps: [
      { step: '준비', title: '계란 풀기', cap: ['계란 3개 + 소금 한 꼬집'], sub: '알끈이 풀리게 잘 섞기', ops: [C('bowl'), ['items', { type: 'egg', n: 3, layout: 'grid', cols: 3, gx: 140, appear: [.2, .9] }], ['liquid', { color: '#FFD54A', fill: [1.2, 2], to: '#FFCC33', tint: [2, 4] }], ['stir', { at: [2, 2.4] }]] },
      { step: '준비', title: '채소 넣기', cap: ['당근 · 파 잘게 넣기'], sub: '색감 · 식감 UP', ops: [C('bowl'), ['liquid', { color: '#FFCC33' }], ['sprinkle', { colors: ['#F28C28', '#4CAF50'], kinds: ['bit', 'bit'], at: [.3, 2.6], r: 200, n: 50 }], ['stir', { at: [2.8, 3.2] }]] },
      { title: '1/3 붓기', cap: ['약불, 1/3만 붓기'], sub: '반쯤 익으면 말기 시작', ops: [C('pan'), ['liquid', { color: OIL, alpha: .3 }], ['pour', { color: '#FFCC33', at: [.3, 1.8] }], ['liquid', { color: '#FFE07A', fill: [.7, 2], to: '#FFD54A', tint: [2, 4] }], ['flame', { level: 'low' }]] },
      { title: '말고 · 붓고', cap: ['말고 → 붓고 → 3번'], sub: '끝까지 약불 유지', ops: [C('pan'), ['liquid', { color: '#FFE07A', alpha: .5, r: .9 }], ['items', { type: 'eggRoll', s: 1, cook: [.3, 4], from: 0, to: 1 }], ['pour', { color: '#FFCC33', at: [1.4, 2.4] }], ['badge', { text: '3번 반복', at: [.6, 1.1], y: 470 }], ['flame', { level: 'low' }]] },
      { title: '식혀서 썰기', cap: ['한 김 식혀 썰기'], sub: '모양이 안 부서져요', ops: [C('board'), ['items', { type: 'eggRoll', s: 1.3, cook: 1, ex: { sliced: true }, appear: [.2, .6] }], ['sprinkle', { colors: ['#E64A3B'], kinds: ['drop'], at: [2.8, 3.6], r: 60, n: 6, x: 260, y: 180 }]] },
    ],
    end: { sub: '폭신폭신 계란말이', tip: 'TIP. 체에 한 번 거르면 더 매끈' },
  },
  // 5 ─────────────────────────────
  {
    id: 5, slug: 'ep05-kimchi-rice', title: '초간단 김치볶음밥',
    hook: ['남은 김치 하나로', '김치볶음밥', '10분 완성'],
    steps: [
      { step: '준비', title: '김치 썰기', cap: ['김치 1컵 잘게 썰기'], sub: '잘 익은 김치일수록 맛있어요', ops: [C('board'), ['items', { type: 'kimchi', n: 16, layout: 'scatter', r: 240, s: 1.1, appear: [.3, 2.6], seed: 6 }]] },
      { title: '김치 볶기', cap: ['기름에 김치 볶기'], sub: '설탕 반 큰술로 신맛 잡기', ops: [C('pan'), ['liquid', { color: OIL, alpha: .3 }], ['items', { type: 'kimchi', n: 16, layout: 'scatter', r: 240, s: 1, seed: 6, cook: [.4, 3.8] }], ['sprinkle', { colors: ['#FFFFFF'], kinds: ['dot'], at: [2.4, 3.2], r: 200, n: 30 }], ['stir', { at: [.6, 1] }], ['flame', { level: 'mid' }]] },
      { title: '밥 넣기', cap: ['밥 1공기 넣고 볶기'], sub: '주걱으로 누르듯 섞기', ops: [C('pan'), ['liquid', { color: '#C9542E', alpha: .5 }], ['items', { type: 'rice', s: 1.5, appear: [.2, .7], cook: [1.2, 4], ex: { tint: '#E0663A', edge: '#B8461E' } }], ['items', { type: 'kimchi', n: 10, layout: 'scatter', r: 200, s: .8, seed: 9, cook: 1, appear: [1.4, 3] }], ['stir', { at: [1, 1.4] }], ['flame', { level: 'mid' }]] },
      { title: '간 맞추기', cap: ['간장 조금 + 참기름'], sub: '불 끄고 참기름 둘러요', ops: [C('pan'), ['liquid', { color: '#C9542E', alpha: .5 }], ['items', { type: 'rice', s: 1.5, cook: 1, ex: { tint: '#E0663A', edge: '#B8461E' } }], ['items', { type: 'kimchi', n: 10, layout: 'scatter', r: 200, s: .8, seed: 9, cook: 1 }], ['pour', { color: SOY, at: [.3, 1.6], label: '간장 조금' }], ['pour', { color: '#E8B23A', at: [2, 3.4], label: '참기름' }], ['sprinkle', { colors: ['#FFF4D6'], kinds: ['seed'], at: [3.4, 4.3], r: 200, n: 30 }]] },
      { title: '계란 올리기', cap: ['계란후라이 올리기'], sub: '반숙이면 더 맛있어요', ops: [C('plate'), ['items', { type: 'rice', s: 1.55, cook: 1, ex: { tint: '#E0663A', edge: '#B8461E' } }], ['items', { type: 'kimchi', n: 10, layout: 'scatter', r: 200, s: .8, seed: 9, cook: 1 }], ['items', { type: 'eggFried', s: 1.05, appear: [.4, .9], cook: .9 }], ['sprinkle', { colors: ['#4CAF50', '#FFF4D6', '#1F1F1F'], kinds: ['ring', 'seed', 'bit'], at: [2.4, 3.6], r: 180, n: 36 }]] },
    ],
    end: { sub: '김치볶음밥 완성', tip: 'TIP. 김칫국물 1큰술이면 색·맛 UP' },
  },
  // 6 ─────────────────────────────
  {
    id: 6, slug: 'ep06-sweet-potato', title: '에어프라이어 군고구마',
    hook: ['군고구마 장수', '부럽지 않은', '에프 군고구마'],
    steps: [
      { step: '준비', title: '씻고 물기 제거', cap: ['깨끗이 씻어 물기 닦기'], sub: '껍질째 구워요', ops: [C('board'), ['items', { type: 'sweetPotato', n: 3, layout: 'grid', cols: 1, gy: 170, s: 1.3, appear: [.2, 1.2] }], ['sprinkle', { colors: ['#7FB8E8'], kinds: ['drop'], at: [1.3, 2.4], r: 260, n: 22 }]] },
      { step: '준비', title: '바스켓에 담기', cap: ['겹치지 않게 담기'], sub: '종이호일 깔면 설거지 끝', ops: [C('fryer'), ['items', { type: 'sweetPotato', n: 3, layout: 'grid', cols: 1, gy: 170, s: 1.2, appear: [.3, 1.8] }], ['badge', { text: '겹치지 않게!', at: [2.2, 2.7], y: 470 }]] },
      { title: '200℃ 20분', cap: ['200℃로 20분'], sub: '예열 없이 바로 시작', ops: [C('fryer'), ['items', { type: 'sweetPotato', n: 3, layout: 'grid', cols: 1, gy: 170, s: 1.2, cook: [.3, 4], to: .5 }], ['badge', { text: '200℃', at: [.2, .7], x: 200, y: 470, color: '#1F2440', fg: '#FFD23F' }], ['timer', { sec: 1200, at: [.3, 4] }]] },
      { title: '뒤집기', cap: ['한 번 뒤집기'], sub: '골고루 익어요', ops: [C('fryer'), ['items', { type: 'sweetPotato', n: 3, layout: 'grid', cols: 1, gy: 170, s: 1.2, cook: .5, flip: [1, 2] }], ['flip', { at: [.8, 2.4] }]] },
      { title: '20분 더', cap: ['20분 더 굽기'], sub: '크기 따라 5~10분 가감', ops: [C('fryer'), ['items', { type: 'sweetPotato', n: 3, layout: 'grid', cols: 1, gy: 170, s: 1.2, cook: [.3, 3.8], from: .5, to: 1 }], ['steam', { at: [2.6, 3.4] }], ['badge', { text: '200℃', x: 200, y: 470, color: '#1F2440', fg: '#FFD23F' }], ['timer', { sec: 1200, at: [.3, 3.8] }]] },
    ],
    end: { sub: '꿀 흐르는 군고구마', tip: 'TIP. 기종마다 화력 달라 중간 확인' },
  },
  // 7 ─────────────────────────────
  {
    id: 7, slug: 'ep07-salmon', title: '종이호일 연어구이',
    hook: ['설거지 제로', '종이호일 연어구이', '에프에 넣으면 끝'],
    steps: [
      { step: '준비', title: '물기 제거', cap: ['종이호일 위에 연어'], sub: '키친타월로 물기 꾹', ops: [C('paper'), ['items', { type: 'salmon', s: 1.6, appear: [.3, .9] }], ['badge', { text: '물기 제거', at: [1.4, 1.9], y: 470 }]] },
      { step: '준비', title: '밑간하기', cap: ['올리브유 · 소금 · 후추'], sub: '앞뒤로 골고루', ops: [C('paper'), ['items', { type: 'salmon', s: 1.6 }], ['pour', { color: '#C9C24A', at: [.3, 1.8], label: '올리브유' }], ['sprinkle', { colors: ['#FFFFFF', '#2B2B2B'], kinds: ['dot', 'dot'], at: [2, 4], r: 160, n: 50 }]] },
      { step: '준비', title: '레몬 · 마늘', cap: ['레몬 · 마늘 올리기'], sub: '비린내 싹', ops: [C('paper'), ['items', { type: 'salmon', s: 1.6 }], ['items', { type: 'lemon', n: 3, layout: 'grid', cols: 3, gx: 110, y: -10, s: .9, appear: [.3, 1.6] }], ['items', { type: 'garlicSlice', n: 6, layout: 'scatter', r: 150, s: 1, seed: 4, appear: [1.8, 3.2] }]] },
      { title: '180℃ 12분', cap: ['에어프라이어 180℃ 12분'], sub: '두께 따라 2~3분 가감', ops: [C('fryer'), ['items', { type: 'salmon', s: 1.5, cook: [.3, 4] }], ['items', { type: 'lemon', n: 3, layout: 'grid', cols: 3, gx: 110, y: -10, s: .85 }], ['items', { type: 'garlicSlice', n: 6, layout: 'scatter', r: 150, s: 1, seed: 4, cook: [.3, 4], to: .7 }], ['badge', { text: '180℃', x: 200, y: 470, at: [.2, .7], color: '#1F2440', fg: '#FFD23F' }], ['timer', { sec: 720, at: [.3, 4] }]] },
      { title: '접시에 담기', cap: ['접시에 담아 완성'], sub: '종이호일째 내도 예뻐요', ops: [C('plate'), ['items', { type: 'salmon', s: 1.5, cook: 1, appear: [.2, .7] }], ['items', { type: 'lemon', n: 3, layout: 'grid', cols: 3, gx: 110, y: -10, s: .85 }], ['items', { type: 'garlicSlice', n: 6, layout: 'scatter', r: 150, s: 1, seed: 4, cook: .7 }], ['sprinkle', { colors: ['#3F8F3A'], kinds: ['bit'], at: [2, 3.4], r: 200, n: 20 }]] },
    ],
    end: { sub: '촉촉 연어구이', tip: 'TIP. 아스파라거스 같이 구우면 한 끼' },
  },
  // 8 ─────────────────────────────
  {
    id: 8, slug: 'ep08-freeze-meat', title: '고기 소분 냉동법',
    hook: ['고기 냉동', '이렇게 하면', '해동이 빨라져요'],
    steps: [
      { step: '준비', title: '1회분 나누기', cap: ['1회분씩 나누기'], sub: '먹을 만큼만 꺼내 써요', ops: [C('board'), ['items', { type: 'meat', n: 3, layout: 'grid', cols: 1, gy: 180, s: 1.3, appear: [.2, 1.6] }], ['badge', { text: '1회분씩', at: [2, 2.5], y: 470 }]] },
      { title: '지퍼백에 넣기', cap: ['한 봉에 1회분'], sub: '내용물이 겹치지 않게', ops: [C('bag'), ['items', { type: 'meat', s: 1.5, appear: [.3, .9] }]] },
      { title: '납작하게 펴기', cap: ['얇고 납작하게 펴기'], sub: '빨리 얼고 빨리 녹아요', ops: [C('bag'), ['items', { type: 'meat', s: 1.5, cook: [.6, 3.4] }], ['press', { at: [.4, 3.6] }]] },
      { title: '공기 빼고 잠그기', cap: ['공기 빼고 지퍼 잠그기'], sub: '냄새 · 성에 방지', ops: [C('bag'), ['items', { type: 'meat', s: 1.5, cook: 1 }], ['zip', { at: [.4, 3.4], air: true }]] },
      { title: '날짜 적어 보관', cap: ['날짜 적고 세워서 보관'], sub: '책꽂이처럼 꺼내기 쉬워요', ops: [C('bag'), ['items', { type: 'meat', s: 1.5, cook: 1 }], ['zip', { at: [0, .01] }], ['tag', { text: '날짜 · 부위', at: [.4, .9] }], ['sprinkle', { colors: ['#BFE3FF', '#FFFFFF'], kinds: ['dot', 'dot'], at: [1.6, 3.6], r: 260, n: 50 }]] },
    ],
    end: { sub: '냉동실 정리 끝', tip: 'TIP. 해동은 냉장실에서 천천히', line: '리치온 살림 노하우' },
  },
  // 9 ─────────────────────────────
  {
    id: 9, slug: 'ep09-aglio-olio', title: '알리오 올리오',
    hook: ['재료 4개로', '알리오 올리오', '면수가 비법'],
    steps: [
      { step: '준비', title: '물 끓이기', cap: ['물 끓으면 소금 1큰술'], sub: '면에 밑간이 돼요', ops: [C('pot'), ['liquid', { color: WATER, alpha: .8, boil: [.4, 1.6] }], ['sprinkle', { colors: ['#FFFFFF'], kinds: ['dot'], at: [1.8, 3], r: 150, n: 30 }], ['flame', { level: 'high' }], ['badge', { text: '소금 1큰술', at: [1.8, 2.3], y: 470 }]] },
      { title: '면 삶기', cap: ['면 7분 삶기'], sub: '봉지 시간보다 1분 짧게', ops: [C('pot'), ['liquid', { color: WATER, alpha: .8, boil: [0, .1] }], ['items', { type: 'pasta', s: 1.1, appear: [.2, .7], cook: [1, 3.8], rot: .5 }], ['flame', { level: 'high' }], ['timer', { sec: 420, at: [.4, 4] }]] },
      { title: '마늘 향 내기', cap: ['약불에 마늘 노릇하게'], sub: '올리브유 넉넉히 5큰술', ops: [C('pan'), ['liquid', { color: '#F3E08A', fill: [.2, 1], alpha: .35 }], ['items', { type: 'garlicSlice', n: 12, layout: 'scatter', r: 230, s: 1.2, seed: 7, appear: [.6, 1.8], cook: [1.8, 4.2], to: .8 }], ['items', { type: 'chili', n: 4, layout: 'scatter', r: 200, s: 1, seed: 12, appear: [2.2, 3] }], ['flame', { level: 'low' }]] },
      { title: '면 + 면수', cap: ['면 + 면수 한 국자'], sub: '흔들어 섞으면 꾸덕하게', ops: [C('pan'), ['liquid', { color: '#F3E08A', alpha: .35, to: '#E8D79A', tint: [1.6, 3] }], ['items', { type: 'pasta', s: 1.2, cook: 1, appear: [.2, .7], ex: { color: '#EFD27A' } }], ['items', { type: 'garlicSlice', n: 12, layout: 'scatter', r: 230, s: 1.2, seed: 7, cook: .8 }], ['items', { type: 'chili', n: 4, layout: 'scatter', r: 200, s: 1, seed: 12 }], ['pour', { color: '#EDE6D3', at: [1, 2.2], label: '면수 한 국자' }], ['stir', { at: [2.6, 3] }], ['flame', { level: 'mid' }]] },
      { title: '접시에 담기', cap: ['파슬리 솔솔 완성'], sub: '페페론치노로 매콤하게', ops: [C('plate'), ['items', { type: 'pasta', s: 1.15, cook: 1, appear: [.2, .6], ex: { color: '#EFD27A' } }], ['items', { type: 'garlicSlice', n: 10, layout: 'scatter', r: 180, s: 1.1, seed: 7, cook: .8 }], ['items', { type: 'chili', n: 4, layout: 'scatter', r: 170, s: .9, seed: 12 }], ['sprinkle', { colors: ['#3F8F3A'], kinds: ['bit'], at: [1.8, 3.4], r: 200, n: 30 }]] },
    ],
    end: { sub: '알리오 올리오 완성', tip: 'TIP. 면수가 소스를 하나로 묶어줘요' },
  },
  // 10 ─────────────────────────────
  {
    id: 10, slug: 'ep10-tteokbokki', title: '원팬 떡볶이',
    hook: ['분식집 맛', '원팬 떡볶이', '양념 비율만 기억'],
    steps: [
      { step: '준비', title: '양념 준비', cap: ['고추장2 · 고춧가루1 · 설탕2'], sub: '간장1 + 물 400ml', ops: [['bowls', { list: [{ n: '고추장', amt: '2', c: '#B8261C' }, { n: '고춧가루', amt: '1', c: '#D9431F', grain: '#A8291A' }, { n: '설탕', amt: '2', c: '#FFFFFF', grain: '#E2E2E2' }, { n: '간장', amt: '1', c: SOY }, { n: '물', amt: '400ml', c: WATER }], at: [.2], gap: .4 }], ['ratio', { parts: [[2, '#B8261C', '고추장', '#fff'], [1, '#D9431F', '고춧가루', '#fff'], [2, '#F5F5F5', '설탕'], [1, SOY, '간장', '#fff']], at: [2.6, 3.6], label: '양념 비율' }]] },
      { title: '양념 끓이기', cap: ['양념 풀어 끓이기'], sub: '센불로 바글바글', ops: [C('pan'), ['pour', { color: WATER, at: [.2, 1.2], label: '물 400ml' }], ['liquid', { color: '#E9A08A', fill: [.5, 1.4], to: '#C92E1C', tint: [1.4, 3.4], boil: [2.6, 3.6] }], ['stir', { at: [1.4, 1.8] }], ['flame', { level: 'high' }]] },
      { title: '떡 · 어묵', cap: ['떡 · 어묵 넣기'], sub: '떡은 물에 한 번 헹궈요', ops: [C('pan'), ['liquid', { color: '#C92E1C', boil: [0, .1] }], ['items', { type: 'tteok', n: 12, layout: 'scatter', r: 240, s: 1, seed: 3, appear: [.3, 2.2], cook: .15 }], ['items', { type: 'fishcake', n: 5, layout: 'scatter', r: 220, s: 1, seed: 21, appear: [2.2, 3.4] }], ['flame', { level: 'high' }]] },
      { title: '중불 7분', cap: ['중불 7분 졸이기'], sub: '눌어붙지 않게 저어주기', ops: [C('pan'), ['liquid', { color: '#C92E1C', to: '#A8200F', tint: [.3, 4], boil: [0, .1] }], ['items', { type: 'tteok', n: 12, layout: 'scatter', r: 240, s: 1, seed: 3, cook: [.3, 4], from: .15, to: 1 }], ['items', { type: 'fishcake', n: 5, layout: 'scatter', r: 220, s: 1, seed: 21, cook: [.3, 4] }], ['stir', { at: [1, 1.4] }], ['flame', { level: 'mid' }], ['timer', { sec: 420, at: [.3, 4] }]] },
      { title: '대파 넣기', cap: ['대파 넣고 1분 더'], sub: '꾸덕하게 윤기 나면 끝', ops: [C('pan'), ['liquid', { color: '#A8200F' }], ['items', { type: 'tteok', n: 12, layout: 'scatter', r: 240, s: 1, seed: 3, cook: 1 }], ['items', { type: 'fishcake', n: 5, layout: 'scatter', r: 220, s: 1, seed: 21, cook: 1 }], ['sprinkle', { colors: ['#4CAF50', '#E8F5D0', '#FFF4D6'], kinds: ['ring', 'ring', 'seed'], at: [.4, 2.4], r: 260, n: 45 }], ['steam', { at: [1, 2] }], ['flame', { level: 'mid' }]] },
    ],
    end: { sub: '꾸덕 윤기 떡볶이', tip: 'TIP. 설탕 일부를 물엿으로 = 윤기 UP' },
  },
];
