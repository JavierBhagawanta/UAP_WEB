# JB14 GYM - Demo API (Tugas 1)

Simple Express + SQLite API for Demo Tugas 1. Tema: gym members.

Getting started

1. Open PowerShell and go to server folder:

```powershell
cd E:\Praktikum_Pemrograman_Web\Demo_web_modul3\Modul3\pemrogrman-web\modul-3\server
```

2. Install dependencies:

```powershell
npm install
```

3. Initialize database (creates `data/db.sqlite` and sample rows):

```powershell
npm run init-db
```

4. Start server:

```powershell
npm start
```

Server runs at `http://localhost:4000`.

Endpoints

- `GET /members` - list members with query params: `limit`, `page`, `search`, `orderBy`, `sortBy`
- `GET /members/:id` - get member by id
- `POST /members` - create member (JSON body)
- `PUT /members/:id` - update member
- `DELETE /members/:id` - delete member

Postman collection is included as `postman_collection.json`.
