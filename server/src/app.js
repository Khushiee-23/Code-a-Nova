import connectDatabase from "./config/db.js";

// ...after app.get("/api/health", ...) and before the route mounts:

app.use(async(req, res, next) => {
    try {
        await connectDatabase();
        next();
    } catch (error) {
        next(error);
    }
});

app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/hackathon", hackathonRoutes);