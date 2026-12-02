# Arhitectura implementată – DailyHub Demo

Prototipul are trei componente:

```text
Browser (HTML/CSS/JavaScript)
     | fetch(), JSON, HTTP
     v
Node.js + Express (src/app.js)
     | SQL parametrizat, biblioteca pg
     v
PostgreSQL (tabelul tasks)
```

## Frontend

`public/index.html`, `public/styles.css`, `public/app.js` formează o singură pagină. Formularul permite crearea/editarea taskurilor, iar lista conține opțiunile de finalizare și ștergere. Datele nu se păstrează în `localStorage`; la fiecare încărcare lista este cerută serverului.

## Backend

`src/server.js` pornește Express, iar `src/app.js` oferă rutele `GET /api/tasks`, `POST /api/tasks`, `PATCH /api/tasks/:id`, `DELETE /api/tasks/:id`. Modulul `src/validation.js` validează câmpurile, identificatorii și datele calendaristice. `src/db.js` gestionează conexiunile PostgreSQL folosind un pool.

Răspunsurile sunt JSON, cu excepția ștergerii reușite (HTTP 204). Serverul verifică datele și tratează erori de validare, JSON invalid, identificator inexistent și indisponibilitatea bazei de date. Interogările folosesc parametri `$1`, `$2` etc.; coloanele actualizabile sunt limitate la lista fixă de câmpuri validate.

## Exemplu de flux

La salvarea unui task, interfața trimite un `POST` cu JSON către Express. Serverul validează titlul și restul câmpurilor, execută un `INSERT` parametrizat și returnează HTTP 201 cu taskul creat. Interfața recitește lista prin `GET`. La reîncărcarea paginii, datele sunt citite din PostgreSQL și persistă.

## Limitele versiunii

Nu există conturi, autentificare, roluri, calendar sau Workspace-uri. Prototipul reprezintă un spațiu demonstrativ unic pentru taskuri, nu o aplicație multiutilizator. Aceste module rămân în planul general al proiectului.
