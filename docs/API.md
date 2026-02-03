# Dokumentacja API

## Authentication
- `POST /api/auth/register` - Rejestracja nowego użytkownika
- `POST /api/auth/login` - Logowanie użytkownika
- `GET /api/auth/me` - Pobieranie danych zalogowanego użytkownika
- `GET /api/auth/users` - Pobieranie listy użytkowników (Admin)
- `POST /api/auth/users` - Tworzenie użytkownika (Admin)
- `PUT /api/auth/users/:id` - Edycja użytkownika (Admin)
- `DELETE /api/auth/users/:id` - Usuwanie użytkownika (Admin)

## Rooms
- `GET /api/rooms` - Pobieranie listy sal
- `POST /api/rooms` - Dodawanie nowej sali (Admin)
- `PUT /api/rooms/:id` - Edycja sali (Admin)

## Reservations
- `GET /api/reservations` - Pobieranie wszystkich rezerwacji (Admin)
- `GET /api/reservations/my` - Rezerwacje zalogowanego użytkownika
- `GET /api/reservations/room/:roomId` - Rezerwacje dla konkretnej sali
- `POST /api/reservations` - Tworzenie rezerwacji
- `PUT /api/reservations/:id` - Edycja rezerwacji (Admin)
- `DELETE /api/reservations/:id` - Anulowanie rezerwacji
