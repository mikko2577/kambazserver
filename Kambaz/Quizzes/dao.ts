import model from "./model";
import {v4 as uuidv4} from "uuid"; 

export const createQuiz = (courseId: string) => {
  const newQuiz = {
    _id: uuidv4(),
    course: courseId,
  };
  return model.create(newQuiz);
};

export const findQuizzesForCourse = (courseId: string) =>
  model.find({ course: courseId });

export const findQuizById = (quizId: string) =>
  model.findById(quizId);

export const updateQuiz = (quizId: string, quiz: any) => {
  if (quiz.questions) {
    quiz.totalScore = quiz.questions.reduce(
      (total: number, question: any) =>
        total + Number(question.qscore),
      0
    );
  }
  return model.updateOne(
    { _id: quizId },
    { $set: quiz }
  );
};

export const deleteQuiz = (quizId: string) =>
  model.deleteOne({ _id: quizId });

export const publishQuiz = (
  quizId: string,
  published: boolean
) => model.updateOne(
    { _id: quizId },
    { $set: { published: published } }
);