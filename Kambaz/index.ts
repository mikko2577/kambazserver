import {Express} from "express";
import UserRoutes from "./Users/routes";
import CourseRoutes from "./Courses/routes";
import ModuleRoutes from "./Modules/routes";
import EnrollmentRoutes from "./Enrollment/routes";
import AssignmentRoutes from "./Assignment/routes";
import QuizRoutes from "./Quizzes/routes";
import QuizAttemptRoutes from "./QuizAttempts/routes";
export default function Kambaz(app: Express){
	UserRoutes(app);
	CourseRoutes(app);
	ModuleRoutes(app);
	EnrollmentRoutes(app);
	AssignmentRoutes(app);
	QuizRoutes(app);
	QuizAttemptRoutes(app);
}
