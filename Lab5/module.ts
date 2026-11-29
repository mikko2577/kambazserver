const module = {
    "_id": "M101",
    "name": "Introduction to Rocket Propulsion",
    "description": "Basic principles of rocket propulsion and rocket engines.",
    "course": "RS101",
    "lessons": [
				    {
				        "_id": "L101",
				        "name": "History of Rocketry",
				        "description": "A brief history of rocketry and space exploration.",
				        "module": "M101"
				    },
				]
}

export default function Module(app){
	const getModule = (req, res)=>{
		res.json(module);
	};
	const getModuleName = (req, res) => {
		res.json(module.name);
	}
	const setModuleName = (req, res) => {
		const {newModuleName} = req.params;
		module.name = newModuleName;
		res.json(module);
	}

	const setModuleDescription = (req, res) => {
		const {newModuleDescription} = req.params;
		module.description = newModuleDescription;
		res.json(module);
	}

	app.get("/lab5/module", getModule);
	app.get("/lab5/module/name",getModuleName);
	app.get("/lab5/module/name/:newModuleName",setModuleName);
	app.get("/lab5/module/description/:newModuleDescription",setModuleDescription);
}