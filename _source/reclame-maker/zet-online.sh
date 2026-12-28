#!/bin/bash
# zet-online.sh <naam>... : video's en bron naar de site, en wachten tot ze precies zo live staan
cd "$(dirname "$0")"; M=$PWD; S=/home/user/lumbly-game.github.io; mkdir -p $S/media $S/_source/reclame-maker
for n in "$@"; do cp klaar/$n.mp4 $S/media/lumbly-$n.mp4 || exit 1; done
[ -s .naam ] || { echo "GEEN .naam"; exit 1; }
cp -r *.py *.js *.sh *.md spec $S/_source/reclame-maker/
cd $S && ! grep -rilE -f $M/.naam media _source/reclame-maker || { echo NAAM GEVONDEN; exit 1; }
git add media _source/reclame-maker && git commit -qm "Add promo videos

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_018uYR2sjPwgch2AMAM11DHT"; git push origin main 2>&1 | tail -1
for n in "$@"; do ( for i in $(seq 25); do curl -s https://lumbly-game.github.io/media/lumbly-$n.mp4 | cmp -s - $M/klaar/$n.mp4 && { echo "LIVE $n"; exit; }; sleep 5; done; echo "NIET LIVE $n" ) & done; wait
