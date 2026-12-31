import { buildSchema } from "graphql";
import {
  getStudents,
  getStudentById,
  addStudent,
  updateStudent,
  deleteStudent,
} from "./data.js";

// Schema: what the client can ask for.  ! means the value can not be null
export const schema = buildSchema(`
  type Student {
    id: Int!
    name: String!
    age: Int!
    course: String!
  }

  type Query {
    hello: String!
    students(course: String): [Student!]!
    student(id: Int!): Student
  }

  type Mutation {
    addStudent(name: String!, age: Int!, course: String!): Student!
    updateStudent(id: Int!, name: String, age: Int, course: String): Student
    deleteStudent(id: Int!): Boolean!
  }
`);

// Resolvers: functions that return the data for each field of the schema
export const root = {
  hello: () => "Hello from GraphQL",
  students: ({ course }) => getStudents(course),
  student: ({ id }) => getStudentById(id),
  addStudent: (student) => addStudent(student),
  updateStudent: ({ id, ...changes }) => updateStudent(id, changes),
  deleteStudent: ({ id }) => deleteStudent(id),
};
