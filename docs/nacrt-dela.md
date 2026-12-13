# KartLiga – načrt dela

Naloge so razdeljene po tednih. Vsako nalogo prenesi kot kartico v **GitHub Projects** (ali Trello / MS Planner) in ji nastavi stanje.

**Stanja:** `Načrtovano` → `V delu` → `Zaključeno`
**Odgovorna oseba:** jaz (samostojno delo)

> Roki so predlog in so prilagojeni začetku dela 14. 12. 2026. Če ima učitelj druge datume, jih spremeni.

## 1. teden – Načrtovanje projekta (rok: 20. 12. 2026)

| # | Naloga | Opis | Stanje |
|---|---|---|---|
| 1.1 | Izbira ideje in imena | Karting liga »KartLiga« | Zaključeno |
| 1.2 | Opis problema in ciljne skupine | Poglavji 1 in 2 v README | Zaključeno |
| 1.3 | Vloge in pravice | Tabela vlog: obiskovalec, voznik, sodnik, admin | Zaključeno |
| 1.4 | Funkcionalnosti | Avtentikacija, avtorizacija, 4 posebne funkcionalnosti | Zaključeno |
| 1.5 | Podatkovni model | Tabele in povezave (ER diagram) | Zaključeno |
| 1.6 | Osnutki zaslonov | `docs/osnutki-zaslonov.html` | Zaključeno |
| 1.7 | Seznam in hierarhija komponent | Poglavje 7 v README | Zaključeno |
| 1.8 | Ustvarjanje Angular projekta | `ng new kartliga` | Zaključeno |
| 1.9 | Nastavitev orodja za naloge | GitHub Projects z vsemi nalogami iz tega dokumenta | **Naredi sam** |
| 1.10 | Objava na GitHubu | Nov repozitorij, prvi `git push` | **Naredi sam** |

## 2. teden – Osnovna struktura s komponentami (rok: 27. 12. 2026)

Omejitev: brez `@if`, `@for`, `*ngIf`, `*ngFor`, vsebina je statična.

| # | Naloga | Opis | Stanje |
|---|---|---|---|
| 2.1 | Ustvari komponente | Komponente v mapah `layout/`, `shared/` in `pages/` (struktura kot pri `ng generate component`) | Zaključeno |
| 2.2 | Postavitev strani | `App` z glavo, `<router-outlet>` in nogo | Zaključeno |
| 2.3 | `SiteHeader` | Logotip in navigacija s povezavami `routerLink` | Zaključeno |
| 2.4 | `SiteFooter` | Kontakt in povezave | Zaključeno |
| 2.5 | Poti (routes) | Vse poti iz poglavja 6 v README | Zaključeno |
| 2.6 | `RaceCard`, `StatTile`, `PageHeader` | Prve skupne komponente, vključene s selektorji | Zaključeno |
| 2.7 | Osnovne strani | Domov, Prvenstvo, Dirke, O ligi s statično vsebino | Zaključeno |
| 2.8 | Dnevnik | Zapis 2. tedna v README | Zaključeno |

## 3. teden – Razširitev uporabniškega vmesnika (rok: 3. 1. 2027)

| # | Naloga | Opis | Stanje |
|---|---|---|---|
| 3.1 | Obrazec za prijavo | `LoginPage` s Signal Forms in preverjanjem polj | Zaključeno |
| 3.2 | Obrazec za registracijo | `RegisterPage` s Signal Forms in preverjanjem polj | Zaključeno |
| 3.3 | Podrobnosti dirke | `RaceDetailPage` s seznamom prijavljenih in rezultati | Zaključeno |
| 3.4 | Profil voznika | `DriverProfilePage` s statistiko | Zaključeno |
| 3.5 | Vnos rezultatov | `ResultsEditorPage` za sodnika | Zaključeno |
| 3.6 | Admin plošča | `AdminPage` | Zaključeno |
| 3.7 | Barve, pisave, razmiki | Skupne CSS spremenljivke v `styles.css` | Zaključeno |
| 3.8 | Preverjanje na telefonu | Prikaz pri širini 375 px | Zaključeno |
| 3.9 | Dnevnik | Zapis 3. tedna v README | Zaključeno |

## 4. teden – Dodelava komponent in oblikovanja (rok: 10. 1. 2027)

| # | Naloga | Opis | Stanje |
|---|---|---|---|
| 4.1 | Pregled podvajanja | Poišči ponovljen HTML in CSS | Zaključeno |
| 4.2 | `DriverRow`, `StatusBadge`, `Podium` | Nove skupne komponente | Zaključeno |
| 4.3 | Vhodni podatki komponent | `input()` za RaceCard, StatTile, DriverRow | Zaključeno |
| 4.4 | Odzivnost | Meni za telefon, mreže kartic | Zaključeno |
| 4.5 | Vizualna hierarhija | Naslovi, poudarki, kontrast | Zaključeno |
| 4.6 | Primerjava z načrtom | Preveri README in posodobi seznam komponent | Zaključeno |

## 5. teden – Angular Material in Font Awesome (rok: 17. 1. 2027)

| # | Naloga | Opis | Stanje |
|---|---|---|---|
| 5.1 | Namestitev Angular Material | `ng add @angular/material`, izbira teme | Zaključeno |
| 5.2 | Material komponente | Toolbar, card, tabs, table, form field, chips, button | Zaključeno |
| 5.3 | Namestitev Font Awesome | `@fortawesome/angular-fontawesome` in paket ikon | Zaključeno |
| 5.4 | Ikone | Najmanj 5 ikon, uvoženih v TS, prikazanih z `<fa-icon>` | Zaključeno |
| 5.5 | Enoten slog | Uskladi Material temo z barvami aplikacije | Zaključeno |
| 5.6 | Dnevnik | Zapis 5. tedna v README | Zaključeno |

## 6. teden – Zaključek in oddaja (rok: 24. 1. 2027)

| # | Naloga | Opis | Stanje |
|---|---|---|---|
| 6.1 | Gradnja brez napak | `npm run build` in `npm test` | Zaključeno |
| 6.2 | Pregled vseh zaslonov | Računalnik in telefon | Zaključeno |
| 6.3 | Posnetki zaslona | Vse glavne strani za oddajo | Zaključeno |
| 6.4 | Dokončanje README | Dnevnik, nadaljnji razvoj | Zaključeno |
| 6.5 | Posodobitev nalog | Vsa stanja v GitHub Projects | **Naredi sam** |
| 6.6 | Predstavitev | Kratka predstavitev aplikacije in komponent (`docs/predstavitev.md`) | Zaključeno |
| 6.7 | Oddaja v Moodle | Povezava do repozitorija, osnutki, načrt, posnetki | **Naredi sam** |
