import model from "./model";
import {v4 as uuidv4} from "uuid";

export default function UsersDao() {
  const findAllUsers = () => {
    console.log("in dao", model.db.name, model.collection.name);
    return model.find();
  }
  const findUserById = (userId) => model.findById(userId);
  const findUserByUsername = (username) =>
    model.findOne({ username: username });
  const findUserByCredentials = (username, password) =>
    model.findOne({ username, password });
  const updateUser = (userId, user) =>
    model.updateOne({ _id: userId }, { $set: user });
  const deleteUser = (userId) => model.deleteOne({ _id: userId });
  const createUser = (user) => {
    const newUser = { ...user, _id: uuidv4() };
    return model.create(newUser);
  };

  const findUsersByRole = (role) => model.find({ role });
  const findUsersByPartialName = (partialName) => {
    const regex = new RegExp(partialName, "i");
    return model.find({
      $or: [
        { firstName: { $regex: regex } },
        { lastName: { $regex: regex } },
      ],
    });
  };

  return {
    createUser, findAllUsers, findUserById,
    findUserByUsername, findUserByCredentials, updateUser, deleteUser,
    findUsersByRole, findUsersByPartialName, 
  };
}



// export default function UsersDao(db){
// 	let { users} = db;
// 	console.log(users)

// 	const createUser = ( user) => {
// 		//uuid unique user id
// 		const newUser = {...user, _id:uuidv4()};
// 		users = [...users, newUser];
// 		return newUser;
// 	}
// 	const findUserByUsername = (username) =>
// 		users.find((user) => user.username === username);
// 	const findUserByCredentials = (username, password) =>
// 		users.find((user)=>
// 			user.username === username && user.password === password);
// 	const findUserById = (userId) =>
// 		users.find((user) => user._id === userId);
// 	const updateUser = (userId, user) =>
// 		(users = users.map((u) => (u._id=== userId ? user : u)));


// 	return {
// 		findUserByCredentials, 
// 		findUserByUsername,
// 		findUserById,
// 		updateUser,
// 		createUser,
// 	};
// }



