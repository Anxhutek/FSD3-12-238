# Student Management System

A web app to keep student records: add, search, filter by course, edit and delete. Built with **React**, **Express** and **MongoDB**, packed in **one Docker image** and ready to deploy on **Render**.

Experiment 12 of FSD Workshop-I.

## Folder structure

```text
lab9/
├── client/                        # React (Vite + Tailwind CSS)
│   └── src/
│       ├── App.jsx                # state, search, filter
│       ├── courses.js             # course and semester list
│       ├── components/            # table, form, dialogs, course filter
│       └── services/studentService.js   # all fetch calls
├── server/                        # Express API
│   ├── server.js
│   ├── config/db.js
│   ├── models/Student.js          # schema and validation
│   ├── controllers/  routes/  middleware/
│   └── seed.js                    # sample students
├── Dockerfile                     # builds client, then runs server
└── docker-compose.yml             # app + MongoDB
```

`render.yaml` is in the root folder of the repository.

## Run with Docker

```bash
docker compose up --build
```

Open http://localhost:5000. To add 6 sample students, run this in a second terminal:

```bash
docker compose exec app node seed.js
```

## Run without Docker

MongoDB must be running. Use two terminals.

```bash
# terminal 1: API on port 5000
cd server
npm install
cp .env.example .env      # Windows: copy .env.example .env
npm run dev

# terminal 2: React on port 5173
cd client
npm install
npm run dev
```

Open http://localhost:5173. Vite sends every `/api` request to port 5000, so CORS is not needed.

## API

| Method | URL | Work |
|---|---|---|
| GET | `/api/students` | all students |
| GET | `/api/students/:id` | one student |
| POST | `/api/students` | add a student |
| PUT | `/api/students/:id` | update a student |
| DELETE | `/api/students/:id` | delete a student |
| GET | `/api/health` | database status, used by Render |

Student fields: `rollNo` (unique), `name`, `email`, `course`, `semester` (1 to 8).

## Deploy on Render

1. Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/atlas). Add a database user, and in **Network Access** allow the IP addresses Render connects from (`0.0.0.0/0` allows all, so use a strong password).
2. Push this repository to GitHub.
3. On Render choose **New > Blueprint** and select this repository. Render reads `render.yaml`.
4. Paste the Atlas connection string when Render asks for `MONGO_URI`.

On the free plan the app sleeps when nobody uses it, so the first request can take about a minute.

## How it works in production

The Dockerfile has two stages. Stage 1 builds React into plain HTML, CSS and JS files. Stage 2 has only Express and those files. One server gives both the page and the API, so there is one URL and one service to deploy.

This project has no login, so anyone with the URL can change the data. Do not store real student details in it.
