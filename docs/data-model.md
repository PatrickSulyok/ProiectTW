# Modelul de date și persistența – DailyHub Demo

## Persistență

SGBD: **PostgreSQL**. Conexiunea este configurată în `.env` (host, port, nume bază, utilizator și parolă). `db/schema.sql` definește schema, iar `npm run db:init` creează tabelul dacă nu există.

## Tabelul `tasks`

| Câmp | Tip SQL | Rol |
|---|---|---|
| `id` | `BIGINT GENERATED ALWAYS AS IDENTITY` | Cheie primară |
| `title` | `VARCHAR(200) NOT NULL` | Titlu obligatoriu, fără text gol |
| `description` | `TEXT NOT NULL DEFAULT ''` | Descriere opțională |
| `priority` | `VARCHAR(10) NOT NULL` | `low`, `medium`, `high` |
| `due_date` | `DATE NULL` | Termen-limită opțional |
| `completed` | `BOOLEAN NOT NULL DEFAULT FALSE` | Starea taskului |
| `created_at` | `TIMESTAMPTZ` | Momentul creării |
| `updated_at` | `TIMESTAMPTZ` | Momentul ultimei modificări |

Constrângeri SQL: cheie primară, prioritate dintr-o mulțime validă, titlu nevid. Validarea suplimentară este realizată în `src/validation.js`.

## Operații

- `GET /api/tasks`: `SELECT` ordonat după stare și data creării.
- `POST /api/tasks`: `INSERT` cu parametri, returnează înregistrarea creată.
- `PATCH /api/tasks/:id`: `UPDATE` pentru câmpurile permise, setează `updated_at`.
- `DELETE /api/tasks/:id`: `DELETE` după identificator.

Datele persistă într-un volum Docker numit `dailyhub_pg_data` sau în instanța locală PostgreSQL. `npm run db:init` **nu șterge** înregistrările existente.

Modelul complet DailyHub proiectat inițial include utilizatori, Workspace-uri, invitații și notițe; aceste tabele nu au fost implementate în acest prototip deoarece nu fac parte din fluxul demonstrativ ales.
