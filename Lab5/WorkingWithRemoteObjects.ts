const assignment = {
	  id: 1,
	  title: "NodeJS Assignment",
	  description: "Create a NodeJS server with ExpressJS",
	  due: "2021-10-10",
	  completed: false,
	  score: 0,
}


//file name: WorkingWithRemoteObjects
export default function WorkingWithRemoteObjects(app){
	const getAssingment = (req, res)=>{
		res.json(assignment);
	};

	const getAssignmentTitle = (req, res) => {
		res.json(assignment.title);
	}
	const setAssignmentTitle = (req, res) => {
		const {newTitle} = req.params;
		assignment.title = newTitle;
		res.json(assignment);
	}
	const setAssignmentScore =(req, res) =>{
		const{newScore} = req.params;
		assignment.score = newScore;
		res.json(assignment);
	}
	const setAssignmentCompleted = (req, res)=>{
		const {newCompleted} = req.params;
		// const newCompletedb = Boolean(newCompleted);
		assignment.completed = newCompleted;
		// console.log(newCompleted, newCompletedb, assignment.completed);
		res.json(assignment);
	}
	


	app.get("/lab5/assignment/title", getAssignmentTitle);
	app.get("/lab5/assignment", getAssingment);
	app.get("/lab5/assignment/title/:newTitle", setAssignmentTitle);
	app.get("/lab5/assignment/completed/:newCompleted", setAssignmentCompleted);
	
}

