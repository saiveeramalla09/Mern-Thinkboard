import express from "express";
import notesRouter from "./routes/notesRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import rateLimiter from "./middleware/ratelimiter.js";
import { connectDB } from "./config/db.js";
import aiRoutes from "./routes/aiRoutes.js";
import dotenv from "dotenv"
import cors from "cors";
import path from "path";

dotenv.config();

const app = express();
const port  = process.env.PORT || 5001;
const __dirname = path.resolve();

//app.use() registers middleware:
//With no path, it applies to every request.
//This middleware runs for every request and parses JSON request data:

if(process.env.NODE_ENV !== "production"){

    app.use(cors({
    origin : "http://localhost:5173",
    }));

}

app.use(express.json()); // middleware we can access the req.body 
app.use(rateLimiter);


// ORDER OF MIDDLE WARES IS IMPORTANT

// app.use((req, res, next) => {
//     console.log(`Req method is ${req.method} & req url is ${req.url}`);
//     next();
// });


// Routes
app.use("/api/auth", authRoutes);
app.use("/api/notes", notesRouter);
app.use("/api/ai", aiRoutes);

if(process.env.NODE_ENV === "production"){
    app.use(express.static(path.join(__dirname, "../frontend/dist")));

    app.get("*", (req, res) =>{
        res.sendFile(path.join(__dirname, "../frontend" , "dist" , "index.html"));
    });
}


const startServer = async () => {
    await connectDB();
    app.listen(port, () => {
        console.log("Server started on Port : " + port);
    });
};

startServer().catch((error) => {
    console.error("Failed to start server:", error.message);
    process.exit(1);
});

