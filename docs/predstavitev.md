# KartLiga – predstavitev (5–7 minut)

Kratek scenarij za predstavitev projekta. Vsaka točka je ena prosojnica ali en korak v živi predstavitvi.

## 1. Kaj je KartLiga (30 s)
- Spletna aplikacija za amatersko karting ligo: prijave na dirke, rezultati in lestvica na enem mestu.
- Problem: lige se vodijo v Excelu in WhatsApp skupinah, točke se računajo ročno, lestvica zamuja.
- Posnetek: `posnetki/01-domov.png`

## 2. Komu je namenjena in vloge (30 s)
- Obiskovalec (gleda), voznik (se prijavlja na dirke), sodnik (vnaša rezultate), administrator (upravlja ligo).
- Pokaži tabelo vlog v README (poglavje 3).

## 3. Živi prikaz (3 min)
1. **Domov:** odštevanje do naslednje dirke, stopničke, koledar sezone z zmagovalci in rekordom, zadnja dirka.
2. **Prvenstvo:** filter Junior / Senior (čipi), zavihek Ekipe, razlaga točkovanja (harmonika).
3. **Prijava** kot `luka@kartliga.si` → odpri **VN Ljubljane** → *Prijavi me na dirko* → obvestilo in vrstica zasedenosti se posodobi.
4. **Preklopi vlogo** v nogi → *Sodnik* → *Vnos rezultatov*: vpiši nekaj časov, pokaži sprotne točke in kazen +5 s.
5. *Potrdi rezultate* → dirka je končana → **Prvenstvo** pokaže novo lestvico.
6. **Profil voznika:** statistika in graf uvrstitev.
7. Pomanjšaj okno ali odpri na telefonu: meni ob strani, skriti stolpci tabel.

## 4. Kako je narejena (1,5 min)
- Angular 22: samostojne komponente, signali (`signal`, `computed`, `linkedSignal`), lenobno nalaganje strani, `roleGuard`.
- 24 komponent, 10 večkratno uporabljenih (`RaceCard`, `DriverRow`, `StatTile`, `StatusBadge` …). Pokaži hierarhijo v README (poglavje 7).
- Angular Material: 17 vrst komponent (toolbar, sidenav, tabs, chips, table, slide-toggle, snack-bar …).
- Font Awesome: 30 ikon, uvoženih v TypeScript in prikazanih z `<fa-icon>`.
- Obrazci s Signal Forms, testi z Vitest, dostopnost preverjena z axe.

## 5. Kaj manjka in naprej (30 s)
- Ni zaledja in baze: podatki se ob osvežitvi ponastavijo, prijava je demo.
- Naslednji korak: Node.js + PostgreSQL, prava prijava z JWT, samodejna čakalna vrsta.

## Pogosta vprašanja
- **Zakaj se točke spremenijo takoj?** `standings` je `computed` signal, ki se preračuna ob vsaki spremembi rezultatov.
- **Kako je zaščitena stran za sodnika?** `roleGuard` preveri vlogo in neprijavljenega uporabnika preusmeri na prijavo.
- **Kaj se zgodi s kaznijo?** Kazen se prišteje k zaostanku, nato se vozniki na novo razvrstijo.
