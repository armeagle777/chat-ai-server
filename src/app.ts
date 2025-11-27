import express from "express";
import cors from "cors";
import aiRoutes from "./routes/ai.route.js";

const app = express();
app.use(cors({origin:"*"}));
app.use(express.json());

const PORT = 4444

app.use("/api/ai", aiRoutes);

app.listen(PORT, () => {
  console.log("AI backend running on :",PORT);
});
