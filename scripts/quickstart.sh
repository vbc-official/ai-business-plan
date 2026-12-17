#!/usr/bin/env bash
set -euo pipefail

SKILL_SLUG="ai-business-plan"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

case "${1:---info}" in
  --info)
    printf 'Skill: %s\n' "${SKILL_SLUG}"
  printf '%s\n' "1. Cần lập kế hoạch kinh doanh (Business Plan) cho sản phẩm, dịch vụ hoặc startup mới ra mắt"
  printf '%s\n' "2. Muốn chuẩn hóa mô hình kinh doanh qua Lean Canvas hoặc Business Model Canvas (BMC)"
  printf '%s\n' "3. Cần ước lượng quy mô thị trường (TAM / SAM / SOM), thiết kế lộ trình Go-To-Market (GTM) theo từng giai đoạn"
    ;;
  --template)
    python "${SCRIPT_DIR}/run_skill.py" --template "${2:-input-template.json}"
    ;;
  --validate)
    python "${SCRIPT_DIR}/run_skill.py" --validate "${2:?Missing JSON file}"
    ;;
  *)
    echo "Usage: bash scripts/quickstart.sh [--info | --template FILE | --validate FILE]"
    exit 1
    ;;
esac
