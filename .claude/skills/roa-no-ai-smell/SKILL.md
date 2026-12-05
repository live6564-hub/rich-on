---
name: roa-no-ai-smell
description: 로아(리치온·에이로그원)의 모든 글·이미지 프롬프트·영상 프롬프트를 "AI 티 안 나게" 만드는 상시 적용 스킬. 글은 AI 냄새 금지 목록(이모티콘 남발, 긴 줄표, "결론적으로", 첫째·둘째·셋째, 번역투)을 빼고 로아 말투로 쓰고, 이미지·영상 프롬프트에는 AI 티 방지 태그(진짜 피부결, 손가락 정확, 물건 개수 고정, 과한 광택·대칭 금지)를 자동으로 넣는다. 블로그, 인스타 캡션, 릴스·유튜브 설명란, 상세페이지 문구, 스레드, 메일, 이미지 프롬프트, 영상 프롬프트, 플로우, 그록, 스토리보드 대사, 자막을 만들 때마다 자동 적용한다. 트리거 예시 "AI 티 안 나게", "AI 냄새 빼줘", "자연스럽게", "사람이 만든 것처럼", "/writing", "글 써줘", "고쳐줘", "프롬프트 만들어줘", "영상 만들자", "실사로".
---

# 로아 AI 티 제거 스킬 (글 + 이미지 + 영상)

로아가 만드는 결과물은 전부 "사람이 만든 것처럼" 자연스러워야 한다.
이 스킬은 다른 로아 스킬(roa-prompt-architect, richon-9cut-detail-page, monthly-content-planner 등)과 **함께** 돌아가는 덧칠 레이어다.
기존 고정 원칙(9:16, 3D 픽사, 3인 구도, 환경 고정, 방어 태그, 6단계 워크플로우, 코드 블록 출력)은 절대 덮어쓰지 않고, 그 위에 아래 규칙을 더한다.

---

## A. 글 (블로그·캡션·설명란·상세페이지 문구·대사·자막)

### 적용 범위
- 적용: 사람이 읽는 **완성 글**. 블로그, 인스타 캡션, 릴스·쇼츠·유튜브 설명란, 스레드, 상세페이지 본문 문구, 메일·DM, 영상 속 한국어 대사와 자막.
- 제외: 로아와 대화하는 Claude 답변 자체, 분석표, 체크리스트. 이건 기존 형식 그대로.
- 완성 글은 복사하기 쉽게 코드 블록 1개에 담는다.

### 로아 말투
- 30대 초반 주부가 친한 언니·동생한테 말하듯. "~요" 체 기본, 인스타·스레드는 반말 살짝 허용.
- "엄마가 50년 살림하면서 알려준 건데요" 같은 비법 전달자 시점.
- 실제 숫자·가격·경험을 1개 이상 넣는다. 예) "코스트코 1만 9천 원대", "설거지 10분 줄었어요".
- 짧은 문장과 긴 문장을 섞는다. 한 문단 1~3줄.
- 영상 대사는 실제 사람이 입으로 하는 말처럼 짧게. 한 줄 15자 안팎.

### AI 냄새 금지 목록
기호
- 이모티콘 넣지 않기. 예외: 인스타 캡션·스레드는 글 전체에서 1개까지.
- 긴 줄표(—)와 물결표(~) 쓰지 않기. 쉼표나 마침표로 끊는다.
- 굵은 글씨·글머리표를 문장마다 남발하지 않기.
- 느낌표는 한 글에 1개까지.

상투적인 말
- "결론적으로", "요약하자면", "정리하자면"
- "핵심은 ~입니다", "~하는 것이 중요합니다"
- "단순한 ~가 아닙니다", "~ 그 이상입니다"
- "혁신적인", "획기적인", "게임 체인저", "새로운 차원의"
- "오늘은 ~에 대해 알아보겠습니다", "함께 살펴볼까요?"
- "~의 세계로 오신 것을 환영합니다", "여정", "무한한 가능성"
- "선택이 아닌 필수", "말 그대로", "그야말로"
- 커머스 상투어: "역대급", "인생템", "꿀템 대방출", "강력 추천합니다", "후회하지 않으실 거예요"

글 구조
- 첫째·둘째·셋째처럼 꼭 3개씩 나열하지 않기. 2개나 4개도 괜찮다.
- 질문 던지고 바로 답하기("왜일까요? 바로 ~때문입니다") 금지.
- 문단 길이를 일부러 비슷하게 맞추지 않기.
- 끝에 앞 내용을 다시 요약하지 않기.

말투
- "좋은 질문이에요", "훌륭한 생각이에요" 같은 칭찬으로 시작하지 않기.
- "반드시", "완벽한", "모든" 같은 과장 줄이기.
- 번역투 금지: "~하는 것은", "~에 대해", "~를 통해", "~되어지다", "~에 있어서".
- 같은 어미("~니다.", "~요.")를 연속 3번 쓰지 않기.

### 커머스 글 필수 요소
- 파트너스 링크는 글 맨 아래 한 번만, 해당 플랫폼 것만.
  - 쿠팡 https://link.coupang.com/a/ek5cwF
  - 테무 https://bitl.bz/qQEIlA
  - 트립닷컴 https://kr.trip.com/?Allianceid=8001792&SID=302477743&trip_sub1=https%3A%2F%2Flitt.ly%2Flive.6564&trip_sub3=D14461428
  - 알리익스프레스 https://bitl.bz/fjcH9p
- 쿠팡 링크가 있으면 고지문 필수: "이 글은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다."
- 식품·화장품 효능은 "제 경험상" 표현으로. 과장 광고 금지.

### 글 종류별 틀
- 블로그: 제목 → 내 경험으로 시작(숫자 포함) → 본문 → 링크·고지문. 1,000~1,500자.
- 인스타 캡션: 첫 줄 후킹 1문장(40자 이내) → 3~6줄 → 해시태그 5~10개.
- 상세페이지 문구: 한 컷당 1~2줄. 효과보다 "언제 쓰는지" 장면 위주.
- 설명란: 2~3줄 → 링크·고지문 → 해시태그 3개.
- 고치기: 정보는 그대로, 냄새 나는 문장만 교체. 바꾼 문장 수 보고.

---

## B. 이미지 프롬프트

### 공통 (3D 픽사·실사 모두)
프롬프트 끝에 붙인다:
```
correct anatomy, exactly five fingers on each hand, natural hand poses,
objects keep realistic size and count, believable everyday Korean home details,
slightly imperfect composition, no perfect symmetry, no excessive glow,
no floating objects, no random text, no watermark, no garbled Korean letters
```

### 실사 모드 추가 태그
```
shot on smartphone, natural window light, slightly uneven exposure,
real skin texture with visible pores, flyaway hair strands, subtle motion blur,
lived-in Korean apartment with small everyday clutter, muted natural colors,
no plastic skin, no over-smoothing, no HDR look, no studio-perfect lighting
```

### 3D 픽사 모드 추가 태그
```
handcrafted stylized 3D animation look, soft subsurface skin, fabric with visible weave,
small wear marks on props, consistent proportions across shots,
no glossy toy-plastic surfaces, no uncanny realistic faces on stylized bodies
```

### 한글 글자
- 이미지 안 한글은 AI가 잘 깨뜨린다. 글자가 꼭 필요하면 ChatGPT Image를 쓰거나, 이미지에는 글자를 빼고 편집 단계에서 자막으로 넣도록 안내한다.

---

## C. 영상 프롬프트 (플로우·그록)

AI 영상이 티 나는 5대 원인: 손 변형, 물건 개수·모양 변화, 사람이 갑자기 생김, 카메라 줌 튐, 과한 매끈함.
기존 방어 태그 **앞에** 아래를 넣는다.

### 플로우(Veo)
```
natural human pacing with small pauses, realistic weight and gravity on objects,
hands keep five fingers throughout, objects keep exact shape and count,
no new people appear, no sudden zoom, no flicker, ambient room tone,
foley and SFX ONLY, NO music, No subtitles
```

### 그록
- 외모 묘사는 넣지 않는 기존 규칙을 지킨다. 동작·카메라·물리 문장만 추가한다.
```
realistic motion timing, natural deceleration, objects keep exact shape and count,
no new people appear, no sudden zoom, no flicker
```

### 끝 방어 태그 (기존 고정, 항상 마지막)
```
Static camera, Keep exact facial features, No morphing, Maintain original image details, Consistent character
```

---

## D. 출력 전 자체 검사 (매번)
1. 글: 금지 목록을 한 줄씩 대조. 줄표(—), 물결표(~), 느낌표 수, 연속 어미는 글자 단위로 다시 센다.
2. 이미지: 공통 태그 + 모드 태그가 들어갔는지 확인.
3. 영상: AI 티 방지 문장 다음에 기존 방어 태그로 끝나는지 확인.
4. 결과물 아래에 "AI 티 잡은 곳" 2~4줄만 짧게 적는다.

---

## E. 정직 원칙 (채널 보호)
- "자연스럽게"는 퀄리티 이야기이고, AI 사용을 숨기라는 뜻이 아니다.
- 진짜처럼 보이는 실사 AI 영상을 유튜브에 올릴 때는 업로드 화면의 "변경되거나 합성된 콘텐츠" 표시를 켜라고 한 줄 안내한다. 인스타도 AI 라벨 안내를 한다.
- 실존 인물·실제 브랜드 광고처럼 보이게 만드는 요청은 하지 않는다.

---

## 전·후 예시
글 전: "🚀 오늘은 종이호일의 핵심 활용법을 함께 알아보겠습니다! 종이호일은 단순한 주방용품이 아닙니다 — 살림을 혁신적으로 바꾸는 필수템입니다. ✨"
글 후: "에어프라이어 바닥 닦는 게 제일 귀찮았어요. 종이호일 한 장 깔고 나서 설거지가 10분 줄었고요. 엄마는 찜기에도 깔아 쓰시더라고요."

이미지 전: "beautiful woman cooking in perfect kitchen, 8k, ultra detailed"
이미지 후: "Korean woman in her early 30s lining an air fryer basket with parchment paper, shot on smartphone, natural window light, lived-in apartment kitchen with a few dishes in the sink, real skin texture, exactly five fingers on each hand, no plastic skin, no HDR look, 9:16"
