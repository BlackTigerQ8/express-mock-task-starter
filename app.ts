import express, { Application, Request, Response } from "express";
import cors from "cors";

// -----------------------------------------------------------------------------
// INSTRUCTOR NOTE:
// Use this file to import your routes and register them with app.use()
// -----------------------------------------------------------------------------

const app: Application = express();
const PORT = 8000;

// Middleware
app.use(cors());
app.use(express.json());

// -----------------------------------------------------------------------------
// TODO: Import and use your movie routes here
// Example: app.use("/api/movies", movieRoutes);
// -----------------------------------------------------------------------------

// Health Check Endpoint (to verify server is running)
app.get("/", (req: Request, res: Response) => {
  res.send("Movie API is running! Time to implement your routes.");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
