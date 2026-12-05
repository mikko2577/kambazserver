import {v4 as uuidv4} from "uuid";
import model from "./model";

export default function AssignmentsDao() {
	const findAssignmentsForCourse = (courseId) => model.find({ course: courseId });

	const createAssignment = (assignment) => {
		const newAssignment = { ...assignment, _id: uuidv4() };
		return model.create(newAssignment);
	};

	const updateAssignment = (assignmentId, updates) =>
		model.updateOne({ _id: assignmentId }, { $set: updates });

	const deleteAssignment = (assignmentId) =>
		model.deleteOne({ _id: assignmentId });

	return {
		findAssignmentsForCourse,
		createAssignment,
		updateAssignment,
		deleteAssignment,
	};
}

// ---- original in-memory version (kept for reference) ----
// import {v4 as uuid} from "uuid";
//
// export default function AssignmentsDao(db){
// 	const finsAssigmentsForCourse = (courseId) =>
// 	db.assignments.filter((assignment) => assignment.course === courseId);
// 	const createAssignment = (assignment) =>{
// 		const created = { ...assignment, _id: uuidv4()};
// 		db.assignment = [...db.assignments, created];
// 		return created;
// 	};
// 	const updateAssignment = (assignmentId, updates) =>{
// 		const assignment = db.assignments.find((item) => item._id === assignmentId);
// 		Object.assign(assignment, updates);
// 		return assignment;
// 	};
// 	const deleteAssignemnt = (assignmentId, updates) => {
// 		const assignment = db.assignments.find((item) => item._id === assignmentId);
// 	}
// 	return {
// 		findAssignmentForCourse,
// 		createAssingment,
// 		updateAssignment,
// 		deleteAssignemnt,
// 	}
// }
