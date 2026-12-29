# TikTok-week, 29 december 2026 t/m 4 januari 2027
Drie video's per dag om 12:43, 18:43 en 21:43 (Nederlandse tijd). Namen: MMDD-<1|2|3>-<kaart|getal|vlag>.

- Wissel af: elke dag minstens 1 getallenvideo en minstens 1 kaart- of vlaggenvideo. De derde is de vorm die het best loopt. Wissel ook van tijdvak, zodat vorm en tijd los van elkaar te vergelijken zijn.
- Kaart: ook hoofdsteden (k-*), Amerikaanse staten (us), rivieren, eilanden enz. Zie ATLAS.decks in atlas-data.js.
- Vorm: vraag en spel vanaf beeld 1, geen uitleg vooraf, 4 of 5 vragen, 1 bewuste misser, de laatste vraag blijft open voor de reacties. 14 tot 18 seconden. Stem am_michael.
- Geen vraag, vlag of land opnieuw als hoofdvraag (zoek in spec/). Al gebruikt in eerdere video's: Jamaica, South Korea, Kenya, Sri Lanka, Kiribati, Brazil, Portugal, Ivory Coast, Slovenia, Seychelles (vlaggen); 3,8 1,0 0,10 2,5 (getallen).
- Geen beweringen in titel of caption die we niet kunnen waarmaken ("99% fails" enz.). De feiten komen uit questions.js.
- Vergelijk video's op dezelfde leeftijd: kijkt nog na 2 en 5 seconden, gemiddeld gekeken, reacties per 100 weergaven, weergaven via For You. Onder ongeveer 100 weergaven is een verschil toeval.
- Verander per dag een ding tegelijk (titel, aantal vragen, moeilijkheid, tempo).

Maken: spec/<naam>.json, dan ./maak.sh <naam>... en klaar/<naam>.png en het log bekijken, dan ./zet-online.sh <naam>...

De uitlegvideo (uitleg.js, spec/uitleg.json, 29 december 09:00) is een extra video om vast te zetten. Hij telt niet mee voor de drie per dag en niet in de vergelijking.

Instagram (@lumblygame) krijgt t/m 4 januari dezelfde video's op dezelfde tijden, als Reel, zonder AI-label.
Zelfde caption, maar "Play free: lumbly-game.github.io" wordt "Play free, link in bio" (links in een bijschrift werken daar niet).
Vergelijk de cijfers per platform apart.

## Slideshows voor Instagram
Op verzoek van de gebruiker ("Doe wel maar elke dag hoor", 29 december) komt op Instagram elke dag om 18:43 een slideshow IN PLAATS VAN de Reel, t/m 4 januari. TikTok krijgt om 18:43 gewoon de video.
- Spec: spec/insta-<MMDD>.json (met caption). Maken: node insta.js <MMDD> -> klaar/insta/<MMDD>-1.jpg t/m -8.jpg (1080x1350). Bekijk alle slides, let op FOUT.
- Online: ./zet-insta-online.sh <MMDD> -> https://lumbly-game.github.io/media/insta/<MMDD>-<n>.jpg
- Opbouw: omslag, 5 vragen met A of B, antwoorden met korte uitleg, slot met "Comment your score". Bij vlaggen moeten de twee ook als pixelvlag echt te onderscheiden zijn.
- Wissel onderwerpen af: 29 vlaggen (klaar), 30 "Which came first?" (jaartallen uit questions.js, ruim uit elkaar), 31 landen aan hun vorm, daarna kiezen op cijfers. Alleen feiten uit het spel of die zeker kloppen.
- Voor een nieuw soort vraag insta.js uitbreiden, zelfde stijl.
- Vergelijk met de Reels op bereik, bewaard, gedeeld en reacties.
