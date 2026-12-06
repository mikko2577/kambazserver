import {v4 as uuidv4} from "uuid";
import model from "./model";
import userModel from "../Users/model";

export default function EnrollmentDao() {
	const enrollUserInCourse = async (userId, courseId) => {
		// avoid duplicate enrollment records
		const existing = await model.findOne({ user: userId, course: courseId });
		if (existing) return existing;
		return model.create({ _id: uuidv4(), user: userId, course: courseId });
	};
	const unenrollUserFromCourse = (userId, courseId) =>
		model.deleteOne({ user: userId, course: courseId });
	const findUsersForCourse = async (courseId) => {
		const enrollments = await model.find({ course: courseId });
		const userIds = enrollments.map((e) => e.user);
		return userModel.find({ _id: { $in: userIds } });
	};
	const findEnrollmentsForUser = (userId) => model.find({ user: userId });
	const deleteEnrollmentsForCourse = (courseId) =>
		model.deleteMany({ course: courseId });

	return {
		enrollUserInCourse,
		unenrollUserFromCourse,
		findEnrollmentsForUser,
		findUsersForCourse,
		deleteEnrollmentsForCourse,
	};
}
