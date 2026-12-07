import { Express, Request, Response } from "express";
import { v4 as uuidv4 } from "uuid";
import * as dao from "./dao.ts";
// import enrollmentModel from "../Enrollment/model.ts";


export default function QuizRoutes(app: Express){
 // const canAccessCourse = async (req: Request, courseId: string ) => {
 //    const currentUser = req.session["currentUser"];
 //    if (!currentUser) {
 //      return false;
 //    }
 //    const enrollment = await enrollmentModel.findOne({
 //      user: currentUser._id,
 //      course: courseId,
 //    });
 //    return !!enrollment;
 //  };
  const canAccessCourse = async (
  req: Request,
    _courseId: string
  ) => {
    console.log(req.session);
    const currentUser = req.session["currentUser"];
    console.log("quiz section user exist", !!currentUser);
    return !!currentUser;
  };
  	
 const createQuiz = async (req: Request, res: Response) => {
    const { cid } = req.params;
    const currentUser = req.session["currentUser"];
    if (
      currentUser?.role !== "FACULTY" ||
      !(await canAccessCourse(req, cid))
    ) {
      res.sendStatus(403);
      return;
    }
    const quiz = await dao.createQuiz(cid);
    res.json(quiz);
  };

 const findQuizzesForCourse = async (req: Request, res: Response) => {
    const { cid } = req.params;
    const currentUser = req.session["currentUser"];
    if (!(await canAccessCourse(req, cid))) {
      res.sendStatus(403);
      return;
    }
    const quizzes = await dao.findQuizzesForCourse(cid);
    if (currentUser.role === "FACULTY") {
      res.json(quizzes);
    } else {
      const publishedQuizzes = quizzes
        .filter((quiz) => quiz.published)
        .map((quiz) => {
          const data = quiz.toObject();
          return {
            ...data,
            accessCode: undefined,
            questions: data.questions.map((question) => ({
              ...question,
              qcorrect: undefined,
              qcorrectAnswers: undefined,
            })),
          };
        });
      res.json(publishedQuizzes);
    }
  };

  const findQuizById = async (req: Request, res: Response) => {
    const { qid } = req.params;
    const currentUser = req.session["currentUser"];
    const quiz = await dao.findQuizById(qid);
    if (!quiz) {
      res.sendStatus(404);
      return;
    }
    if (!(await canAccessCourse(req, quiz.course!))) {
      res.sendStatus(403);
      return;
    }
    if (currentUser.role === "FACULTY") {
      res.json(quiz);
      return;
    }
    if (!quiz.published) {
      res.sendStatus(403);
      return;
    }
    const data = quiz.toObject();
    res.json({
      ...data,
      accessCode: undefined,
      questions: data.questions.map((question) => ({
        ...question,
        qcorrect: undefined,
        qcorrectAnswers: undefined,
      })),
    });
  };

  const updateQuiz = async (req: Request, res: Response) => {
    const { qid } = req.params;
    const currentUser = req.session["currentUser"];
    const quiz = await dao.findQuizById(qid);
    if (!quiz) {
      res.sendStatus(404);
      return;
    }
    if (
      currentUser?.role !== "FACULTY" ||
      !(await canAccessCourse(req, quiz.course!))
    ) {
      res.sendStatus(403);
      return;
    }
    const updates = { ...req.body };
    delete updates._id;
    delete updates.course;
    delete updates.totalScore;
    if (updates.questions) {
      updates.questions = updates.questions.map(
        (question: any) => ({
          ...question,
          _id: question._id || uuidv4(),
        })
      );
    }
    const status = await dao.updateQuiz(qid, updates);
    res.json(status);
  };

  const deleteQuiz = async (req: Request, res: Response) => {
    const { qid } = req.params;
    const currentUser = req.session["currentUser"];
    const quiz = await dao.findQuizById(qid);
    if (!quiz) {
      res.sendStatus(404);
      return;
    }
    if (
      currentUser?.role !== "FACULTY" ||
      !(await canAccessCourse(req, quiz.course!))
    ) {
      res.sendStatus(403);
      return;
    }
    const status = await dao.deleteQuiz(qid);
    res.json(status);
  };

const publishQuiz = async (req: Request, res: Response) => {
    const { qid } = req.params;
    const { published } = req.body;
    const currentUser = req.session["currentUser"];
    const quiz = await dao.findQuizById(qid);
    if (!quiz) {
      res.sendStatus(404);
      return;
    }
    if (
      currentUser?.role !== "FACULTY" ||
      !(await canAccessCourse(req, quiz.course!))
    ) {
      res.sendStatus(403);
      return;
    }
    if (typeof published !== "boolean") {
      res.sendStatus(400);
      return;
    }
    const status = await dao.publishQuiz(qid, published);
    res.json(status);
  };

  app.post("/api/courses/:cid/quizzes", createQuiz);
  app.get("/api/courses/:cid/quizzes", findQuizzesForCourse);
  app.get("/api/quizzes/:qid", findQuizById);
  app.put("/api/quizzes/:qid", updateQuiz);
  app.delete("/api/quizzes/:qid", deleteQuiz);
  app.patch("/api/quizzes/:qid/publish", publishQuiz);
}