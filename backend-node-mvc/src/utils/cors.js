export const corsOptions = {
    origin: process.env.ALLOWED_ORIGINS || "http:localhost:5173",
    credentials: true,
    methods:["GET", "PUT", "POST", "DELETE", "OPTIONS", "PATH"]
};