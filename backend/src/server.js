import express from "express";
import notesRouter from "./routes/notesRoutes.js";
import rateLimiter from "./middleware/ratelimiter.js";
import ConnectBD from "./config/db.js";
import dotenv from "dotenv"
import cors from "cors";

dotenv.config();

const app = express();
const port  = process.env.PORT || 5001;

//app.use() registers middleware:
//With no path, it applies to every request.
//This middleware runs for every request and parses JSON request data:

app.use(cors({
    origin : "http://localhost:5173",
}));
app.use(express.json()); // middleware we can access the req.body 
app.use(rateLimiter);


// ORDER OF MIDDLE WARES IS IMPORTANT

// app.use((req, res, next) => {
//     console.log(`Req method is ${req.method} & req url is ${req.url}`);
//     next();
// });


// Routes

app.use("/api/notes", notesRouter);


ConnectBD().then(()=>{
    app.listen(port , ()=>{
        console.log("Server started on Port : " + port);
    })
})


