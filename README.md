# ITE5315 – Restaurant API & UI

Secure Node/Express + MongoDB (Atlas) project with a small EJS UI for search + JWT auth.

## Quick Start

```bash
npm i

npm run dev
# open http://localhost:8080
```

### Environment

- `PORT` (default 8080)
- `MONGO_URI` – Atlas connection string _without_ dbName
- `MONGO_DBNAME` – defaults to `sample_restaurants`
- `JWT_SECRET` – long random string

### API

- `POST /auth/register`  { email, password }
- `POST /auth/login`     -> sets httpOnly cookie `token`

- `GET    /api/restaurants?page=&perPage=&borough=`
- `GET    /api/restaurants/:id`
- `POST   /api/restaurants`           (auth required)
- `PUT    /api/restaurants/:id`       (auth required)
- `DELETE /api/restaurants/:id`       (auth required)

### UI

- `/` or `/search` – form for page/perPage/borough
- `/results` – EJS-rendered table fetched from API

### Notes

- Model uses collection `restaurants` inside db `sample_restaurants`
- Protected routes use JWT in httpOnly cookie or `Authorization: Bearer <token>`
