import express from "express";
import notesRoutes from "./routes/notesRoutes.js";

const app = express();

app.use("/api/notes", notesRoutes);

// app.get("/api/notes", (req, res) => {
//   res.status(200).send("You got 5 notes");
// });

// app.post("/api/notes", (req, res) => {
//   res.status(201).send("Note created");
// });

// app.put("/api/notes/:id", (req, res) => {
//   res.status(200).send("Note updated");
// });

// app.delete("/api/notes/:id", (req, res) => {
//   res.status(200).send("Note deleted");
// });



app.listen(3000, () => {
  console.log("Server is running on port 3000");
});