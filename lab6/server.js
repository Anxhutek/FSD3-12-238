import express from "express";
import { graphqlHTTP } from "express-graphql";
import { schema, root } from "./schema.js";

const app = express();

app.get("/", (req, res) => res.redirect("/graphql"));

// GraphQL has only one endpoint, the query decides what comes back
app.use(
  "/graphql",
  graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true, // test page in the browser
  })
);

app.listen(4000, () =>
  console.log("GraphQL server is running on http://localhost:4000/graphql")
);
