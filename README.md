# All-in-Web KPI break-even

Markedsføringsøkonomi-simulator til kunder. Live: [https://udregn-tal.all-in-web.dk](https://udregn-tal.all-in-web.dk)

Ændringer på `main` bygges og lægges op automatisk via GitHub Actions.

```bash
npm install
npm run dev
npm test
```

Åbn [http://localhost:5173](http://localhost:5173). Tal gemmes i `localStorage`.

## Subdomæne

DNS hos Curanet (navneservere `ns1.curanet.dk` / `ns2.curanet.dk`):

```txt
CNAME  udregn-tal  DevSkov.github.io
```

Lad feltet "alias / hostname" være `udregn-tal`, og peg på `DevSkov.github.io.` (med punktum, hvis panelet kræver det). HTTPS aktiveres af GitHub Pages, når DNS er slået igennem.
