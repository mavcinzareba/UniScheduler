# UniScheduler - Platforma Rezerwacji Zasobów

![Project Status](https://img.shields.io/badge/status-active-success)
![Tech Stack](https://img.shields.io/badge/stack-MERN-blue)

Kompleksowy system do zarządzania salami i konsultacjami na uczelni, łączący nowoczesny frontend (Next.js) z solidnym backendem (Express).

## 🚀 Technologie

*   **Frontend**: Next.js 14, React, Tailwind CSS, Material UI (Admin Panel).
*   **Backend**: Node.js, Express.js.
*   **Baza Danych**: MongoDB (Mongoose).
*   **Testy**: Cypress (E2E), Jest (Unit).

## 📂 Struktura Projektu

```text
/client     # Aplikacja Next.js (Frontend)
/server     # API Express.js (Backend)
/docs       # Dokumentacja projektowa i scenariusze testowe
docker-compose.yml # Konfiguracja Docker (MongoDB)
```

## 🛠️ Instrukcja Uruchomienia

Wymagania: Node.js v18+, Docker Desktop (zalecane) lub lokalna instalacja MongoDB.

### 0. Baza Danych (Docker)
```bash
# Uruchom bazę danych MongoDB w kontenerze
docker-compose up -d
```

### 1. Backend (API)
```bash
cd server
npm install
# Utwórz plik .env na podstawie .env.example (ustaw MONGO_URI)
npm run dev
# Serwer wystartuje na http://localhost:5000
```

### 2. Frontend (Client)
```bash
cd client
npm install
# Upewnij się, że w .env NEXT_PUBLIC_API_URL=http://localhost:5000
npm run dev
# Aplikacja dostępna pod http://localhost:3000
```

## 🧪 Testowanie

### Testy E2E (Cypress)
Projekt wykorzystuje Cypress do testów automatycznych (End-to-End).

Wymagania:
- Uruchomiony backend (port 5000)
- Uruchomiony frontend (port 3000)

**Uruchomienie testów (tryb interaktywny):**
```bash
cd client
npm run cypress:open
```

**Uruchomienie testów (tryb headless):**
```bash
cd client
npm run cypress:run
```

## 🔑 Konta Demo

Domyślne konta utworzone w systemie:

| Rola | Email | Hasło |
| :--- | :--- | :--- |
| **Admin** | `admin@uni.edu` | `adminpassword123` |
| **Wykładowca** | `profesor@uni.edu` | `profpassword123` |

## 👤 Autor
mavcinzareba
