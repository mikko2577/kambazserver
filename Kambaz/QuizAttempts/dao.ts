import model from "./model";
import { v4 as uuidv4 } from "uuid";

export const createAttempt = (attempt: any) => {
  const newAttempt = {
    ...attempt,
    _id: uuidv4(),
  };

  return model.create(newAttempt);
};

export const findAttemptById = (attemptId: string) =>
  model.findById(attemptId);

export const findAttemptsForStudent = (
  quizId: string,
  studentId: string
) =>
  model.find({
    quiz: quizId,
    student: studentId,
  });

export const findInProgressAttempt = (
  quizId: string,
  studentId: string
) =>
  model.findOne({
    quiz: quizId,
    student: studentId,
    status: "in-progress",
  });

export const findLatestAttempt = (
  quizId: string,
  studentId: string
) =>
  model
    .findOne({
      quiz: quizId,
      student: studentId,
      status: "submitted",
    })
    .sort({ submittedAt: -1 });

export const submitAttempt = (
  attemptId: string,
  attempt: any
) =>
  model.findOneAndUpdate(
    {
      _id: attemptId,
      status: "in-progress",
    },
    { $set: attempt },
    { new: true }
  );

export const deleteAttemptsForQuiz = (quizId: string) =>
  model.deleteMany({ quiz: quizId });

