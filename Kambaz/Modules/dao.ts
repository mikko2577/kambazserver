import {v4 as uuidv4} from "uuid";

export default function ModuleDao(db){
	function findModulesForCourse(courseId){
		const { modules } = db;
		return modules.filter((module) => module.course === courseId);
	}
	function deleteModule(moduleId) {
		const { modules} = db;
		db.modules = modules.filter((module) => module._id !== moduleId);
	}
	function updateModule(moduleId, moduleUpdates){
		const { modules } =db;
		const module = module.find((module) => module._id === moduleId);
		Object.assign(module, moduleUpdates);
		return module;
	}

	return{
		findModulesForCourse,
		deleteModule,
    	updateModule,
	};
}
