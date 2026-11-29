let todos = [
	{ id: 1, title: "Task 1", completed: false},
	{ id: 2, title: "Task 2", completed: true},
	{ id: 3, title: "Task 3", completed: false},
	{ id: 4, title: "Task 4", completed: true},

];

export default function WorkingWithRemoteArrays(app){
	const getTodoById = (req,res)=>{
		const{id} = req.params;
		const todo = todos.find((t)=>t.id === parseInt(id));
		res.json(todo);

	}
	const getTodos = (req,res)=>{
		console.log("from get", req.body)
		const {completed} = req.query;
		if(completed !== undefined){
			const completedBool = completed === "true";
			res.json(todos.filter((t)=>t.completed === completedBool));
			return;
		}
		res.json(todos);
	}
	const createNewTodo = (req,res) =>{
		const newTodo = {
			id: new Date().getTime(),
			restitle: "New Task",
			completed: false, 
		};
		todos.push(newTodo);
		res.json(todos);
	}
	const removeTodo = (req, res) =>{
		const {id} = req.params;
		const todoIndex = todos.findIndex((t) => t.id === parseInt(id));
		todos.splice(todoIndex, 1);
		res.json(todos);

	}
	const updateTodoTitle =(req, res) =>{
		const {id, title} = req.params;
		const todo = todos.find((t)=>t.id === parseInt(id));
		todo.title = title;
		res.json(todos);
	};
	const updateTodoCompleted = (req, res)=>{
		const {id, completed} = req.params;
		const todo = todos.find((t)=>t.id === parseInt(id));
		todo.completed = completed === "true";
		res.json(todo);
	}

	const updateTodoDescription = (req, res)=>{
		const {id, description} = req.params;
		const todo = todos.find((t)=>t.id === parseInt(id));
		todo.title = description;
		res.json(todo);
	}
	const getTodoDescription = (req, res)=>{
		const {id} = req.params;
		const todo = todos.find((t)=>t.id === parseInt(id));
		res.json(todo.title);
	}
	const getTodoCompleted = (req, res) =>{
		const {id} = req.params;
		const todo = todos.find((t)=>t.id === parseInt(id));
		res.json(todo.completed);
	}
	const postNewTodo = (req, res) =>{
		console.log("req.body", req.body)
		const newTodo = { ...req.body, id: new Date().getTime()};
		todos.push(newTodo);
		res.json(newTodo);
	}
	const deleteTodo = (req, res) => {
		const { id } = req.params;
		const todoIndex = todos.findIndex((t)=>t.id === parseInt(id));
		if(todoIndex === -1){
			res.status(404).json({ message: `Unable to delete Todo with ID ${id}`});
			return;
		}
		todos.splice(todoIndex, 1);
		res.sendStatus(200);
	};

	const updateTodo = (req, res) => {
		const { id} =req.params;
		const todoIndex = todos.findIndex((t)=>t.id === parseInt(id));
		if(todoIndex === -1){
			res.status(404).jason({message: `Unable to update Todo with ID ${id}`});
			return;
		}
		todos = todos.map((t)=>{
			if(t.id === parseInt(id)){
				return {...t, ...req.body};
			}
				return t;
			});
		res.sendStatus(200);
		};
		
	app.get("/lab5/todos", getTodos);
	//same effect as app.post("/lab5/todos", postNewTodo);
	app.get("/lab5/todos/create", createNewTodo);
	app.delete("/lab5/todos/:id", deleteTodo);
	app.get("/lab5/todos/:id/delete", removeTodo);
	app.get("/lab5/todos/:id", getTodoById);
	app.get("/lab5/todos/:id/title/:title", updateTodoTitle);
	app.get("/lab5/todos/:id/complete/:completed", updateTodoCompleted);
	app.get("/lab5/todos/:id/complete", getTodoCompleted);
	app.get("/lab5/todos/:id/describe/:description", updateTodoDescription);
	app.get("/lab5/todos/:id/describe", getTodoDescription);
	//modifying
	app.post("/lab5/todos", postNewTodo);
	app.put("/lab5/todos/:id", updateTodo);
}