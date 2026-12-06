import EnrollmentDao from "./dao";

export default function EnrollmentRoutes(app){
	const dao = EnrollmentDao();

	const resolveUserId = (req, res) => {
		let {userId} = req.params;
		if(userId === "current"){
			const currentUser = req.session["currentUser"];
			if(!currentUser){
				res.sendStatus(401);
				return null;
			}
			userId = currentUser._id;
		}
		return userId;
	};

	const enrollUserInCourse = async (req, res) => {
		const userId = resolveUserId(req, res);
		if(!userId) return;
		const enrollment = await dao.enrollUserInCourse(userId, req.params.courseId);
		res.json(enrollment);
	};
	const unenrollUserFromCourse = async (req, res) => {
		const userId = resolveUserId(req, res);
		if(!userId) return;
		await dao.unenrollUserFromCourse(userId, req.params.courseId);
		res.sendStatus(200);
	};

	const findUsersForCourse = async (req, res) => {
		res.json(await dao.findUsersForCourse(req.params.courseId));
	};

	app.get("/api/courses/:courseId/users", findUsersForCourse);
	app.post("/api/users/:userId/courses/:courseId", enrollUserInCourse);
	app.delete("/api/users/:userId/courses/:courseId", unenrollUserFromCourse);
}
