import model from "./model";
import {v4 as uuidv4} from "uuid";
import type { UserRole } from "./schema";

export default function UsersDao() {
  const findAllUsers = () => model.find();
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

  const findUsersByRole = (role: UserRole) => model.find({ role });
  const findUsersByPartialName = (partialName: string, role?: UserRole) => {
    const escapedName = partialName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(escapedName, "i");
    return model.find({
      ...(role ? { role } : {}),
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



