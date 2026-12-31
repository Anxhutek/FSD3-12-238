import http from "http";
import {
  addUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
} from "./users.js";

// every response of this API is JSON with a proper status code
const sendJson = (res, statusCode, data) => {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
};

// request body comes in chunks, so collect all chunks and then parse
const readBody = async (req) => {
  let body = "";
  for await (const chunk of req) {
    body += chunk;
  }
  return JSON.parse(body);
};

const server = http.createServer(async (req, res) => {
  try {
    if (req.url === "/api/users" && req.method === "GET") {
      sendJson(res, 200, getAllUsers());
    } else if (req.url === "/api/users" && req.method === "POST") {
      const userCreated = addUser(await readBody(req));
      sendJson(res, 201, { msg: "user added", userCreated });
    } else if (req.url.startsWith("/api/users/") && req.method === "GET") {
      const userId = Number(req.url.split("/").pop());
      const userFound = getUserById(userId);
      if (!userFound) {
        sendJson(res, 404, { msg: "User not found" });
      } else sendJson(res, 200, userFound);
    } else if (req.url.startsWith("/api/users/") && req.method === "PUT") {
      const userId = Number(req.url.split("/").pop());
      const userUpdated = updateUser(userId, await readBody(req));
      if (!userUpdated) {
        sendJson(res, 404, { msg: "User not found" });
      } else sendJson(res, 200, userUpdated);
    } else if (req.url.startsWith("/api/users/") && req.method === "DELETE") {
      const userId = Number(req.url.split("/").pop());
      const isDeleted = deleteUser(userId);
      if (!isDeleted) {
        sendJson(res, 404, { msg: "User not found" });
      } else sendJson(res, 200, { msg: "user deleted" });
    } else {
      sendJson(res, 404, { msg: "Route not found" });
    }
  } catch (e) {
    // JSON.parse throws SyntaxError when the client sends wrong JSON
    if (e instanceof SyntaxError) {
      sendJson(res, 400, { msg: "Body must be valid JSON" });
    } else {
      console.log(e.message);
      sendJson(res, 500, { msg: "Internal server error" });
    }
  }
});

server.listen(3000, () => console.log("prg7 is running"));
