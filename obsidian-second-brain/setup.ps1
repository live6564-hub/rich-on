# 옵시디언 세컨 브레인 세팅 스크립트 (리치온)
# - 원래 있던 파일은 절대 지우거나 덮어쓰지 않는다. 같은 이름이 있으면 건너뛴다.
# - Private/ 는 만들기만 하고 안은 건드리지 않는다.
$ErrorActionPreference = 'Stop'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$tpl  = Join-Path $here 'template'
$set  = Join-Path $here 'obsidian-settings'
$utf8 = New-Object System.Text.UTF8Encoding($false)

Write-Host ''
Write-Host '=== 옵시디언 세컨 브레인 세팅 ===' -ForegroundColor Yellow
Write-Host '질문 2개에 답하면 시작해요. (답하기 전에는 아무것도 만들지 않아요)'
Write-Host ''

# 질문 1: 볼트 경로
do {
  $vault = (Read-Host '1) 볼트로 쓸 폴더 경로 (예: D:\내볼트 — 없으면 만들어요)').Trim().Trim('"').Trim()
} while ([string]::IsNullOrWhiteSpace($vault))
$vault = [System.IO.Path]::GetFullPath($vault)

# 질문 2: AI 이름
$ais = Read-Host '2) 같이 쓸 AI 이름 (쉼표로 / 그냥 Enter = Claude, Codex, Gemini)'
if ([string]::IsNullOrWhiteSpace($ais)) { $ais = 'Claude, Codex, Gemini' }
$aiList = @($ais.Split(',') | ForEach-Object { $_.Trim() } | Where-Object { $_ -ne '' })
$bad = [System.IO.Path]::GetInvalidFileNameChars()
foreach ($a in $aiList) {
  if ($a.IndexOfAny($bad) -ge 0) { throw "AI 이름에 폴더 이름으로 못 쓰는 글자가 있어요: $a" }
}

Write-Host ''
Write-Host "볼트: $vault"
Write-Host ("AI  : " + ($aiList -join ', '))
$ok = Read-Host '이대로 만들까요? (Y/N)'
if ($ok -notmatch '^[Yy]') { Write-Host '취소했어요. 아무것도 만들지 않았어요.'; exit }

$made = New-Object System.Collections.Generic.List[string]
$skip = New-Object System.Collections.Generic.List[string]

function Make-Dir($rel) {
  $p = Join-Path $vault $rel
  if (Test-Path -LiteralPath $p) { return }
  New-Item -ItemType Directory -Path $p -Force | Out-Null
  $made.Add("[폴더] $rel")
}
function Make-File($rel, $text) {
  $p = Join-Path $vault $rel
  if (Test-Path -LiteralPath $p) { $skip.Add($rel); return }
  $dir = Split-Path -Parent $p
  if (-not (Test-Path -LiteralPath $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }
  [System.IO.File]::WriteAllText($p, $text, $utf8)
  $made.Add("[파일] $rel")
}

if (-not (Test-Path -LiteralPath $vault)) {
  New-Item -ItemType Directory -Path $vault -Force | Out-Null
  $made.Add("[볼트] $vault")
}

# 1) 서랍
foreach ($a in $aiList) {
  Make-Dir "1_System_Brain\$($a)_Daily"
  Make-Dir "2_Human_Story\$($a)_Daily"
}
foreach ($d in @('02_Tasks\Agent_Inbox','03_Outputs\Agent_Outbox','03_Outputs\Pending_Approval',
                 'Wiki\team_memory','Wiki\도구','Wiki\개념','Wiki\프로젝트','Wiki\시장','Wiki\상품',
                 'Skills','Clippings','Private')) { Make-Dir $d }

# 2)~5) 템플릿 파일 (00_읽는법.md, CLAUDE.md, 밤_정리_부탁.md, Wiki 규칙 등)
Get-ChildItem -LiteralPath $tpl -Recurse -File | ForEach-Object {
  $rel  = $_.FullName.Substring($tpl.Length).TrimStart('\','/')
  $text = [System.IO.File]::ReadAllText($_.FullName, $utf8)
  $text = $text.Replace('<볼트 경로>', $vault)
  Make-File $rel $text
}

# 3) 다른 AI용 규칙 파일 (같은 한 줄)
$line = "일을 시작하기 전에 00_읽는법.md 를 먼저 읽는다.`n"
if ($aiList | Where-Object { $_ -match 'codex' })  { Make-File 'AGENTS.md' $line }
if ($aiList | Where-Object { $_ -match 'gemini' }) { Make-File 'GEMINI.md' $line }

# 그래프 CSS 스니펫 (있으면 건너뜀, graph.json은 자동으로 덮지 않음)
Make-File '.obsidian\snippets\graph-cinematic.css' ([System.IO.File]::ReadAllText((Join-Path $set 'graph-cinematic.css'), $utf8))

# 6)~7) 결과 보고
Write-Host ''
Write-Host "=== 끝! 만든 것 $($made.Count)개 / 건너뛴 것 $($skip.Count)개 ===" -ForegroundColor Green
$made | ForEach-Object { Write-Host "  + $_" }
if ($skip.Count -gt 0) {
  Write-Host ''
  Write-Host '이미 있어서 건너뛴 파일 (건드리지 않았어요):' -ForegroundColor Yellow
  $skip | ForEach-Object { Write-Host "  - $_" }
  Write-Host '  → 여기에 한 줄을 덧붙일지는 클로드에게 물어보세요.'
}
Write-Host ''
Write-Host '[옵시디언에서 열기] 옵시디언 실행 → 왼쪽 아래 볼트 아이콘 → "폴더를 볼트로 열기" → 위 볼트 폴더 선택'
Write-Host '[그래프 색] 설정 → 외형 → CSS 스니펫 → 새로고침 → graph-cinematic 켜기'
Write-Host '[하루 끝]   그날 일한 창에 "밤_정리_부탁.md 대로 정리해 줘" 라고 말하면 끝.'
Write-Host '            (예약 작업으로 새 창을 띄우면 그 창엔 오늘 대화가 없어서 정리할 게 없어요)'
Write-Host ''
Read-Host 'Enter를 누르면 창이 닫혀요'
