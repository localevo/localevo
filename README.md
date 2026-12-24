# Localevo

Website static în limba română pentru https://localevo.ro/. Paginile sunt generate de Astro, cu componente React randate la build și stiluri Tailwind CSS.

## Dezvoltare

Folosește Node.js 22.12 sau mai nou și npm. După o clonare curată rulează `npm ci`. Pentru dezvoltare rulează `npm run dev`.

- `npm run lint` verifică sursele cu ESLint.
- `npm run build-types` rulează TypeScript fără emitere.
- `npm run build` generează directorul `dist` și execută verificările din `scripts/check-build.mjs`.
- `npm run preview` servește build-ul la http://127.0.0.1:4321/ inclusiv pagina 404 și regulile actuale din `_headers`. Variabila PORT permite alegerea altui port. Oprește serverul cu Ctrl+C.

## Întreținere

- Rutele publice și domeniul se află în `src/utils/site.json`. La schimbarea domeniului verifică și `public/robots.txt`.
- Metadatele comune și datele structurate se află în `src/utils/AppConfig.ts`, `src/utils/schema.ts` și `src/templates/Base.astro`. Titlurile serviciilor se editează în paginile respective.
- Politicile sunt în `src/pages/politica-*.md`. Completează datele reale înaintea lansării. Verifică periodic concordanța informațiilor cu serviciile active.
- Resursele publice sunt în `public`. Nu modifica manual fișierele generate în `dist`.

Regulile din `public/_redirects` acoperă adresele vechi website, social-media, instrumente-digitale și organizare, cu și fără extensia .html. Serverul local simulează aceste redirecționări 301 după build.

## Publicare prin infrastructura existentă

**Visual Studio Code → repository GitHub existent → proiect Cloudflare Pages existent → https://localevo.ro/**

### Backup înainte de înlocuire

1. În proiectul Cloudflare existent identifică ramura de producție, directorul rădăcină și ultimul deployment de producție reușit. Notează ID-ul, URL-ul, commit-ul și setările actuale de build într-un loc privat. Verifică dacă publicarea automată este activă.
2. În VS Code clonează repository-ul existent într-un director separat sau actualizează o clonă curată. Verifică adresa remote, ramura, istoricul și absența modificărilor locale cu `git remote -v`, `git status` și `git rev-parse HEAD`. Identifică exact commit-ul servit în producție, chiar dacă diferă de vârful ramurii.
3. Păstrează în afara clonei o copie a surselor anterioare și creează o arhivă Git cu `git bundle create ../localevo-backup.bundle --all`. Verifică arhiva cu `git bundle verify ../localevo-backup.bundle`. Păstrează separat fișierele locale neversionate necesare și configurațiile sensibile, în spațiu privat. Bundle-ul include numai istoricul Git disponibil local.

### Înlocuire și lansare autorizată

1. Creează în clona existentă o ramură de lucru pornită din ramura de producție actualizată. Păstrează directorul .git, istoricul, fluxurile GitHub și configurațiile necesare. Înlocuiește doar sursele vechiului site în directorul urmărit de Cloudflare. Elimină explicit vechile HTML-uri și resursele ieșite din uz după comparație, ca să nu concureze cu redirecționările.
2. Copiază fișierele proiectului filtrate prin .gitignore, inclusiv fișierele ascunse relevante, package-lock.json, .nvmrc, public/_headers și public/_redirects. Nu transfera node_modules, dist, rapoartele interne, copii de siguranță sau secrete. Verifică și fișierele deja urmărite în clona veche, deoarece .gitignore nu le scoate automat din Git.
3. Completează data reală a lansării în ambele politici. Cu Node 22.12+ din seria 22 rulează `npm ci`, `npm run lint`, `npm run build-types`, `npm run build` și `npm run preview`. Verifică politicile și cele opt URL-uri vechi. Controlează lista modificărilor în Source Control, inclusiv fișierele noi, ștergerile și diferențele pregătite pentru commit.
4. În proiectul Cloudflare deja conectat verifică rădăcina cu package.json, comanda `npm run build`, directorul rezultat `dist` și Node 22. Dacă vechiul site folosea alte setări, coordonează actualizarea lor cu înlocuirea surselor și păstrează valorile inițiale pentru revenire. Nu crea un alt proiect, nu reconecta domeniul și nu schimba DNS.
5. Numai la autorizarea lansării, folosește fluxul GitHub existent pentru commit, push și integrarea modificărilor în ramura de producție. Un push poate declanșa automat un preview sau o publicare. Urmărește build-ul, inclusiv postbuild, și verifică pe localevo.ro paginile, răspunsurile 301 fără bucle, destinațiile 200, politicile, sitemap-ul și 404.

### Revenire

În **Cloudflare Pages → proiectul existent → Deployments**, selectează deployment-ul de producție reușit salvat anterior și folosește **Rollback to this deployment**. Confirmă că versiunea veche este servită. Un preview nu este o țintă de rollback. Verifică disponibilitatea deployment-ului înainte de lansare.

Rollback-ul Cloudflare nu schimbă GitHub. Înainte de următoarea publicare, restabilește configurația anterioară de build dacă s-a schimbat și inversează modificarea în GitHub prin Revert și pull request, fără rescrierea istoricului. Dacă deployment-ul vechi nu mai este disponibil, reconstruiește din commit-ul salvat sau din backup cu setările originale. Verifică din nou domeniul și paginile anterioare.

[Documentație Cloudflare Pages pentru rollback](https://developers.cloudflare.com/pages/configuration/rollbacks/)

## Licența temei

Design și cod de bază © [Ixartz](https://github.com/ixartz) și [CreativeDesignsGuru](https://creativedesignsguru.com), distribuite de [ThemeWagon](https://themewagon.com). Păstrează notificarea [MIT](LICENSE) la redistribuire. Aceasta privește tema de bază. Marca, textele, imaginile și siglele terților au drepturi proprii.
