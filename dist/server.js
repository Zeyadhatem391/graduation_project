import { app } from "../app.js";
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
const DB_URL = process.env.MONGODB_URI || "";
const port = process.env.PORT || 3000;
let server;
mongoose
    .connect(DB_URL)
    .then(() => {
    console.log("MongoDB Connected");
    server = app.listen(port, () => {
        console.log(`Server running on port ${port}`);
    });
})
    .catch((err) => {
    console.error("MongoDB Connection Error:", err);
    process.exit(1);
});
process.on("unhandledRejection", (err) => {
    console.error("Unhandled Rejection:", err);
    if (server) {
        server.close(() => {
            process.exit(1);
        });
    }
    else {
        process.exit(1);
    }
});
//# sourceMappingURL=server.js.map