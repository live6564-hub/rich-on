#!/usr/bin/env bash
# 받은 스킬 폴더를 설치 전에 SkillSpector(무료, 키 없음)로 검사한다.
# 사용: ./scan-skills.sh <스킬폴더> [<스킬폴더> ...]
# 설치가 안 돼 있으면: uv tool install --python 3.13 skillspector
set -u
command -v skillspector >/dev/null || { echo "skillspector가 없어요: uv tool install --python 3.13 skillspector"; exit 1; }
mkdir -p reports
for d in "$@"; do
  n=$(basename "$d")
  skillspector scan "$d" --no-llm --format json > "reports/$n.json" 2>/dev/null
  python3 -c "import json,sys;r=json.load(open(sys.argv[1]))['risk_assessment'];print(f\"{sys.argv[2]:<40} {r['score']:>3}/100  {r['recommendation']}\")" "reports/$n.json" "$n"
done
echo "※ 한국어 스킬은 기본 검사가 놓칠 수 있어요. 걸린 줄은 직접 열어 보세요."
