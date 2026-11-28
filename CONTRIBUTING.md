# Contribuie la Rezolvări pbinfo

Mulțumim că vrei să contribui! Acest ghid explică cum funcționează proiectul și cum poți adăuga sau îmbunătăți rezolvări.

## Cuprins

- [Pregătirea mediului](#pregătirea-mediului)
- [Structura proiectului](#structura-proiectului)
- [Cum adaugi o rezolvare nouă](#cum-adaugi-o-rezolvare-nouă)
- [Cum adaugi o problemă „curată” (cu metadate)](#cum-adaugi-o-problemă-curată-cu-metadate)
- [Convenții de cod](#convenții-de-cod)
- [Verificări înainte de commit](#verificări-înainte-de-commit)
- [Pull Request](#pull-request)
- [Licență](#licență)

## Pregătirea mediului

Ai nevoie de Node.js (recomandat LTS) și npm.

```bash
npm install
npm run dev
```

Deschide adresa afișată în terminal pentru a vedea site-ul în dezvoltare.

## Structura proiectului

```
src/
  data/
    problems.ts        # definiția tipului Problem + problemele „curate” (metadate)
    solutions.ts       # încarcă automat fișierele .cpp din „rezolvari pbinfo/”
  routes/              # paginile (TanStack Router, rutare pe fișiere)
    index.tsx          # pagina principală
    problema.$id.tsx   # pagina de detaliu a unei probleme
    categorii.tsx      # listarea pe categorii
  components/          # componente UI reutilizabile
rezolvari pbinfo/      # fișierele de soluție, denumite <id>.cpp
```

Punctul cheie: fișierele `.cpp` din folderul `rezolvari pbinfo/` sunt încărcate automat
prin `import.meta.glob` în `src/data/solutions.ts`. Nu trebuie să le înregistrezi manual
în altă parte — doar le adaugi în folder.

## Cum adaugi o rezolvare nouă

1. Creează un fișier nou în folderul `rezolvari pbinfo/` denumit exact cu **ID-ul problemei de pe pbinfo.ro**, de exemplu `1234.cpp`.
2. Scrie soluția în C++ (vezi convențiile de mai jos).
3. Salvează și pornește `npm run dev` — problema apare automat în listă și pe pagina `/problema/1234`.

Dacă ID-ul nu există deja în `src/data/problems.ts`, va apărea automat ca problemă de tip
„Arhivă PbInfo”, cu titlul `Problema #<id>` și fără metadate suplimentare.

## Cum adaugi o problemă „curată” (cu metadate)

Pentru problemele importante vrem și un titlu, enunț, dificultate și categorie. Editează
`src/data/problems.ts` și adaugă un obiect în array-ul `PROBLEMS`:

```ts
{
  id: 1234,
  slug: "nume-rezolvare",
  title: "Titlul problemei",
  difficulty: "usor", // "usor" | "mediu" | "greu"
  category: "Vectori", // vezi tipul Category din problems.ts
  statement: "Enunțul problemei, cât se poate de clar.",
  explanation: ["Pasul 1.", "Pasul 2."],
  complexity: "O(n)",
  code: `#include <iostream>\n// ...`,
  likes: 0,
}
```

Câmpul `code` este opțional aici: dacă lipsește, se folosește automat soluția din
`rezolvari pbinfo/<id>.cpp`. Categoriile disponibile sunt definite în `CATEGORIES`, iar
gruparea pe clase în `CATEGORY_BY_CLASS` (același fișier).

## Convenții de cod

**C++ (fișierele `.cpp`)**

- Denumire fișier: `<id>.cpp` (doar cifre, fără spații).
- Include `using namespace std;` și o singură funcție `main`.
- Cod lizibil, indentat consecvent (4 spații).
- Evită dependențe externe; stick la STL standard.

**TypeScript / React**

- Respectă stilul existent (componente funcționale, `Tailwind CSS` pentru stilizare).
- Folosește aliasul `@/` pentru importuri din `src/`.
- Nu adăuga comentarii inutile; codul trebuie să fie clar prin el însuși.

## Verificări înainte de commit

Rulează aceste comenzi și asigură-te că trec fără erori:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

Formatarea se face cu Prettier:

```bash
npm run format
```

## Pull Request

1. Fă fork la repository și clonează-l local.
2. Creează o ramură: `git checkout -b feature/nume-predicativ`.
3. Fă modificările și commit cu mesaje clare și concise.
4. Deschide un Pull Request către ramura principală, descriind ce ai adăugat/îmbunătățit.
5. Așteaptă review-ul — contribuțiile sunt binevenite și apreciate!

Pentru întrebări sau sugestii, contactează dezvoltatorul pe
[LinkedIn](https://www.linkedin.com/in/itsiamdev) sau deschide un issue pe GitHub.

## Licență

Contribuind, ești de acord ca modificările tale să fie distribuite sub aceeași licență
ca proiectul. Vezi [LICENSE](./LICENSE).