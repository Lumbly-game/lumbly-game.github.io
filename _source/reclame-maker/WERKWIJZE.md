# TikTok-week, 29 december 2026 t/m 4 januari 2027
Drie video's per dag om 12:43, 18:43 en 21:43 (Nederlandse tijd). Namen: MMDD-<1|2|3>-<kaart|getal|vlag>.

- Wissel af: elke dag minstens 1 getallenvideo en minstens 1 kaart- of vlaggenvideo. De derde is de vorm die het best loopt. Wissel ook van tijdvak, zodat vorm en tijd los van elkaar te vergelijken zijn.
- Kaart: ook hoofdsteden (k-*), Amerikaanse staten (us), rivieren, eilanden enz. Zie ATLAS.decks in atlas-data.js.
- Vorm (vanaf 29 december 's avonds): 9 tot 13 seconden. Eerst een beeld dat iedereen herkent, dan het echte spel met een vraag en het antwoord, dan een tweede beeld of vraag die open blijft voor de reacties. Stem am_michael.
- Voorbeeld dat de gebruiker goedkeurde: 1229-3-getal (Titanic, "What year is this?"). Scenes staan in scene.js; in de spec: q.scene, q.title, q.after, sceneLen, hold.
- Geen vraag, vlag of land opnieuw als hoofdvraag (zoek in spec/). Al gebruikt in eerdere video's: Jamaica, South Korea, Kenya, Sri Lanka, Kiribati, Brazil, Portugal, Ivory Coast, Slovenia, Seychelles (vlaggen); 3,8 1,0 0,10 2,5 (getallen).
- Geen beweringen in titel of caption die we niet kunnen waarmaken ("99% fails" enz.). De feiten komen uit questions.js.
- Vergelijk video's op dezelfde leeftijd: kijkt nog na 2 en 5 seconden, gemiddeld gekeken, reacties per 100 weergaven, weergaven via For You. Onder ongeveer 100 weergaven is een verschil toeval.
- Verander per dag een ding tegelijk (titel, aantal vragen, moeilijkheid, tempo).

## Eerst nadenken, voor elke video
De gebruiker keurde "Map Drama" af ("snap de video überhaupt niet") en vroeg op 29 december: "denk voortaan even goed na voor elke video". Dus voor het maken eerst een zin in het veld "waarom" van de spec: waarom blijft iemand na 2 seconden kijken? Daarna alle punten langs. Is een antwoord nee, dan niet plaatsen maar iets anders maken.
1. Snapt iemand die Lumbly niet kent hem binnen 1 seconde, ook zonder geluid?
2. Gaat het over iets dat bijna iedereen kent? Geen grap of vraag waarvoor je iets moet weten.
3. Zie je het echte spel, minstens een derde van de tijd, met schuiven of tikken en het antwoord?
4. Zit er maar een idee in?
5. Is er een makkelijke reden om te reageren?
6. Verschilt het eerste beeld duidelijk van de vorige drie video's?
7. Klopt elk feit, en past alle tekst in beeld? Bekijk het overzicht beeld voor beeld.
Plaatsen gaat gewoon volgens het schema, zonder opnieuw om akkoord te vragen. Een heel nieuw soort video eerst aan de gebruiker laten zien.
Uitdaging (mode duel, duel.js): een chat waarin een vriend zijn score stuurt, dan het echte spel en de uitslag tegen elkaar. Zeven vragen uit een categorie, met de gokken van vriend en speler; het spel telt de punten en het script stopt als het verhaal er niet mee klopt. Eerste: spec/duel-a.json (iPhone, 29 december), door de gebruiker goedgekeurd om in de planning mee te lopen: staat klaar als 1230-1-duel (30 december 12:43, TikTok en Instagram). Voor 30 december dus alleen vak 2 en 3 en de slideshow nog maken. De eerste versie (13,6 s, zes vragen in 1,3 s) vond de gebruiker te snel: "Minder snel hoor." Dus geen flitsende vragen, stem op 1.06, elke tekst lang genoeg om rustig te lezen, liever 20 s dan gehaast.
Klaar maar nog niet gebruikt: map reserve/ (vlag-a: vlaggenvideo van 29 december; mist-a: "One country is missing", toont het spel nog niet).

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

## Bezoekers tellen
Sinds 29 december (middag) telt GoatCounter bezoeken en gestarte/afgemaakte rondes. De links in de bio's zijn /?ref=tiktok en /?ref=instagram. Alleen de gebruiker kan de cijfers zien (lumbly.goatcounter.com). Stuurt de gebruiker een screenshot, neem dan mee welke video's spelers opleveren, niet alleen weergaven. Getypte adressen uit een bijschrift hebben geen ref.

## Al klaar (29 december, 's avonds, op verzoek van de gebruiker)
30 en 31 december zijn helemaal voorbereid: 1230-1-duel, 1230-2-kaart, 1230-3-getal, slideshow 1230, 1231-1-kaart, 1231-2-vlag, 1231-3-getal, slideshow 1231. Dus op 29 en 30 december 's avonds NIETS nieuws maken, alleen plaatsen, cijfers bekijken en een kort overzicht sturen. Op 31 december 's avonds 1 januari maken.
"What year is this?" is een serie: de open vraag krijgt de volgende dag het antwoord (Titanic -> maan -> Everest -> Pompeii; 1 januari begint dus met Pompeii, 79 na Chr.).
Titels bij kaart en vlag op een regel houden, anders lopen ze over het voortgangsbalkje.

## Cijfers 30 december, 21:45 (TikTok: weergaven / gem. sec / nog na 2 s / reacties)
kaart 1229-1: 541 / 5,8 / 57% / 5. kaart 1230-2: 159 na 3 uur / 5,4 / 51% / 1. Oreo: 542 / 3,4 / 42% / 0. Titanic (scene): 542 / 3,4 / 34% / 0. duel: 456 na 9 uur / 3,2 / 29% / 0, wel de eerste keer gedeeld.
Elke video stopt rond 540-570 weergaven. Kaart houdt duidelijk het best vast; een scene vooraf maakte de getallenvideo niet beter. Vanaf 1 januari: 2x kaart/vlag en 1x getal.
Instagram: 0 volgers. Slideshows 0 weergaven (ook na 27 uur), Reels 97-141. Slideshows lijken zonder volgers niet verspreid te worden; aan de gebruiker voorgelegd om 18:43 weer een Reel te plaatsen. Zonder antwoord blijft de slideshow.
Windsor geeft bij Instagram soms een time-out terwijl het plaatsen toch lukt: 4-5 minuten wachten en get_action_history bekijken.

## Cijfers 31 december, 21:45
TikTok (weergaven / gem. sec / na 2 s): duel 872 / 9,0 / 29%, meeste weergaven maar niet betrouwbaar: het gemiddelde sprong van 3,2 naar 9,0 terwijl de kijkcurve gelijk bleef, dus misschien vaak herhaald door enkelen. kaart 1230-2 458 / 5,2 / 52%. maan 456 / 3,2 / 38%. kaart Europa 206 na 10 uur / 4,5 / 54%. vlag 155 na 3 uur / 4,3 / 48%, 1 nieuwe volger.
Instagram: Reels 97-141 (duel maar 12), alle drie slideshows 0.
"What year is this?" werkt niet beter (3 keer rond 3,3 s, 0 reacties): voorlopig gestopt, Everest was de laatste.
1 januari: kaart, duel met mama (test of duel echt meer bereik geeft; vak 2 = alleen TikTok), vlag, slideshow hoofdsteden. duel.js kent nu "face" voor andere kleuren van het gezichtje.
TikTok kan ook een time-out geven, zelfs met "succeeded: false" in get_action_history, terwijl de video er toch op komt (1 januari: pas na ruim 5 minuten zichtbaar). Dan 30 minuten wachten en get_data met last_1dT opvragen voordat je opnieuw plaatst.

## Cijfers 1 januari, 21:45
TikTok (weergaven / gem. sec / na 2 s): kaart Iran-Irak 190 na 9 uur / 5,2 / 65% (beste start tot nu toe). duel mama 146 na 4 uur / 3,7 / 33%. Everest 209 / 3,2 / 37%. vlag 206 / 4,3 / 48%. Europa 207 / 4,8 / 55%. Sinds 31 december stopt alles rond 200 in plaats van 450-550.
Instagram: kaarten 125-141, getallen 38-117, duel 12, slideshows 0 (vier keer). Daarom getallen en duel in vak 2 (alleen TikTok), kaart/vlag in vak 1 en 3.
2 januari: kaart met 3 landen (test: korter, zelfde rust), getal over je eigen lichaam (geen jaartal), vlag. Bij kaarten letten op de naamlabels: goed antwoord staat eronder, fout erboven, dus geen landen kiezen die boven elkaar liggen (Niger/Nigeria misleidt).
