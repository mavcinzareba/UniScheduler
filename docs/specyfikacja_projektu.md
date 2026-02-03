# Specyfikacja Projektu Dyplomowego: UniScheduler

## 1. Nazwa i Krótki Opis Projektu

**Nazwa:** **UniScheduler** – Zintegrowany System Zarządzania Zasobami Kampusu i Konsultacjami.

**Opis:**
UniScheduler to nowoczesna platforma webowa rozwiązująca problem chaosu w rezerwacji sal projektowych, laboratoriów oraz umawiania konsultacji z wykładowcami. Obecnie procesy te odbywają się często mailowo lub "na kartce". Aplikacja cyfryzuje ten proces, umożliwiając studentom rezerwację zasobów w czasie rzeczywistym, a pracownikom zarządzanie dostępnością i zatwierdzanie wniosków. System oferuje dedykowane interfejsy dla różnych grup użytkowników, łącząc estetykę (Tailwind) z funkcjonalnością biznesową (MUI).

---

## 2. Architektura Rozwiązania

Projekt realizowany jest w architekturze **Client-Server** z wyraźnym podziałem na Frontend i Backend, co realizuje wymóg separacji warstw.

### Schemat Przepływu Danych:

1.  **Frontend (Next.js)**:
    *   Pełni rolę warstwy prezentacji i routingu (App Router).
    *   Renderowanie hybrydowe: **SSR** (Server-Side Rendering) dla publicznych stron (SEO, wydajność) i **CSR** (Client-Side Rendering) dla interaktywnego panelu użytkownika.
    *   Komunikuje się z Backendem wyłącznie poprzez REST API.

2.  **Backend (Node.js + Express)**:
    *   Niezależny serwer API działający na innym porcie (np. 5000).
    *   Obsługuje logikę biznesową (walidacja rezerwacji, konflikty terminów, autoryzacja).
    *   Wystawia endpointy REST JSON (np. `GET /api/reservations`, `POST /api/auth/login`).

3.  **Baza Danych (MongoDB)**:
    *   Nierelacyjna baza danych przechowująca dokumenty: Users, Rooms, Reservations, Consultations.
    *   Wykorzystanie **Mongoose** do modelowania danych i walidacji schematów.

**Dlaczego tak?**
Taki podział pozwala na niezależny rozwój API (zgodnie z przedmiotem "Backend") i Frontendu. Next.js nie łączy się bezpośrednio z DB (chyba że w osobnych Server Actions, ale tutaj trzymamy się `Express` jako oddzielnego wymogu przedmiotu), lecz wysyła zapytania HTTP do naszego serwera Express.

---

## 3. Podział Technologii na Przedmioty

Poniższa tabela mapuje wymagania uczelniane na konkretne moduły projektu:

| Przedmiot | Wymagane Technologie | Realizacja w UniScheduler |
| :--- | :--- | :--- |
| **Technologie Formatkowe** | Bootstrap, Tailwind, MUI | **Tailwind**: Główny interfejs studenta (responsywność, custom design). <br> **MUI**: Panel Administratora (Gotowe komponenty DataGrid, modale). <br> **Bootstrap**: Landing Page dla partnerów zewnętrznych lub moduł archiwum (statyczna strona). |
| **Aplikacje Webowe** | React, Next.js | Cały frontend oparty na **Next.js 14+** (App Router). |
| **Backend / Ruby*** | Node.js, Express, MongoDB (MERN) | Dedykowane API w **Express.js**. Obsługa routingu, middleware, połączenie z **MongoDB Atlas**. |
| **Wersjonowanie** | Git, Dokumentacja | Repo w chmurze (GitHub). Profesjonalne **README.md**. |
| **Testowanie** | Manualne i Automatyczne | **Automatyczne**: Testy E2E (Cypress). <br> **Manualne**: Scenariusze testowe dla ról (Student vs Admin). |

*\*Uwaga: Zgodnie z instrukcją, przedmiot "Ruby" realizowany jest w stacku MERN.*

---

## 4. Strategia UI (Współistnienie Bibliotek)

Aby uniknąć konfliktów stylów i spełnić wymóg użycia wielu bibliotek, zastosujemy strategię **Separacji Modułów**:

1.  **Moduł Studenta (`/dashboard`, `/booking`) - Tailwind CSS**:
    *   Priorytetem jest unikalny design. Tailwind pozwala na pełną swobodę.
    *   *Uzasadnienie:* Lekkość, łatwość tworzenia layoutów mobilnych.

2.  **Moduł Administratora (`/admin`) - Material UI (MUI)**:
    *   Oddzielny layout (`AdminLayout`). MUI posiada wbudowany system stylów (Emotion), który jest odizolowany.
    *   *Uzasadnienie:* Gotowe, zaawansowane komponenty biznesowe (tabele, formularze), co przyspiesza dewelopment panelu zarządzania.

3.  **Strona Informacyjna (`/info` lub `/partnerzy`) - Bootstrap**:
    *   Import Bootstrapa ograniczony tylko do tego layoutu.
    *   *Uzasadnienie:* Demonstracja umiejętności integracji "legacy" lub szybkiego prototypowania prostych stron informacyjnych.

---

## 5. Plan Testów

### A. Testy Automatyczne (Cypress / Playwright)
Skupiamy się na testach **End-to-End (E2E)** kluczowych ścieżek:
1.  **Logowanie**: Poprawne i błędne dane logowania.
2.  **Rezerwacja**: Wybór terminu -> Zatwierdzenie -> Sprawdzenie dashboardu.

### B. Testy Manualne (Scenariusze)
Przykładowe scenariusze:
1.  **Konflikty**: Dwóch użytkowników próbuje zarezerwować tę samą salę w tym samym czasie (weryfikacja blokady backendu).
2.  **Uprawnienia**: Student próbuje wejść na URL panelu admina (oczekiwany Redirect/403).

---

## 6. Struktura README.md (Szablon)

Poniżej znajduje się gotowy wsad do pliku `README.md` w głównym katalogu repozytorium.

```markdown
# UniScheduler - Platforma Rezerwacji Zasobów

![Project Status](https://img.shields.io/badge/status-active-success)
![Tech Stack](https://img.shields.io/badge/stack-MERN-blue)

Kompleksowy system do zarządzania salami i konsultacjami na uczelni.

## 🚀 Technologie
*   Frontend: **Next.js**, **Tailwind**, **MUI**.
*   Backend: **Express.js**, **Node.js**.
*   Baza: **MongoDB**.

## 🛠️ Instrukcja Uruchomienia

### 1. Backend
```bash
cd server
npm install
npm run dev
```

### 2. Frontend
```bash
cd client
npm install
npm run dev
```

## 🧪 Testowanie
```bash
npm run test:e2e
```
```
