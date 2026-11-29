import {Express} from "express";
import UserRoutes from "./Users/routes";
import CourseRoutes from "./Courses/routes";
import db from "./Database";

export default function Kambaz(app: Express){
	UserRoutes(app, db);
	CourseRoutes(app,db);
}