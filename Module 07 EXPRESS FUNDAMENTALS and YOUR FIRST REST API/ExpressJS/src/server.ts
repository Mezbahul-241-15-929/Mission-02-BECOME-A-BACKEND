import express, {
  type Express,
  type Request,
  type Response
} from "express";

const app: Express = express();

// Middleware
app.use(express.json());

// Home route
app.get("/", (req: Request, res: Response) => {
  res.send("Express + TypeScript Server Running!");
});

// Users API
app.get("/api/users", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Users fetched successfully",
    data: [
      {
        id: 1,
        name: "Mezbahul",
        email: "mezbahul@example.com"
      }
    ]
  });
});

// Server
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});