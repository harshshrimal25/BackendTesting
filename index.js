require("dotenv").config();

const express = require("express");
const app = express();

const port = process.env.PORT || 3000;
// const port = 3000;

app.get("/", (req, res) => {
  res.send("Hello World !");
});

app.get("/twitter", (req, res) => {
  res.send("Welcome to the Twitter page");
});

app.get("/login", (req, res) => {
  res.send(`<h1>Please enter your email and password for login</h1>`);
});

app.listen(process.env.PORT, () => {
  console.log(`server runnting at http://localhost:${port}/`);
});

// const { createServer } = require("http");

// const hostname = "127.0.0.1";
// const port = 3000;

// const server = createServer((req, res) => {
//   res.statusCode = 200;
//   res.setHeader("Content-Type", "text/html");
//   res.end("<h1>Hello World</h1>");
// });

// server.listen(port, hostname, () => {
//   console.log(`Server running at http://${hostname}:${port}/`);
// });
