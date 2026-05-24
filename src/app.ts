import express from "express";
import cors from "cors";
import morgan from "morgan";

import authRoutes from "./routes/auth.routes.js";
import accountRoutes from "./routes/account.routes.js";
import onboardingRoutes from "./routes/onboarding.routes.js";
import transacteonRoutes from "./routes/transaction.routes.js";

const app = express();

app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

app.use("/api/auth", authRoutes);
app.use("/api/account", accountRoutes);
app.use ("/api/onboarding", onboardingRoutes);
app.use("/api/transaction", transacteonRoutes);

export default app;