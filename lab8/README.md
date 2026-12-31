# Student REST API

A REST API to add, list, update and delete students. Built with **Express** and **MongoDB** (Mongoose), and it runs with **Docker**.

Covers Experiment 9 (REST API), 10 (GitHub project) and 11 (Docker) of FSD Workshop-I.

## Folder structure

```text
lab8/
├── config/db.js                      # MongoDB connection
├── models/Student.js                 # schema and validation
├── controllers/studentController.js  # work done by each route
├── routes/studentRoutes.js           # URL -> controller
├── middleware/errorHandler.js        # 404 and error responses
├── server.js                         # starts the app
├── postman_collection.json           # import in Postman to test
├── Dockerfile
├── docker-compose.yml
└── .env.example
```

## Run without Docker

MongoDB must be running (see `lab7/readme.md`).

```bash
npm install
cp .env.example .env      # Windows: copy .env.example .env
npm run dev
```

The API opens on http://localhost:3000. To use MongoDB Atlas, change `MONGO_URI` in `.env`.

## Run with Docker

**API and MongoDB together (easiest)**

```bash
docker compose up --build     # start
docker compose down           # stop, data stays in the volume
```

**Only the API image**

```bash
docker build -t student-api .
docker run -p 3000:3000 -e MONGO_URI="mongodb://host.docker.internal:27017/studentDB" student-api
```

Inside a container `localhost` means the container itself, so `host.docker.internal` is used to reach MongoDB on your computer (Docker Desktop).

## API

| Method | URL | Work | Success | Errors |
|---|---|---|---|---|
| POST | `/students` | Add a new student | 201 | 400, 409 |
| GET | `/students` | Get all students | 200 | |
| PUT | `/students/:id` | Update a student by ID | 200 | 400, 404, 409 |
| DELETE | `/students/:id` | Delete a student | 200 | 400, 404 |

**Student**

| Field | Type | Rule |
|---|---|---|
| `rollNo` | String | required, unique |
| `name` | String | required |
| `age` | Number | required, 16 to 100 |
| `course` | String | required |

**Example**

```bash
curl -X POST http://localhost:3000/students \
  -H "Content-Type: application/json" \
  -d '{"rollNo":"S201","name":"Neha Joshi","age":20,"course":"CSE"}'
```

```json
{
  "msg": "Student added",
  "data": {
    "_id": "6b35dca2eb1ab4772ddd6d28",
    "rollNo": "S201",
    "name": "Neha Joshi",
    "age": 20,
    "course": "CSE"
  }
}
```

## Test with Postman

Import `postman_collection.json` and run the requests from top to bottom. "Add student" saves the new `_id`, so update and delete work without copying it.
