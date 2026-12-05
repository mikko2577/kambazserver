import AssignmentDao from "./dao";

export default function AssignmentRoutes(app){
	const dao = AssignmentDao();

	const findAssignmentsForCourse = async (req, res) => {
		const assignments = await dao.findAssignmentsForCourse(req.params.courseId);
		res.json(assignments);
	};
	const createAssignmentForCourse = async (req, res) => {
		const created = await dao.createAssignment({
			...req.body,
			course: req.params.courseId,
		});
		res.json(created);
	};
	const updateAssignment = async (req, res) => {
		const status = await dao.updateAssignment(req.params.assignmentId, req.body);
		res.json(status);
	};
	const deleteAssignment = async (req, res) => {
		await dao.deleteAssignment(req.params.assignmentId);
		res.sendStatus(200);
	};

	app.get("/api/courses/:courseId/assignments", findAssignmentsForCourse);
	app.post("/api/courses/:courseId/assignments", createAssignmentForCourse);
	app.put("/api/assignments/:assignmentId", updateAssignment);
	app.delete("/api/assignments/:assignmentId", deleteAssignment);
}

// ---- original in-memory version (kept for reference) ----
// import AssignmentDao from "./dao";
//
// export default function AssignmentRoutes(app, db){
// 	const dao = AssignmentDao(db);
// 	const findAssignmentForCourse = (req,res) =>{
// 		res.jdon(dao.findAssignmentsForCourse(req.params.courseId));
// 	};
// 	const createAssignsForCourse = (req,res) => {
// 		const created = dao.createAssignment({
// 			...req.body,
// 			course: req.params.courseId,
// 		});
// 		res.json(created);
// 	}
// 	const updateAssignment = (req,res) =>{
// 		res.json(dao.updateAssignment(req.params.assignmentId, req.body));
// 	};
//
// 	const deleteAssignment = (req, res) => {
// 		dao.deleteAssignment(req.params.assignmentId);
// 		res.sendStatus(200);
// 	}
//
// 	app.get("/api/courses/:courseId/assignments", findAssignmentsForCourse);
// 	app.post("/api/courses/:courseId/assignments", createAssignsForCourse);
// 	app.put("/api/assignments/:assignmentId", updateAssignment);
// 	app.delete("/api/assignments/:assignmentId",deleteAssignment);
// }
