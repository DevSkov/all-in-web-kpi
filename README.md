# All-in-Web annonceberegner

Den aktive beregner ligger på [all-in-web.dk/annonceberegner](https://all-in-web.dk/annonceberegner). Hjemmesiden og Kundehub linker til samme adresse.

Det offentlige GitHub Pages-site videresender kun til undersiden. Det sender hverken URL-parametre eller brugerens tidligere gemte tal med. Gamle tal bliver liggende i browseren på det gamle domæne.

Vedligehold beregneren i All-in-Webs Next.js-projekt under `src/app/(site)/annonceberegner` og `src/components/annonceberegner`. Ændringer her i GitHub-projektet opdaterer kun det gamle site.

Den oprindelige app kan stadig køres lokalt med `npm ci` og `npm run dev`. Kør testene med `npm test`.
