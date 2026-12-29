#!/bin/bash
# ./zet-insta-online.sh <MMDD>: puts the slides on the site and waits until they are live
cd "$(dirname "$0")"; H=$PWD; L=/home/user/lumbly-game.github.io; n=$1; k=$(ls klaar/insta/$n-*.jpg | wc -l); [ "$k" -ge 2 ] || exit 1
[ -s .naam ] || { echo "FOUT .naam ontbreekt"; exit 1; }
cd $L && git pull -q --ff-only; mkdir -p media/insta; cp $H/klaar/insta/$n-*.jpg media/insta/; cp $H/{WERKWIJZE.md,*.js,*.sh,*.py} _source/reclame-maker/; mkdir -p _source/reclame-maker/spec; cp $H/spec/*.json _source/reclame-maker/spec/
git add media/insta _source/reclame-maker; if git diff --cached | grep -qiE "$(cat $H/.naam)" || grep -aqiE "$(cat $H/.naam)" media/insta/$n-*.jpg; then echo "FOUT naam gevonden"; git reset -q; exit 1; fi
git commit -qm "Add slideshow $n

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_018uYR2sjPwgch2AMAM11DHT"; git push -q origin main || exit 1
for t in $(seq 1 25); do ok=1; for i in $(seq 1 $k); do curl -sf "https://lumbly-game.github.io/media/insta/$n-$i.jpg" | cmp -s - media/insta/$n-$i.jpg || { ok=0; break; }; done; [ $ok = 1 ] && { echo "LIVE $n, $k slides"; exit 0; }; sleep 6; done; echo "FOUT nog niet live"; exit 1
