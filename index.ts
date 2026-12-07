import express from "express";
import cors from "cors";
import Hello from "./Hello";
import Kambaz from "./Kambaz";
import Lab5 from "./Lab5/index";
import Bunny from "./Bunny";
import session from "express-session";
import "dotenv/config";
import mongoose from "mongoose";
import Lab6 from "./Lab6/routes";

const CONNECTION_STRING =
  process.env.DATABASE_CONNECTION_STRING ||
  "mongodb://127.0.0.1:27017/kambaz";

const app = express();

app.use(cors({
	credentials: true,
	origin: process.env.CLIENT_URL || "http://localhost:3000",
	// origin: "http://localhost:3000",
}));
const sessionOptions: session.SessionOptions = {
	secret: process.env.SESSION_SECRET || "kambaz",
	resave: false,
	saveUninitialized: false,
};
if(process.env.SERVER_ENV !== "development"){
	sessionOptions.proxy = true;
	sessionOptions.cookie ={
		sameSite: "none",
		secure: true,
	};
}
app.use(express.json());
app.use(session(sessionOptions));
app.use(
	["/api/users", "/api/courses", "/api/modules", "/api/assignments", "/lab6/todos"],
	(_req, res, next) => {
		if (mongoose.connection.readyState !== 1) {
			res.status(503).json({ message: "MongoDB is unavailable" });
			return;
		}
		next();
	},
);
Kambaz(app);
Lab5(app);
Lab6(app);
Hello(app);
Bunny(app);
app.listen(process.env.PORT || 4000);

mongoose.connect(CONNECTION_STRING, { dbName: "kambaz" }).catch((error) => {
	console.error("MongoDB connection failed", {
		name: error.name,
		code: error.code,
		codeName: error.codeName,
		syscall: error.syscall,
		topology: error.reason?.type,
	});
});

