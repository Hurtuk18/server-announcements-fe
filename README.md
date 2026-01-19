# 📢 Server Announcements – Frontend

Frontend (React) appka pre zadanie **Announcements**.

Aplikácia zobrazuje zoznam oznámení - announcements, umožňuje ich filtrovanie, vytváranie a úpravu.
Dáta sú načítavané z backendu `server-announcements-be`.

---

## 🧰 Tech stack

- **React + Vite**
- **TanStack Table**
- **react-select**
- **Google Font – Lato**
- React Router
- TanStack Query
- Axios

---

## 🧩 Požiadavky

- Bežiaci backend **server-announcements-be**

---

## 📦 Používané API endpointy (BE)

Frontend využíva tieto endpointy backendu:

* GET /announcements/definitions
* GET /announcements
* POST /announcements
* GET /announcements/:id
* PUT /announcements/:id

⚠️ Backend musí mať povolený CORS, aby bolo možné volať API z localhost:5173.

---

## ⚙️ Konfigurácia

Frontend používa **Vite environment variables**.

V repozitári sa nachádza:
- `.env.example` – vzor konfigurácie

Vytvor lokálny súbor:
```bash
cp .env.example .env.local
```

---

## 🚀 Spustenie server-announcements-fe lokálne
```bash
npm install
npm run dev
```

Aplikácia bude dostupná na `http://localhost:5173` (predvolený port Vite).

---

## 🧪 Ďalšie info:

* FE bolo pre mňa celkom výzva nakoľko som BE developer, no skúsil som sa s tým popasovať, aby som ukázal, že som ochotný skúsiť nové veci
* Taktiež som FE service robil ako celok v rámci jedného dňa (druhý deň na zadanie) a teda som to priebežne necommitoval (nakoľko som to v zadaní prehliadol - moja chyba). Zároveň som zadanie dával do GIT v posledný deň spoločne s BE. S GIT-om ale skúsenosti mám, využívam ho priamo v práci.
* Pridal som do zadania vytváranie záznamov, aby sa mi to ľahšie testovalo a aby sa zjednodušilo debuggovanie (Create Btn vpravo hore). Rovnako sa tým otestovala ďalšia časť BE.

---