import { Express, Request, Response } from "express";
import * as dao from "./dao";
import * as quizDao from "../Quizzes/dao";
import enrollmentModel from "../Enrollment/model";

export default function QuizAttemptRoutes(app: Express) {

  // Check course access
  const canAccessCourse = async (
    req: Request,
    courseId: string
  ) => {
    const currentUser = req.session["currentUser"];

    if (!currentUser) {
      return false;
    }

    const enrollment = await enrollmentModel.findOne({
      user: currentUser._id,
      course: courseId,
    });

    return !!enrollment;
  };

  // Grade quiz answers
  const gradeAnswers = (quiz: any, answers: any[]) => {
    const gradedAnswers = quiz.questions.map(
      (question: any) => {
        const submittedAnswer = answers.find(
          (item: any) =>
            item.questionId === question._id
        );

        const answer = submittedAnswer?.answer || "";

        let isCorrect = false;

        if (answer.trim() !== "") {
          if (question.qtype === "Fill in blanks") {
            isCorrect = question.qcorrectAnswers.some(
              (correctAnswer: string) =>
                correctAnswer.trim().toLowerCase() ===
                answer.trim().toLowerCase()
            );
          } else {
            isCorrect = answer === question.qcorrect;
          }
        }

        return {
          questionId: question._id,
          answer: answer,
          isCorrect: isCorrect,
          pointsEarned: isCorrect
            ? question.qscore
            : 0,
        };
      }
    );

    const score = gradedAnswers.reduce(
      (total: number, answer: any) =>
        total + answer.pointsEarned,
      0
    );

    return {
      answers: gradedAnswers,
      score: score,
      totalScore: quiz.totalScore,
    };
  };

  // Validate submitted answer format
  const validAnswers = (answers: any) =>
    Array.isArray(answers) &&
    answers.every(
      (item: any) =>
        item &&
        typeof item.questionId === "string" &&
        typeof item.answer === "string"
    );

  // Hide grading details when correct answers
  // are not allowed to be shown
  const formatResult = (quiz: any, attempt: any) => {
    const result = attempt.toObject();

    if (quiz.showCorrectAnswers !== "Immediately") {
      result.answers = result.answers.map(
        (answer: any) => ({
          questionId: answer.questionId,
          answer: answer.answer,
        })
      );
    }

    return result;
  };

  // Start a quiz attempt
  const startAttempt = async (
    req: Request,
    res: Response
  ) => {
    const qid = String(req.params.qid);
    const currentUser = req.session["currentUser"];
    const { accessCode } = req.body || {};

    if (!currentUser) {
      res.sendStatus(401);
      return;
    }

    if (currentUser.role !== "STUDENT") {
      res.sendStatus(403);
      return;
    }

    const quiz = await quizDao.findQuizById(qid);

    if (!quiz) {
      res.sendStatus(404);
      return;
    }

    if (!(await canAccessCourse(req, quiz.course!))) {
      res.sendStatus(403);
      return;
    }

    if (!quiz.published) {
      res.status(403).json({
        message: "Quiz is not published",
      });
      return;
    }

    // Check availability dates
    const now = new Date();

    if (quiz.available && now < quiz.available) {
      res.status(403).json({
        message: "Quiz is not available yet",
      });
      return;
    }

    if (quiz.until && now >= quiz.until) {
      res.status(403).json({
        message: "Quiz is closed",
      });
      return;
    }

    // Validate access code
    if (
      quiz.accessCode &&
      quiz.accessCode !== accessCode
    ) {
      res.status(403).json({
        message: "Incorrect access code",
      });
      return;
    }

    // Resume an existing unfinished attempt
    const existingAttempt =
      await dao.findInProgressAttempt(
        qid,
        currentUser._id
      );

    if (existingAttempt) {
      res.json(existingAttempt);
      return;
    }

    // Check previous attempts
    const attempts =
      await dao.findAttemptsForStudent(
        qid,
        currentUser._id
      );

    const maxAttempts = quiz.allowMultiple
      ? quiz.howManyAttempts
      : 1;

    if (attempts.length >= maxAttempts) {
      res.status(403).json({
        message: "No attempts remaining",
      });
      return;
    }

    // Create a new attempt
    const attempt = await dao.createAttempt({
      quiz: qid,
      student: currentUser._id,
      attemptNumber: attempts.length + 1,
      startedAt: now,
      totalScore: quiz.totalScore,
    });

    res.json(attempt);
  };

  // Submit a quiz attempt
  const submitAttempt = async (
    req: Request,
    res: Response
  ) => {
    const qid = String(req.params.qid);
    const aid = String(req.params.aid);
    const currentUser = req.session["currentUser"];
    const { answers } = req.body || {};

    if (!currentUser) {
      res.sendStatus(401);
      return;
    }

    if (currentUser.role !== "STUDENT") {
      res.sendStatus(403);
      return;
    }

    if (!validAnswers(answers)) {
      res.status(400).json({
        message: "Invalid answers",
      });
      return;
    }

    const quiz = await quizDao.findQuizById(qid);
    const attempt = await dao.findAttemptById(aid);

    if (!quiz || !attempt) {
      res.sendStatus(404);
      return;
    }

    if (!(await canAccessCourse(req, quiz.course!))) {
      res.sendStatus(403);
      return;
    }

    // Check attempt ownership
    if (
      attempt.student !== currentUser._id ||
      attempt.quiz !== qid
    ) {
      res.sendStatus(403);
      return;
    }

    // Prevent repeated submissions
    if (attempt.status === "submitted") {
      res.status(400).json({
        message: "Quiz has already been submitted",
      });
      return;
    }

    // Calculate time spent in seconds
    const submittedAt = new Date();

    const timeSpent = Math.floor(
      (
        submittedAt.getTime() -
        attempt.startedAt.getTime()
      ) / 1000
    );

    // Allow a small grace period for network delay
    const gracePeriod = 5;

    const timeExpired =
      quiz.timeLimit &&
      timeSpent > quiz.quizTime * 60 + gracePeriod;

    const quizClosed =
      quiz.until &&
      submittedAt.getTime() >
        quiz.until.getTime() + gracePeriod * 1000;

    // Expired attempts receive zero points
    const result = gradeAnswers(
      quiz,
      timeExpired || quizClosed ? [] : answers
    );

    const updatedAttempt = await dao.submitAttempt(
      aid,
      {
        ...result,
        submittedAt: submittedAt,
        timeSpent: timeSpent,
        status: "submitted",
      }
    );

    if (!updatedAttempt) {
      res.status(400).json({
        message: "Quiz has already been submitted",
      });
      return;
    }

    res.json(formatResult(quiz, updatedAttempt));
  };

  // Retrieve latest submitted attempt
  const findLatestAttempt = async (
    req: Request,
    res: Response
  ) => {
    const qid = String(req.params.qid);
    const currentUser = req.session["currentUser"];

    if (!currentUser) {
      res.sendStatus(401);
      return;
    }

    if (currentUser.role !== "STUDENT") {
      res.sendStatus(403);
      return;
    }

    const quiz = await quizDao.findQuizById(qid);

    if (!quiz) {
      res.sendStatus(404);
      return;
    }

    if (!(await canAccessCourse(req, quiz.course!))) {
      res.sendStatus(403);
      return;
    }

    const attempt = await dao.findLatestAttempt(
      qid,
      currentUser._id
    );

    res.json(
      attempt ? formatResult(quiz, attempt) : null
    );
  };

  // Faculty preview without saving an attempt
  const previewQuiz = async (
    req: Request,
    res: Response
  ) => {
    const qid = String(req.params.qid);
    const currentUser = req.session["currentUser"];
    const { answers } = req.body || {};

    if (!currentUser) {
      res.sendStatus(401);
      return;
    }

    if (currentUser.role !== "FACULTY") {
      res.sendStatus(403);
      return;
    }

    if (!validAnswers(answers)) {
      res.status(400).json({
        message: "Invalid answers",
      });
      return;
    }

    const quiz = await quizDao.findQuizById(qid);

    if (!quiz) {
      res.sendStatus(404);
      return;
    }

    if (!(await canAccessCourse(req, quiz.course!))) {
      res.sendStatus(403);
      return;
    }

    const result = gradeAnswers(quiz, answers);

    res.json(result);
  };

  // Register API routes
  app.post(
    "/api/quizzes/:qid/attempts",
    startAttempt
  );

  app.post(
    "/api/quizzes/:qid/attempts/:aid/submit",
    submitAttempt
  );

  app.get(
    "/api/quizzes/:qid/attempts/latest",
    findLatestAttempt
  );

  app.post(
    "/api/quizzes/:qid/preview",
    previewQuiz
  );
}