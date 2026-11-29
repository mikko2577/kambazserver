import PathParameters from "./PathParameters";
import type {Express, Request, Responds} from "express";
import QueryParameters from "./QueryParameters";
import WorkingWithRemoteObjects from "./WorkingWithRemoteObjects";
import WorkingWithRemoteArrays from "./WorkingWithRemoteArrays";
import Module from "./module";

export default function Lab5(app: Express){
	
	app.get("/lab5/welcome", (req: Request, res: Responds) =>{
		
		res.send("welcome to Lab 5");
	});

	//server: javascript /client: react html
	PathParameters(app);
	QueryParameters(app);
	WorkingWithRemoteObjects(app);
	WorkingWithRemoteArrays(app);
	Module(app);
}