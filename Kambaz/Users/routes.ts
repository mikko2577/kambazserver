
import UsersDao from "./dao";
import { userRoles } from "./schema";


export default function UserRoutes(app){
	const dao = UsersDao();
// 	let currentUser = null;

	const signin = async (req, res) => {
		const {username, password} = req.body;
		//login success: object, login faild: null
		const currentUser = await dao.findUserByCredentials(username, password);
		if(currentUser){
			req.session["currentUser"] = currentUser;
			res.json(currentUser);
		} else{
			res.status(401).json({message: "Unable to login. Try again later."})
		}
		
	};

	const signup = async (req, res) => {
		const user = await dao.findUserByUsername(req.body.username);
		if(user){
			res.status(400).json({message:"Username already in use"});
			return;
		}
		let currentUser;
		try {
			currentUser = await dao.createUser(req.body);
		} catch (error) {
			if (error.code !== 11000) throw error;
			res.status(400).json({ message: "Username already in use" });
			return;
		}
		req.session["currentUser"] = currentUser;
		res.json(currentUser);
	};

	const updateUser = async (req, res) => {
	  const { userId } = req.params;
	  const userUpdates = req.body;
	  await dao.updateUser(userId, userUpdates);
	  const updatedUser = await dao.findUserById(userId);
	  const currentUser = req.session["currentUser"];
	  if (currentUser && currentUser._id === userId) {
	    req.session["currentUser"] = updatedUser;
	  }
	  res.json(updatedUser);
	};
	// const updateUser = (req, res) => {
	// 	const userId = req.params.userId;
	// 	const userUpdates = req.body;
	// 	dao.updateUser(userId, userUpdates);
	// 	currentUser = dao.findUserById(userId);
	// 	res.json(currentUser);
	// }
	const signout = (req, res) => {
		req.session.destroy();
		// currentUser = null;
		res.sendStatus(200);
	};
	const profile = (req, res) => {
		//take the currentUser from req.session
		const currentUser = req.session["currentUser"];
		if(!currentUser){
			res.sendStatus(401);
			return;
		}
		res.json(currentUser);
	};

	const findAllUsers = async (req, res) => {
		const { role, name } = req.query;
		if ((role !== undefined && typeof role !== "string") ||
		    (name !== undefined && typeof name !== "string")) {
			res.status(400).json({ message: "role and name must be strings" });
			return;
		}
		const matchingRole = userRoles.find((value) => value === role);
		if (role && !matchingRole) {
			res.json([]);
			return;
		}
		const users = name
			? await dao.findUsersByPartialName(name, matchingRole)
			: matchingRole
				? await dao.findUsersByRole(matchingRole)
				: await dao.findAllUsers();
		res.json(users);
	};

	const createUser = async (req, res) => {
	  const user = await dao.createUser(req.body);
	  res.json(user);
	};

	const findUserById = async (req, res) => {
    	const user = await dao.findUserById(req.params.userId);
    	res.json(user);
  	};

	app.post("/api/users/signup", signup);
	app.post("/api/users/signin", signin);
	app.put("/api/users/:userId", updateUser);
	app.post("/api/users/signout", signout);
	app.get("/api/users/profile", profile);
	app.get("/api/users", findAllUsers);
	app.post("/api/users", createUser);
	app.get("/api/users/:userId", findUserById);
  	app.delete("/api/users/:userId", async (req, res) => {
	    const status = await dao.deleteUser(req.params.userId);
	    res.json(status);
  	});
}
