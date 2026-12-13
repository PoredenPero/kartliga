# KartLiga

KartLiga je spletna aplikacija za vodenje amaterske karting lige. Vozniki se prijavljajo na dirke, sodniki vnašajo rezultate, aplikacija pa sama izračuna točke in lestvico prvenstva.

> **Stanje projekta:** končan čelni del (Angular 22, Angular Material, Font Awesome) za vseh 6 tednov. Podatki so statični in živijo v pomnilniku brskalnika, prijava je demo (gesla se ne preverjajo). Zaledje (Node.js), podatkovna baza in prava prijava so načrtovani za poznejši razvoj.

![Domača stran KartLiga](docs/posnetki/01-domov.png)

---

## 1. Problem, ki ga aplikacija rešuje

Amaterske karting lige (prijatelji, podjetja, lokalni klubi) se največkrat vodijo v Excelu, prek WhatsApp skupin in na listkih ob progi:

- prijave na dirko se zbirajo ročno, zato pogosto ni jasno, koliko mest je še prostih,
- časi krogov se prepisujejo iz izpisa proge v tabelo, pri tem pa pride do napak,
- točke prvenstva se računajo ročno, lestvica pa je posodobljena šele čez nekaj dni,
- vozniki nimajo pregleda nad svojo statistiko (najhitrejši krog, uvrstitve, napredek).

KartLiga vse to združi na enem mestu: prijava na dirko, vnos in potrditev rezultatov, samodejna lestvica in profil vsakega voznika.

## 2. Ciljna skupina

- **Vozniki** amaterskih karting lig (od 14 let naprej): želijo se hitro prijaviti na dirko in spremljati svoje rezultate.
- **Organizatorji lig** (klubi, karting centri, podjetja za team building): želijo manj ročnega dela s prijavami in točkovanjem.
- **Sodniki in časomerilci**: potrebujejo preprost vnos časov in kazni.
- **Obiskovalci** (družina, prijatelji): želijo videti lestvico in rezultate brez prijave.

## 3. Uporabniške vloge in pravice

| Pravica | Obiskovalec | Voznik | Sodnik | Administrator |
|---|:-:|:-:|:-:|:-:|
| Ogled lestvice, koledarja dirk in rezultatov | ✓ | ✓ | ✓ | ✓ |
| Ogled profilov voznikov | ✓ | ✓ | ✓ | ✓ |
| Registracija in prijava v aplikacijo | ✓ | – | – | – |
| Urejanje lastnega profila (startna številka, ekipa, slika) | – | ✓ | ✓ | ✓ |
| Prijava na dirko in odjava z nje | – | ✓ | – | – |
| Vnos časov, kazni in potrditev rezultatov dirke | – | – | ✓ | ✓ |
| Ustvarjanje sezon, dirk, prog in razredov | – | – | – | ✓ |
| Dodeljevanje vlog uporabnikom (npr. sodnik) | – | – | – | ✓ |

Obiskovalec ni prijavljen uporabnik. V podatkovni bazi so shranjene tri vloge: `voznik`, `sodnik` in `admin`.

## 4. Funkcionalnosti

### Avtentikacija in avtorizacija
- Registracija (ime, priimek, e-pošta, geslo, razred).
- Prijava in odjava.
- Dostop do strani glede na vlogo (npr. vnos rezultatov vidita samo sodnik in admin). Strani `/sodnik/...` in `/admin` varuje `roleGuard`, ki neprijavljenega uporabnika preusmeri na prijavo.
- Prijava je **demo**: gesla se ne preverjajo, uporabnik se hrani v `sessionStorage`. Demo računi so opisani v poglavju 9.

### Posebne funkcionalnosti
1. **Prijava na dirko z omejenim številom mest** ✅ Vsaka dirka ima največje število voznikov, zasedenost kaže vrstica napredka (zelena, rumena, rdeča). Voznik se prijavi in odjavi z enim klikom. Ko je dirka polna, se gumb spremeni v »Vpiši me v čakalno vrsto« (samodejni premik s čakalne vrste še ni narejen).
2. **Vnos in potrditev rezultatov** ✅ Sodnik vpiše najhitrejši krog in zaostanek (oblika `42,318`) ali uvozi CSV datoteko časomerilnega sistema, izbere kazen (+5 s ali +10 s) in potrdi rezultate. Mesta, točke in najhitrejši krog se računajo sproti, napačni časi so označeni z rdečo.
3. **Samodejna lestvica prvenstva** ✅ Po potrditvi rezultatov aplikacija sama prišteje točke (25, 18, 15, 12, 10, 8, 6, 4, 2, 1 in +1 točka za najhitrejši krog). Lestvico je mogoče filtrirati po razredu (junior, senior), na drugem zavihku je lestvica ekip.
4. **Profil voznika s statistiko** ✅ Število dirk, zmage, stopničke, najhitrejši krog, animiran graf uvrstitev po dirkah in rezultati vseh dirk sezone.
5. **Odštevanje do naslednje dirke** ✅ Na domači strani in na strani dirke teče odštevalnik (dnevi, ure, minute, sekunde).

### Informacijske vsebine
- **O ligi:** opis lige, pravila, točkovanje, razredi.
- **Proge:** seznam prog z naslovom in dolžino.
- **Kontakt:** e-pošta organizatorja, obrazec za sporočilo.

### Uporabniški vmesnik
- Enotna glava z navigacijo in noga na vseh straneh, na telefonu stranski meni (`mat-sidenav`).
- Prilagoditev za računalnik, tablico in telefon (vozniki aplikacijo največ uporabljajo na telefonu ob progi).
- Temen slog po vzoru dirkalne TV-grafike in časomerilnih tabel: ostri robovi, ploske barve brez gradientov, lestvice kot tabla z vrsticami, startne številke na tablicah v barvi ekipe. Pisava Barlow Condensed za naslove, Inter za besedilo; rdeča je glavna barva, vijolična za najhitrejši krog, zlata za vodilnega.
- Animacije: pojavljanje kartic in vrstic, izris obrisa proge in grafa, dvig stopničk, menjava številk v odštevalniku, prehodi med stranmi (View Transitions). Kdor ima v sistemu vklopljeno »manj gibanja«, animacij ne vidi.
- Dostopnost: povezava »Preskoči na vsebino«, viden fokus, opisi za bralnike zaslona. Vse strani prestanejo preverjanje z orodjem **axe** (WCAG 2.1 AA).

## 5. Podatkovni model

```mermaid
erDiagram
    UPORABNIK ||--o| VOZNIK : "je lahko"
    EKIPA ||--o{ VOZNIK : "ima"
    RAZRED ||--o{ VOZNIK : "vključuje"
    SEZONA ||--o{ DIRKA : "vsebuje"
    PROGA ||--o{ DIRKA : "gosti"
    DIRKA ||--o{ PRIJAVA : "ima"
    VOZNIK ||--o{ PRIJAVA : "odda"
    DIRKA ||--o{ REZULTAT : "ima"
    VOZNIK ||--o{ REZULTAT : "doseže"
    UPORABNIK ||--o{ REZULTAT : "potrdi (sodnik)"
```

| Tabela | Glavni podatki | Povezave |
|---|---|---|
| `Uporabnik` | id, ime, priimek, e-pošta, geslo (zgoščeno), vloga, datum registracije | 1 : 0..1 z `Voznik` |
| `Voznik` | id, startna številka, datum rojstva, slika | pripada enemu `Uporabniku`, eni `Ekipi` in enemu `Razredu` |
| `Ekipa` | id, ime, barva | ima več `Voznikov` |
| `Razred` | id, ime (junior, senior), opis | ima več `Voznikov` |
| `Proga` | id, ime, kraj, dolžina v metrih | na njej je več `Dirk` |
| `Sezona` | id, leto, ime, aktivna (da/ne) | ima več `Dirk` |
| `Dirka` | id, ime, datum in ura, največ mest, stanje (prijave odprte, zaprte, končana) | pripada `Sezoni` in `Progi` |
| `Prijava` | id, čas prijave, stanje (potrjena, čakalna vrsta, odjavljena) | povezuje `Voznika` in `Dirko` |
| `Rezultat` | id, seja (kvalifikacije, finale), mesto, najhitrejši krog (ms), skupni čas (ms), kazen (s), točke | povezuje `Voznika` in `Dirko`, potrdi ga `Uporabnik` z vlogo sodnik |

## 6. Prikazi (strani) in poti

| Pot | Prikaz | Kdo ga vidi |
|---|---|---|
| `/` | Domov: stopničke vodilnih, naslednja dirka, zadnji rezultati | vsi |
| `/prvenstvo` | Lestvica prvenstva s filtrom po razredu in lestvica ekip | vsi |
| `/dirke` | Koledar dirk sezone s karticami in stanjem prijav | vsi |
| `/dirke/:id` | Podrobnosti dirke: proga, prijavljeni vozniki, rezultati | vsi |
| `/vozniki` | Seznam voznikov z iskanjem | vsi |
| `/vozniki/:id` | Profil voznika s statistiko | vsi |
| `/prijava`, `/registracija` | Obrazca za prijavo in registracijo | obiskovalec |
| `/sodnik/dirke/:id` | Vnos časov, kazni in potrditev rezultatov | sodnik, admin |
| `/admin` | Pregled lige, odpiranje in zapiranje prijav na dirke, seznam uporabnikov z vlogami | admin |
| `/o-ligi` | Pravila, proge, kontaktni obrazec | vsi |
| `/**` | Stran 404 »Zapeljal si s proge« | vsi |

Vse strani se nalagajo lenobno (`loadComponent`), vsaka ima svoj naslov v zavihku brskalnika.

Prvi osnutki glavnih zaslonov (1. teden) so v [`docs/osnutki-zaslonov.html`](docs/osnutki-zaslonov.html) (odpreš v brskalniku) in kot slika v [`docs/osnutki-zaslonov.png`](docs/osnutki-zaslonov.png).

## 7. Angular komponente

Vse komponente so samostojne (standalone), podatke dobijo z `input()`, stanje pa je v signalih (`signal`, `computed`, `linkedSignal`).

### Hierarhija

```
App                              sidenav za telefon, povezava »Preskoči na vsebino«
├── SiteHeader                   glava: logotip, navigacija, meni uporabnika
├── <router-outlet>
│   ├── HomePage                 Domov
│   │   ├── Countdown            odštevanje do naslednje dirke
│   │   ├── Podium               prvi trije v prvenstvu
│   │   ├── (koledar sezone)     vseh 8 krogov z zmagovalci in naslednjo dirko
│   │   └── DriverRow ×5         zadnja dirka
│   ├── StandingsPage            Prvenstvo (zavihka Vozniki / Ekipe)
│   │   ├── PageHeader
│   │   └── DriverRow ×n
│   ├── RacesPage                Koledar dirk
│   │   ├── PageHeader
│   │   └── RaceCard ×n
│   │       ├── TrackOutline
│   │       └── StatusBadge
│   ├── RaceDetailPage           Podrobnosti dirke
│   │   ├── StatusBadge, Countdown, TrackOutline
│   │   ├── DriverRow ×n         rezultati
│   │   └── DriverCard ×n        prijavljeni vozniki
│   ├── DriversPage              Seznam voznikov z iskanjem
│   │   └── DriverCard ×n
│   ├── DriverProfilePage        Profil voznika
│   │   ├── StatusBadge, StatTile ×4
│   │   └── RaceCard ×n          dirke, na katere je prijavljen
│   ├── LoginPage / RegisterPage
│   │   └── AuthShell            skupni okvir obeh obrazcev
│   ├── ResultsEditorPage        Sodnik: vnos rezultatov
│   │   ├── PageHeader, StatusBadge
│   │   └── DriverRow ×n         vrstice z vnosnimi polji
│   ├── AdminPage                Administracija
│   │   ├── PageHeader, StatTile ×4
│   │   └── StatusBadge
│   ├── AboutPage                O ligi
│   │   ├── PageHeader
│   │   └── TrackOutline ×5
│   └── NotFoundPage             404
└── SiteFooter                   noga: povezave, kontakt, preklop vloge (demo)
```

### Seznam komponent

| Komponenta | Mapa | Opis | Kje je uporabljena |
|---|---|---|---|
| `SiteHeader` | `layout/` | logotip, navigacija, prijava ali meni uporabnika | vse strani |
| `SiteFooter` | `layout/` | povezave, kontakt, demo preklop vloge | vse strani |
| `PageHeader` | `shared/` | **večkratna**: nadnaslov, naslov, opis in prostor za gumbe | Prvenstvo, Dirke, Vnos rezultatov, Admin, O ligi |
| `RaceCard` | `shared/` | **večkratna**: kartica dirke z obrisom proge, datumom, zasedenostjo in gumbom | Dirke, Profil voznika |
| `DriverRow` | `shared/` | **večkratna**: vrstica voznika (mesto, barva ekipe, številka, ime) + poljubni stolpci | Domov, Prvenstvo, Dirka, Vnos rezultatov |
| `DriverCard` | `shared/` | **večkratna**: kartica voznika z veliko številko v barvi ekipe | Vozniki, Dirka |
| `StatTile` | `shared/` | **večkratna**: podatek z ikono, oznako in veliko vrednostjo | Profil voznika, Admin |
| `StatusBadge` | `shared/` | **večkratna**: barvna oznaka stanja ali vloge | RaceCard, Dirka, Profil, Vnos rezultatov, Admin, glava |
| `TrackOutline` | `shared/` | **večkratna**: SVG obris proge z animacijo izrisa | RaceCard, Dirka, O ligi |
| `Countdown` | `shared/` | **večkratna**: odštevanje do datuma | Domov, Dirka |
| `AuthShell` | `shared/` | **večkratna**: okvir obrazca s preklopom Prijava / Registracija | Prijava, Registracija |
| `Podium` | `shared/` | stopničke s prvimi tremi | Domov |
| `HomePage` | `pages/home/` | domača stran s koledarjem sezone | `/` |
| `StandingsPage` | `pages/standings/` | lestvica prvenstva | `/prvenstvo` |
| `RacesPage` | `pages/races/` | koledar dirk | `/dirke` |
| `RaceDetailPage` | `pages/race-detail/` | podrobnosti, prijava in rezultati dirke | `/dirke/:id` |
| `DriversPage` | `pages/drivers/` | seznam voznikov z iskanjem | `/vozniki` |
| `DriverProfilePage` | `pages/driver-profile/` | profil in statistika voznika | `/vozniki/:id` |
| `LoginPage` | `pages/login/` | obrazec za prijavo | `/prijava` |
| `RegisterPage` | `pages/register/` | obrazec za registracijo | `/registracija` |
| `ResultsEditorPage` | `pages/results-editor/` | vnos časov in kazni za sodnika | `/sodnik/dirke/:id` |
| `AdminPage` | `pages/admin/` | administracija lige | `/admin` |
| `AboutPage` | `pages/about/` | pravila, proge, kontakt | `/o-ligi` |
| `NotFoundPage` | `pages/not-found/` | stran 404 | `/**` |

Skupaj **24 komponent** (+ korenska `App`), od tega **10 večkratno uporabljenih** v `shared/`.

### Storitve in pomožne datoteke (`core/`)

| Datoteka | Namen |
|---|---|
| `league.service.ts` | `LeagueService`: podatki lige v signalih, izračun lestvice, statistike, prijave in potrjevanje rezultatov |
| `auth.service.ts` | `AuthService`: demo prijava, odjava, registracija in vloga uporabnika |
| `role.guard.ts` | `roleGuard`: zaščita poti glede na vlogo |
| `league-data.ts` | statični podatki: 6 ekip, 12 voznikov, 5 prog, 8 dirk, demo uporabniki |
| `models.ts` | TypeScript tipi (Driver, Race, RaceResult …) po podatkovnem modelu |
| `format.ts`, `race-status.ts` | oblikovanje časov in datumov, slovenska množina, stanje dirke |

## 8. Tehnologije in knjižnice

| Področje | Tehnologija | Stanje |
|---|---|---|
| Čelni del | Angular 22, TypeScript, HTML, CSS | v uporabi |
| Obrazci | Signal Forms (`@angular/forms/signals`) | v uporabi |
| Komponente uporabniškega vmesnika | Angular Material 22 (tema M3, prilagojena barvam lige) | v uporabi |
| Ikone | Font Awesome 7 (`@fortawesome/angular-fontawesome`, `free-solid-svg-icons`) | v uporabi |
| Testi | Vitest, axe-core (dostopnost) | v uporabi |
| Zaledje | Node.js z Express | poznejši razvoj |
| Podatkovna baza | PostgreSQL | poznejši razvoj |
| Avtentikacija | JWT žetoni, gesla zgoščena z bcrypt | poznejši razvoj |
| Spremljanje nalog | GitHub Projects (glej [`docs/nacrt-dela.md`](docs/nacrt-dela.md)) | v uporabi |

### Uporabljene Angular Material komponente

| Material | Kje |
|---|---|
| `mat-toolbar` | glava strani |
| `mat-sidenav` | meni na telefonu |
| `mat-menu` | meni uporabnika, preklop vloge v nogi |
| `mat-button` (flat, stroked, icon) | gumbi po celotni aplikaciji |
| `mat-card` | kartica dirke (`RaceCard`) |
| `mat-progress-bar` | zasedenost mest na dirki |
| `mat-tab-group` | Prvenstvo (Vozniki / Ekipe), Dirke (Prihajajoče / Končane) |
| `mat-chip-listbox` | filter razreda na lestvici, izbira razreda pri registraciji |
| `mat-expansion-panel` / `mat-accordion` | razlaga točkovanja, pravila lige |
| `mat-form-field` + `matInput` | prijava, registracija, iskanje voznikov, kontakt |
| `mat-select` | izbira kazni pri vnosu rezultatov |
| `mat-checkbox` | strinjanje s pravili pri registraciji |
| `mat-slide-toggle` | odpiranje prijav v administraciji |
| `mat-table` | dirke in uporabniki v administraciji |
| `MatSnackBar` | obvestila (prijava, potrditev rezultatov, poslano sporočilo) |
| `matTooltip` | gumb za vnos rezultatov na strani dirke |
| `mat-divider` | meni uporabnika |

### Uporabljene Font Awesome ikone

Vse ikone so uvožene v TypeScript datotekah in prikazane s komponento `<fa-icon [icon]="...">` (brez CDN in brez `<i class="fa">`):

`faFlagCheckered`, `faTrophy`, `faMedal`, `faStopwatch`, `faCalendarDays`, `faLocationDot`, `faRoad`, `faUsers`, `faPeopleGroup`, `faGavel`, `faUser`, `faUserPlus`, `faUserGear`, `faUserShield`, `faRightToBracket`, `faRightFromBracket`, `faBars`, `faChevronDown`, `faArrowLeft`, `faArrowRight`, `faMagnifyingGlass`, `faCheck`, `faUpload`, `faCircleExclamation`, `faCircleInfo`, `faEnvelope`, `faPhone`, `faPaperPlane`, `faRoute`, `faGaugeHigh` (30 ikon).

## 9. Namestitev in zagon

Potrebuješ [Node.js](https://nodejs.org/) (različico 22 ali novejšo) in npm.

```bash
git clone <povezava-do-repozitorija>
cd kartliga
npm install
npm start
```

Aplikacija se odpre na `http://localhost:4200/`.

### Demo računi

Geslo je poljubno (vsaj 6 znakov). Na strani za prijavo lahko račun izbereš s klikom.

| E-pošta | Vloga | Kaj lahko preizkusiš |
|---|---|---|
| `luka@kartliga.si` | voznik | prijava in odjava z dirke, »Moj profil« |
| `sodnik@kartliga.si` | sodnik | vnos rezultatov (`/sodnik/dirke/5`) |
| `admin@kartliga.si` | administrator | administracija (`/admin`) in vnos rezultatov |

Vlogo lahko hitro zamenjaš tudi z gumbom **Preklopi vlogo** v nogi strani. Podatki se ob osvežitvi strani ponastavijo (ni podatkovne baze), prijavljeni uporabnik pa ostane.

Drugi ukazi:

| Ukaz | Kaj naredi |
|---|---|
| `npm run build` | prevede aplikacijo v mapo `dist/` |
| `npm test` | zažene teste (Vitest): lestvica, točke, kazni, prijave na dirko, pretvorba časov |
| `npx ng generate component ime` | ustvari novo komponento |

### Posnetki zaslona

Vsi posnetki so v mapi [`docs/posnetki/`](docs/posnetki/).

| Računalnik | |
|---|---|
| ![Prvenstvo](docs/posnetki/02-prvenstvo.png) | ![Dirka s prijavo](docs/posnetki/04-dirka-prijava.png) |
| ![Profil voznika](docs/posnetki/07-profil-voznika.png) | ![Vnos rezultatov](docs/posnetki/10-vnos-rezultatov.png) |
| ![Administracija](docs/posnetki/11-administracija.png) | ![Registracija](docs/posnetki/09-registracija.png) |

| Telefon | | |
|---|---|---|
| ![Telefon – prvenstvo](docs/posnetki/21-telefon-prvenstvo.png) | ![Telefon – dirka](docs/posnetki/22-telefon-dirka.png) | ![Telefon – profil](docs/posnetki/23-telefon-profil.png) |

## 10. Tedenski dnevnik napredka

### 1. teden – Načrtovanje projekta
- **Načrtovano:** izbira ideje, opis problema in ciljne skupine, vloge, funkcionalnosti, podatkovni model, osnutki zaslonov, seznam komponent, načrt dela, nov Angular projekt.
- **Narejeno:** izbrana ideja *KartLiga*; napisan ta README (problem, ciljna skupina, vloge, funkcionalnosti, podatkovni model, poti, hierarhija komponent); izdelani osnutki šestih glavnih zaslonov; pripravljen tedenski načrt nalog; ustvarjen Angular projekt z Angular CLI.
- **Težave:** ukaza `ng new` ni bilo mogoče zagnati znotraj druge Angular mape, zato je bil projekt ustvarjen v svoji mapi z `npx @angular/cli new`. Prvotno ime »Šikana« (dirkalni izraz za zaporedje ostrih zavojev) je bilo nerazumljivo in je spominjalo na šikaniranje, zato je bil projekt preimenovan v KartLiga. Prvi osnutki zaslonov so bili pregrobe skice, zato so bili izdelani na novo v slogu končne aplikacije.
- **Sledi:** prenos nalog v GitHub Projects in začetek 2. tedna (ustvarjanje komponent).

### 2. teden – Osnovna struktura s komponentami
- **Načrtovano:** komponente, postavitev strani z glavo in nogo, poti, prve skupne komponente, statična vsebina.
- **Narejeno:** mape `layout/`, `shared/`, `pages/` in `core/`; `SiteHeader` in `SiteFooter`; vse poti z lenobnim nalaganjem in naslovi strani; `PageHeader`, `StatTile`, `RaceCard`; statični podatki lige v `league-data.ts` in tipi v `models.ts`; barve, pisave in razmiki kot CSS spremenljivke v `styles.css`.
- **Težave:** ker Angular 22 ne potrebuje več `standalone: true` in `OnPush`, je bilo treba preveriti, kaj je privzeto. Strožji TypeScript (`strict`, `strictTemplates`) je odkril nekaj napak pri tipih že med gradnjo.
- **Sledi:** obrazci in preostale strani.

### 3. teden – Razširitev uporabniškega vmesnika
- **Načrtovano:** prijava, registracija, podrobnosti dirke, profil voznika, vnos rezultatov, administracija, prikaz na telefonu.
- **Narejeno:** obrazci za prijavo, registracijo in kontakt s **Signal Forms** (obvezna polja, e-pošta, najmanjša dolžina gesla, potrditev pravil); demo `AuthService` z vlogami in `roleGuard`; strani Dirka (prijava/odjava, rezultati, prijavljeni), Profil voznika (statistika in graf), Vnos rezultatov (sproten izračun mest in točk, CSV uvoz), Administracija, O ligi in 404.
- **Težave:** `mat-select` (še) ne podpira direktive `[formField]` iz Signal Forms, zato izbira kazni uporablja dogodek `selectionChange`. Pri vnosu časov je bilo treba napisati lastno pretvorbo `42,318` → milisekunde (`parseLap`).
- **Sledi:** odstranjevanje podvajanja in skupne komponente.

### 4. teden – Dodelava komponent in oblikovanja
- **Načrtovano:** pregled podvajanja, nove skupne komponente, odzivnost, vizualna hierarhija.
- **Narejeno:** ponavljajoče dele sem izločil v `DriverRow`, `DriverCard`, `StatusBadge`, `Podium`, `Countdown`, `TrackOutline` in `AuthShell` (10 večkratnih komponent). Tabele rezultatov uporabljajo isti `DriverRow` z različnimi stolpci. Dodane animacije (pojavljanje, izris proge in grafa, odštevalnik, prehodi med stranmi) in izklop animacij za »manj gibanja«. Na telefonu se srednji stolpci tabel skrijejo (razred `opt`), meni se odpre ob strani.
- **Preoblikovanje:** prvi videz je bil preveč »splošen« (zaobljene kartice povsod, mehki gradienti, gumbi v obliki tablet, ikone v kvadratkih). Slog je predelan po vzoru dirkalne TV-grafike: ostri robovi, ploske barve, lestvice kot časomerilna tabla, startne številke na tablicah v barvi ekipe. Na domači strani je namesto okvirčkov s statistiko in razdelka »Kako deluje« koledar sezone z vsemi 8 krogi, na strani O ligi pa namesto treh kartic s prednostmi pregleden seznam podatkov o ligi.
- **Težave:** skrivanje stolpcev je najprej delovalo samo na domači strani, zato je pravilo prestavljeno v skupni `styles.css`. Na telefonu je pravilo `.container { padding: 0 16px }` pobrisalo zgornji razmik strani; popravljeno na levi in desni rob.
- **Sledi:** Angular Material in Font Awesome.

### 5. teden – Angular Material in Font Awesome
- **Načrtovano:** namestitev Material in Font Awesome, vsaj 4 vrste Material komponent in vsaj 5 ikon, enoten slog.
- **Narejeno:** `ng add @angular/material` in prilagojena tema M3 (temne površine, rdeča glavna barva, pisavi Inter in Barlow Condensed). Uporabljenih je **17 vrst** Material komponent (seznam v poglavju 8) in **30 Font Awesome ikon** prek `<fa-icon>`.
- **Težave:** ime mešanice za čipe je `mat.chips-overrides` (ne `chip-overrides`), žeton `selected-container-color` pa ne obstaja, zato je barva izbranega čipa nastavljena prek `secondary-container` v temi. Velikost začetnega paketa je presegla privzeto mejo 500 kB, zato je meja v `angular.json` dvignjena na 900 kB.
- **Sledi:** testiranje, posnetki zaslona in oddaja.

### 6. teden – Zaključek in oddaja
- **Načrtovano:** gradnja brez napak, testi, pregled vseh zaslonov, posnetki, README, predstavitev.
- **Narejeno:** `npm run build` brez napak in opozoril; 10 testov (Vitest) uspešnih; vse strani preverjene v brskalniku brez napak v konzoli; preverjanje dostopnosti z **axe** na vseh 13 straneh brez napak; preizkušeni tokovi prijava → prijava na dirko → vnos rezultatov → lestvica; posnetki zaslona za računalnik in telefon v `docs/posnetki/`; dopolnjen README in [`docs/predstavitev.md`](docs/predstavitev.md).
- **Težave:** pri VN Celja je kazen +5 s povečala zaostanek, voznik pa je ostal na istem mestu; zdaj se rezultati po kazni na novo razvrstijo. Axe je opozoril na glavo in nogo brez oznak področij (dodani `role="banner"` in `role="contentinfo"`), na napačen vrstni red naslovov na strani Dirke in na gumb z drugačnim imenom od vidnega besedila.
- **Sledi:** objava na GitHubu, posodobitev GitHub Projects, oddaja v Moodle.

## 11. Še neimplementirane funkcionalnosti in nadaljnji razvoj

Izdelan je čelni del s statičnimi podatki. Česa še ni:

- Podatki se ob osvežitvi strani ponastavijo (ni podatkovne baze).
- Prijava ne preverja gesel, registracija ne ustvari pravega profila voznika.
- Čakalna vrsta je samo obvestilo, samodejnega premika ni.
- Voznik še ne more urejati svojega profila, administrator pa ne more dodajati sezon, dirk in prog ter spreminjati vlog.

Za poznejši razvoj je načrtovano:

1. **Zaledje v Node.js (Express):** REST API, npr. `GET /api/dirke`, `POST /api/dirke/:id/prijave`, `PUT /api/dirke/:id/rezultati`.
2. **Podatkovna baza PostgreSQL** s tabelami iz poglavja 5.
3. **Prava registracija, prijava in odjava** z JWT žetoni ter zgoščenimi gesli.
4. **Avtorizacija na strežniku:** zaščita poti v Angularju (`roleGuard`) že deluje, manjka še preverjanje vloge na strežniku.
5. **Čakalna vrsta in obvestila:** samodejni premik s čakalne vrste in obvestilo po e-pošti.
6. **Urejanje profila voznika** (slika, ekipa, startna številka) in **upravljanje sezon, dirk in prog** v administraciji.
7. **Izračun točk na strežniku** ob potrditvi rezultatov (zdaj ga naredi `LeagueService` v brskalniku).
8. Ideje za kasneje: primerjava dveh voznikov, graf napredka najhitrejšega kroga, svetli način, obvestila pred dirko.
