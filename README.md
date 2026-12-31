# FSD Workshop-I (25VA351)

Lab work of **Anshu Kumar Verma**, roll number 2500320100238. B.Tech III semester.

Node.js, Express, GraphQL, MongoDB, React and Docker.

## Experiments

| No. | Experiment | Folder | Run |
|---|---|---|---|
| 1 | EventEmitter with `greet` and `exit` | [lab1](lab1) | `node eventemitter.js` |
| | DOM-like events in Node.js | [lab1](lab1) | `node dom5.js` |
| | Event loop order | [lab1](lab1) | `node eventloop.cjs` |
| 2 | CRUD on files with `fs` | [lab2](lab2) | `node file2.js`, `node crud.js` |
| 3 | HTTP server with headers and status code | [lab3](lab3) | `node prg1.js` |
| 4 | GraphQL API with express-graphql | [lab6](lab6) | `npm start` |
| 5 | GET, POST, PUT, DELETE routes in Node.js | [lab4](lab4) | `npm start` |
| 6 | Express server with HTML pages using `fs` | [lab5/backend](lab5/backend) | `node prg5.js` |
| 7 | Create `studentDB` with `students` collection | [lab7](lab7) | `npm run setup` |
| 8 | Insert, find, `$set` and delete in MongoDB | [lab7](lab7) | `npm run crud` |
| 9 | Student REST API with Express and MongoDB | [lab8](lab8) | `npm run dev` |
| 10 | GitHub project with README and .gitignore | [lab8](lab8) | |
| 11 | Dockerize the Node.js + MongoDB app | [lab8](lab8) | `docker compose up --build` |
| 12 | Student Management System with React | [lab9](lab9) | `docker compose up --build` |

[lab5/frontend](lab5/frontend) has the React practice (components, `useEffect`, `use`, Tailwind CSS).

## Before you start

- Node.js 22.12 or newer
- MongoDB for lab7, lab8 and lab9 (local, Docker or Atlas, see [lab7/readme.md](lab7/readme.md))
- Docker Desktop for experiments 11 and 12

Go inside the lab folder first. If the folder has dependencies in `package.json`, run `npm install` one time.
