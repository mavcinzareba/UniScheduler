# Scenariusze Testowe

## 1. Uwierzytelnianie
- [x] Rejestracja nowego studenta
- [x] Logowanie studenta
- [x] Logowanie administratora
- [x] Wylogowanie
- [x] Blokada dostępu do `/admin` dla studentów

## 2. Rezerwacje (Student)
- [x] Wyświetlanie dostępnych sal
- [x] Rezerwacja sali w wolnym terminie
- [x] Blokada rezerwacji w zajętym terminie (walidacja backend)
- [x] Podgląd własnych rezerwacji
- [x] Anulowanie własnej rezerwacji

## 3. Panel Administratora
- [x] Zarządzanie Salami (Dodawanie/Edycja/Usuwanie)
- [x] Zarządzanie Użytkownikami (Edycja ról/Usuwanie)
- [x] Zarządzanie Rezerwacjami (Akceptacja/Odrzucanie/Usuwanie)
- [x] Widok tabelaryczny z filtrowaniem (zakładki)

## 4. Testy Automatyczne (Cypress)
- `sanity.cy.ts` - Weryfikacja ładowania aplikacji
- `auth.cy.ts` - Pełny proces logowania
