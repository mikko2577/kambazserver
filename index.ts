import express from "express";
import cors from "cors";
import Hello from "./Hello";
import Kambaz from "./Kambaz";
import Lab5 from "./Lab5/index";
import Bunny from "./Bunny";
import "dotenv/config";
import session from "express-session";


const app = express();

app.use(cors({
	credentials: true,
	origin: process.env.CLIENT_URL || "http://localhost:3000",
}));
const sessionOptions = {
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
// UserRoutes(app, db);
Kambaz(app);
Lab5(app);
Hello(app);
Bunny(app);

app.listen(process.env.PORT || 4000);



