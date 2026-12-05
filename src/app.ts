import express from "express";
import helmet from "helmet";
import cookieParser from "cookie-parser"
import mongoSanitize from "@exortek/express-mongo-sanitize"
import path from "node:path";
import cors from "cors";
import swaggerUi from "swagger-ui-express";

import { globaleErrorHandler } from "./controllers/errorController.js";
import { videoRoute } from "./routes/videoRoute.js";
import { signalRoute } from "./routes/signalRoute.js";
import swaggerSpec from "./config/swagger.js";



export const app = express()

app.use(
    cors()
    //  cors({
    //     origin: "http://localhost:3001",
    // })
);
app.use(express.json({ limit: "5mb" }));

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get("/api-docs.json", (req, res) => {
    res.setHeader("Content-Type", "application/json");
    res.send(swaggerSpec);
});

app.use(
    helmet({
        crossOriginResourcePolicy: {
            policy: "cross-origin",
        },
    })
);

app.use(express.urlencoded({ extended: false }));

app.use(cookieParser());

app.use(
    mongoSanitize()
);

app.use((req, res, next) => {
    console.log(req.url)
    next()
});

app.use(
    "/uploads",
    express.static(path.join(process.cwd(), "uploads"))
);

app.use("/api/v1/videos", videoRoute);

const clipsPath = path.join(process.cwd(), "public", "clips");

app.use("/signals", express.static(clipsPath));

app.use("/api/v1/signals", signalRoute);

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "success",
        message: "Server is running",
    });
});

app.use(globaleErrorHandler)

app.use((req, res) => {
    res.status(404).json({
        message: `Can't find ${req.originalUrl} on this server`,
        status: 404,
    });
});


