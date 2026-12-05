import {Express} from "express";
import UserRoutes from "./Users/routes";
import CourseRoutes from "./Courses/routes";
import ModuleRoutes from "./Modules/routes";
import EnrollmentRoutes from "./Enrollment/routes";
import AssignmentRoutes from "./Assignment/routes";
import db from "./Database";

export default function Kambaz(app: Express){
	// UserRoutes(app, db);
	UserRoutes(app);
	CourseRoutes(app);
	ModuleRoutes(app);
	EnrollmentRoutes(app);
	AssignmentRoutes(app);
}