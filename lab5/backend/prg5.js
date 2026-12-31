import express from "express";
import path from "path";
import { readFile } from "fs/promises";
import { fileURLToPath } from "node:url";

const app = express();

const dirname = path.dirname(fileURLToPath(import.meta.url));

// read an html file with the fs module and send it to the client
const servePage = (fileName, statusCode = 200) => async (req, res) => {
  const html = await readFile(path.join(dirname, "pages", fileName), "utf-8");
  res.status(statusCode).type("html").send(html);
};

app.get("/", servePage("index.html"));
app.get("/about", servePage("about.html"));
app.get("/contact", servePage("contact.html"));

// this route must be after all the pages
app.use(servePage("404.html", 404));

// if readFile fails, express sends the error here
app.use((err, req, res, next) => {
  console.log(err.message);
  res.status(500).send("<h1>500 - Page could not be loaded</h1>");
});

app.listen(4444, () => console.log("prg5 is running on http://localhost:4444"));
