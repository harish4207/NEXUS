#!/usr/bin/env bash
set -euo pipefail
echo "========== NEXUS CHECK =========="
echo ""
echo "== 1. Git status =="
git status -s
echo ""
echo "== 2. TODOs left in the code =="
grep -rn --exclude-dir={.git,node_modules} "TODO" . --exclude=nexus-check.sh || true
TODO_COUNT=$(grep -rn --exclude-dir={.git,node_modules} "TODO" . --exclude=nexus-check.sh | wc -l || true)
echo "Total TODOs: $TODO_COUNT"
echo "" 
echo "== 3. Files bigger than 1 MB =="
find . -path ./.git -prune -o -path ./node_modules -prune -o -type f -size +1M -print
echo ""
echo "========== CHECK DONE =========="