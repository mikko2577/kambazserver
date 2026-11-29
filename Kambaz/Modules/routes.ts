import ModulesDao from "./dao";

export default function ModuleRoutes(app, db){
	const dao = ModulesDao(db);
	const findModulesForCourse = (req, res) =>{
		const {courseId} =req.params;
		res.json(dao.findModulesForCourse(courseId));

	}
	const deleteModule = (req, res) =>{
		const {moduleId} = req.params;
		dao.deleteModule(moduleId);
		res.sendStatus(200);
	};
	const updateModule = (req, res)=>{
		const {moduleId} = req.params;
		const status = dao.updateModule(moduleId, req.body);
		res.json(status);
	}

	app.get("/api/courses/:courseId/modules", findModulesForCourse);
	app.delete("/api/modules/:moduleId", deleteModule);
	app.put("/api/modules/:moduleId", updateModule);
}