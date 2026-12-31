# GraphQL API (Experiment 4)

GraphQL is a query language for APIs. REST has many URLs, GraphQL has **one** URL (`/graphql`) and the client asks only for the fields it needs.

| REST | GraphQL |
|---|---|
| GET | `query` |
| POST, PUT, DELETE | `mutation` |
| many endpoints | one endpoint |
| server decides the fields | client decides the fields |

## Run

```bash
npm install
npm start
```

Open http://localhost:4000/graphql. This page is **GraphiQL**, write the query on the left and press the play button.

## Queries to try

```graphql
# only name and course come back, not age
query {
  students {
    name
    course
  }
}
```

```graphql
query {
  student(id: 2) {
    name
    age
  }
}
```

```graphql
mutation {
  addStudent(name: "Neha Joshi", age: 20, course: "CSE") {
    id
    name
  }
}
```

```graphql
mutation {
  updateStudent(id: 1, age: 20) {
    name
    age
  }
}
```

```graphql
mutation {
  deleteStudent(id: 3)
}
```

## Files

- `schema.js` -> types and resolvers
- `data.js` -> in memory data
- `server.js` -> express server

> `express-graphql` is in the syllabus, but its authors have stopped maintaining it and it needs `graphql` version 15. For a new real project use `graphql-http` or Apollo Server.
