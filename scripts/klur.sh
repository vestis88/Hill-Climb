#!/bin/bash
# Klurbanor design tools. Output goes to .levelwork/ (not committed).
#   scripts/klur.sh plan <id> ['[[plan],[plan],...]']  drive plans, picture in .levelwork/d-<id>.png
#   scripts/klur.sh probe <id> [seconds] ['[plan]']      speeds between portal passes
#   scripts/klur.sh shot <id>:<holdMs>:<waitMs> ...      in-game screenshots (starts a dev server)
# Needs Playwright for pictures (preinstalled in cloud sessions; else npm i -D playwright).
cd "$(dirname "$0")/.."
mkdir -p .levelwork
export NODE_PATH="${NODE_PATH:-$(npm root -g)}"
case "$1" in
  plan)
    LEVEL=$2 PLANS="$3" SIM=klurplan npx vitest run > .levelwork/plan.log 2>&1 || tail -30 .levelwork/plan.log
    cat .levelwork/d.txt
    node scripts/klur-svg2png.cjs .levelwork/d-$2.svg ;;
  probe)
    LEVEL=$2 T=${3:-40} PLAN="$4" TRACE="$TRACE" SIM=klurprobe npx vitest run > .levelwork/probe.log 2>&1 || tail -30 .levelwork/probe.log
    cat .levelwork/probe.txt ;;
  shot)
    shift
    curl -s localhost:5199/Hill-Climb/ > /dev/null || { (nohup npx vite --port 5199 --strictPort > .levelwork/vite.log 2>&1 &); for i in $(seq 40); do curl -s localhost:5199/Hill-Climb/ > /dev/null && break; sleep 0.5; done; }
    node scripts/klur-shot.cjs .levelwork "$@" ;;
  *) sed -n 2,6p "$0" ;;
esac
