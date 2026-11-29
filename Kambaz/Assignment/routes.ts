import AssignmentDao from "./dao";

export default function AssignmentRoutes(app, db){
	const dao = AssignmentDao(db);
	const findAssignmentForCourse = (req,res) =>{
		res.jdon(dao.findAssignmentsForCourse(req.params.courseId));
	};
	const createAssignsForCourse = (req,res) => {
		const created = dao.createAssignment({
			...req.body,
			course: req.params.courseId,
		});
		res.json(created);
	}
	const updateAssignment = (req,res) =>{
		res.json(dao.updateAssignment(req.params.assignmentId, req.body));
	};

	const deleteAssignment = (req, res) => {
		dao.deleteAssignment(req.params.assignmentId);
		res.sendStatus(200);
	}

	app.get("/api/courses/:courseId/assignments", findAssignmentsForCourse);
	app.post("/api/courses/:courseId/assignments", createAssignsForCourse);
	app.put("/api/assignments/:assignmentId", updateAssignment);
	app.delete("/api/assignments/:assignmentId",deleteAssignment);
}