# 🧠 옵시디언 세컨 브레인 키트 (리치온)

클로드·코덱스·제미나이가 **밤에 오늘 한 일을 옵시디언에 적고, 아침에 읽고 이어 가는** 폴더 뼈대 + 규칙 + 그래프 세팅.

## 1. 세팅 (내 컴퓨터에서 3분)
1. 이 `obsidian-second-brain` 폴더를 컴퓨터에 받는다 (깃허브 → Code → Download ZIP → 압축 풀기)
2. `setup.bat` 더블클릭
3. 질문 2개에 답한다
   - 볼트 폴더 경로 (예: `D:\내볼트`)
   - 같이 쓸 AI 이름 (그냥 Enter = Claude, Codex, Gemini)
4. 옵시디언 → **폴더를 볼트로 열기** → 그 폴더 선택

> 원래 있던 파일은 절대 덮어쓰지 않고 건너뛰어요. 끝나면 만든 것/건너뛴 것 목록을 보여줘요.
> `.obsidian` 폴더가 이미 있으면 세팅 전에 통째로 복사해 두세요(되돌리기용).

## 2. 만들어지는 것
```
볼트/
├─ 00_읽는법.md          ← AI가 맨 먼저 읽는 한 장
├─ CLAUDE.md / AGENTS.md / GEMINI.md  ← "00_읽는법.md 를 먼저 읽는다"
├─ 밤_정리_부탁.md       ← 하루 끝 정리 부탁 문장
├─ 1_System_Brain/<AI>_Daily/   ← AI가 밤에: 오늘 한 일 요약
├─ 2_Human_Story/<AI>_Daily/    ← AI가 밤에: 대화 그대로
├─ 02_Tasks/Agent_Inbox/        ← 다른 AI에게 맡길 일
├─ 03_Outputs/Agent_Outbox/     ← 끝낸 일
├─ 03_Outputs/Pending_Approval/ ← 로아 확인 대기
├─ Wiki/                        ← 주제별 위키 (규칙: Wiki/CLAUDE.md)
│  ├─ 00_Wiki_Index.md · _넣기_기록.md
│  ├─ team_memory/오답노트.md   ← 무료 규칙·STEP3 승인 등 미리 채움
│  └─ 도구/ 개념/ 프로젝트/ 시장/ 상품/
├─ Skills/00_스킬목록.md        ← 로아 커스텀 스킬 목록 (중복 생성 방지)
├─ Clippings/                   ← 웹 클리퍼 저장 곳
├─ Private/                     ← 사람만. AI는 안 열어요
└─ .obsidian/snippets/graph-cinematic.css
```

## 3. 매일 쓰는 말
| 언제 | 클로드 창에 이렇게 |
|---|---|
| 하루 끝 | `밤_정리_부탁.md 대로 정리해 줘` |
| 글 모으기 | 크롬 웹 클리퍼 `Alt + Shift + O` → Clippings/ |
| 위키 넣기 | `Wiki/CLAUDE.md 규칙대로 Clippings에 있는 글 3개를 위키에 넣어 줘` |
| 위키 찾기 | `위키에서 ○○에 대해 우리가 모은 걸 찾아 줘` |
| 위키 정비 | `위키 점검해 줘` (주 1회) |

⚠ 예약 작업으로 새 창을 띄워 밤 정리를 돌리면 그 창엔 오늘 대화가 없어서 정리할 게 없어요. **그날 일한 창에서** 말하세요.

## 4. 그래프 검정·골드
- CSS: 설정 → 외형 → CSS 스니펫 → 새로고침 → `graph-cinematic` 켜기 (세팅 때 자동으로 넣어둠)
- 움직임·폴더 색: `obsidian-settings/graph.json` 을 `볼트/.obsidian/graph.json` 에 덮어쓰기
  1) 파일 바꾸고 → 2) 옵시디언 `Ctrl + P` → **Reload app without saving**
  (켜진 채로 바꾸면 옵시디언이 자기 설정으로 다시 덮어써요)
- 색: Wiki=흰색, 1_System_Brain=골드, 02_Tasks=시안, 03_Outputs=민트, Skills=보라, Clippings=코랄 (링크 있는 노트만 색, 나머지는 연한 베이지)
- Private/·2_Human_Story/는 그래프에서 숨김

## 5. 비용
옵시디언 = 무료 (Sync·Publish만 유료, 안 써도 됨). 웹 클리퍼 = 무료. 이 키트 = 크레딧 0.
