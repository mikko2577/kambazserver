import {v4 as uuidv4} from "uuid";

export default function ModuleDao(db){
	function findModulesForCourse(courseId){
		const { module} = db;
		return modules.filter((module) => module.course === courseId);
	}
	function deleteModule(moduleId) {
		const {modules} = db;
		db.modules = modules.filter((module) => module._id !== moduleId);
	}
	function upadteModule(moduleId, moduleUpdates){
		const { module} =db;
		const module = module.find((module) => module._id === moduleId);
		Object.assign(module, moduleUpdates);
		return module;
	}

	return{
		
		findModulesForCourse
	};
}
