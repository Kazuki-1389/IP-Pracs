const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();
app.use(express.json());
app.use(express.static("public"));

// MongoDB connection
const uri = "mongodb://127.0.0.1:27017";
const client = new MongoClient(uri);

let db, users;

async function connectDB() {
  try {
    await client.connect();
    db = client.db("labdb");
    users = db.collection("users");
    console.log("Connected to MongoDB");
  } catch (err) {
    console.error("MongoDB connection error:", err);
  }
}
connectDB();

// ------------------- API ROUTES -------------------
app.post("/users", async (req, res) => {
  const result = await users.insertOne(req.body);
  res.json(result);
});

app.get("/users", async (req, res) => {
  const data = await users.find().toArray();
  res.json(data);
});

app.put("/users/:name", async (req, res) => {
  const { name } = req.params;
  const result = await users.updateOne({ name }, { $set: req.body });
  res.json(result);
});

app.delete("/users/:name", async (req, res) => {
  const { name } = req.params;
  const result = await users.deleteOne({ name });
  res.json(result);
});

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
