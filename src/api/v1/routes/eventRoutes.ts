import express, { Express } from "express";

const app: Express = express();

app.use(express.json());

app.get("/api/v1/health", (req, res) => {
  res.send("API is healthy");
});

app.get("/api/v1/events", (req, res) => {
  res.send("Get all events");
});

app.get("/api/v1/events/:id", (req, res) => {
  res.send("Get a single event");
});

app.get("/api/v1/events/:id/popularity", (req, res) => {
  res.send("Get event popularity");
});

app.post("/api/v1/events", (req, res) => {
  res.send("Create a new event");
});

app.put("/api/v1/events/:id", (req, res) => {
  res.send("Update an event");
});

app.delete("/api/v1/events/:id", (req, res) => {
  res.send("Delete an event");
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});

