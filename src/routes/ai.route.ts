import express from "express";
import { aiQuery, aiStream } from "../controllers/ai.controller.js";

const router = express.Router();

router.post("/query", aiQuery);
router.get("/stream", aiStream);

export default router;
