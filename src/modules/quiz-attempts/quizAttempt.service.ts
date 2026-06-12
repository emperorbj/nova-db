import { Quiz } from "../quiz/quiz.model.ts";
import { Progress } from "../progress/progress.model.ts";

import { QuizAttempt } from "./quizAttempt.model.ts";

export const submitQuiz =
  async (
    userId: string,
    quizId: string,
    answers: string[]
  ) => {
    const quiz =
      await Quiz.findById(quizId);

    if (!quiz) {
      throw {
        statusCode: 404,
        message:
          "Quiz not found."
      };
    }

    const totalQuestions =
      quiz.questions.length;

    let correctAnswers = 0;

    quiz.questions.forEach(
      (
        question,
        index
      ) => {
        if (
          answers[index] ===
          question.correctAnswer
        ) {
          correctAnswers++;
        }
      }
    );

    const score = Math.round(
      (correctAnswers /
        totalQuestions) *
        100
    );

    const passed =
      score >= 70;


    const existingAttempt =
    await QuizAttempt.findOne({
        userId,
        quizId
    });

    if (existingAttempt) {
    throw {
        statusCode: 409,
        message:
        "You have already submitted this quiz."
    };
    }

    const attempt =
      await QuizAttempt.create({
        userId,
        quizId,
        courseId:
          quiz.courseId,
        answers,
        score,
        passed
      });

    const progress =
      await Progress.findOne({
        userId,
        courseId:
          quiz.courseId
      });

    if (progress) {
      progress.quizScore =
        score;

      if (
        progress.completionPercentage ===
          100 &&
        passed
      ) {
        progress.isCompleted =
          true;
      }

      await progress.save();
    }

    return {
      attempt,
      score,
      passed,
      correctAnswers,
      totalQuestions
    };
  };


  export const getQuizResult =
  async (
    userId: string,
    quizId: string
  ) => {
    const result =
      await QuizAttempt.findOne({
        userId,
        quizId
      })
        .populate(
          "quizId",
          "title"
        )
        .sort({
          createdAt: -1
        });

    if (!result) {
      throw {
        statusCode: 404,
        message:
          "Quiz result not found."
      };
    }

    return result;
  };



  export const getMyQuizResults =
  async (
    userId: string
  ) => {
    return QuizAttempt.find({
      userId
    })
      .populate(
        "quizId",
        "title"
      )
      .populate(
        "courseId",
        "title"
      )
      .sort({
        createdAt: -1
      });
  };