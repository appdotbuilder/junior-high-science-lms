import { initTRPC } from '@trpc/server';
import { createHTTPServer } from '@trpc/server/adapters/standalone';
import 'dotenv/config';
import cors from 'cors';
import superjson from 'superjson';
import { z } from 'zod';

// Import schemas
import {
  createUserInputSchema,
  updateUserInputSchema,
  createCourseInputSchema,
  updateCourseInputSchema,
  createModuleInputSchema,
  updateModuleInputSchema,
  createLearningMaterialInputSchema,
  updateLearningMaterialInputSchema,
  createQuizInputSchema,
  createQuizQuestionInputSchema,
  submitQuizInputSchema,
  createAssignmentInputSchema,
  submitAssignmentInputSchema,
  gradeAssignmentInputSchema,
  enrollStudentInputSchema,
  updateProgressInputSchema,
  createDiscussionInputSchema,
  createDiscussionReplyInputSchema
} from './schema';

// Import handlers
import { createUser } from './handlers/create_user';
import { getUsers } from './handlers/get_users';
import { updateUser } from './handlers/update_user';
import { createCourse } from './handlers/create_course';
import { getCourses } from './handlers/get_courses';
import { getCourseById } from './handlers/get_course_by_id';
import { updateCourse } from './handlers/update_course';
import { createModule } from './handlers/create_module';
import { getModulesByCourse } from './handlers/get_modules_by_course';
import { updateModule } from './handlers/update_module';
import { createLearningMaterial } from './handlers/create_learning_material';
import { getLearningMaterialsByModule } from './handlers/get_learning_materials_by_module';
import { updateLearningMaterial } from './handlers/update_learning_material';
import { createQuiz } from './handlers/create_quiz';
import { createQuizQuestion } from './handlers/create_quiz_question';
import { getQuizById } from './handlers/get_quiz_by_id';
import { getQuizQuestions } from './handlers/get_quiz_questions';
import { submitQuiz } from './handlers/submit_quiz';
import { getStudentQuizAttempts } from './handlers/get_student_quiz_attempts';
import { createAssignment } from './handlers/create_assignment';
import { submitAssignment } from './handlers/submit_assignment';
import { gradeAssignment } from './handlers/grade_assignment';
import { getAssignmentsByModule } from './handlers/get_assignments_by_module';
import { getStudentSubmissions } from './handlers/get_student_submissions';
import { enrollStudent } from './handlers/enroll_student';
import { getStudentEnrollments } from './handlers/get_student_enrollments';
import { getCourseEnrollments } from './handlers/get_course_enrollments';
import { updateStudentProgress } from './handlers/update_student_progress';
import { getStudentProgress } from './handlers/get_student_progress';
import { createDiscussion } from './handlers/create_discussion';
import { createDiscussionReply } from './handlers/create_discussion_reply';
import { getCourseDiscussions } from './handlers/get_course_discussions';
import { getDiscussionReplies } from './handlers/get_discussion_replies';

const t = initTRPC.create({
  transformer: superjson,
});

const publicProcedure = t.procedure;
const router = t.router;

const appRouter = router({
  // Health check
  healthcheck: publicProcedure.query(() => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }),

  // User management routes
  createUser: publicProcedure
    .input(createUserInputSchema)
    .mutation(({ input }) => createUser(input)),
  
  getUsers: publicProcedure
    .query(() => getUsers()),
  
  updateUser: publicProcedure
    .input(updateUserInputSchema)
    .mutation(({ input }) => updateUser(input)),

  // Course management routes
  createCourse: publicProcedure
    .input(createCourseInputSchema)
    .mutation(({ input }) => createCourse(input)),
  
  getCourses: publicProcedure
    .query(() => getCourses()),
  
  getCourseById: publicProcedure
    .input(z.object({ courseId: z.number() }))
    .query(({ input }) => getCourseById(input.courseId)),
  
  updateCourse: publicProcedure
    .input(updateCourseInputSchema)
    .mutation(({ input }) => updateCourse(input)),

  // Module management routes
  createModule: publicProcedure
    .input(createModuleInputSchema)
    .mutation(({ input }) => createModule(input)),
  
  getModulesByCourse: publicProcedure
    .input(z.object({ courseId: z.number() }))
    .query(({ input }) => getModulesByCourse(input.courseId)),
  
  updateModule: publicProcedure
    .input(updateModuleInputSchema)
    .mutation(({ input }) => updateModule(input)),

  // Learning material routes
  createLearningMaterial: publicProcedure
    .input(createLearningMaterialInputSchema)
    .mutation(({ input }) => createLearningMaterial(input)),
  
  getLearningMaterialsByModule: publicProcedure
    .input(z.object({ moduleId: z.number() }))
    .query(({ input }) => getLearningMaterialsByModule(input.moduleId)),
  
  updateLearningMaterial: publicProcedure
    .input(updateLearningMaterialInputSchema)
    .mutation(({ input }) => updateLearningMaterial(input)),

  // Quiz management routes
  createQuiz: publicProcedure
    .input(createQuizInputSchema)
    .mutation(({ input }) => createQuiz(input)),
  
  createQuizQuestion: publicProcedure
    .input(createQuizQuestionInputSchema)
    .mutation(({ input }) => createQuizQuestion(input)),
  
  getQuizById: publicProcedure
    .input(z.object({ quizId: z.number() }))
    .query(({ input }) => getQuizById(input.quizId)),
  
  getQuizQuestions: publicProcedure
    .input(z.object({ quizId: z.number() }))
    .query(({ input }) => getQuizQuestions(input.quizId)),
  
  submitQuiz: publicProcedure
    .input(submitQuizInputSchema.extend({ studentId: z.number() }))
    .mutation(({ input }) => submitQuiz(input, input.studentId)),
  
  getStudentQuizAttempts: publicProcedure
    .input(z.object({ studentId: z.number(), quizId: z.number().optional() }))
    .query(({ input }) => getStudentQuizAttempts(input.studentId, input.quizId)),

  // Assignment management routes
  createAssignment: publicProcedure
    .input(createAssignmentInputSchema)
    .mutation(({ input }) => createAssignment(input)),
  
  submitAssignment: publicProcedure
    .input(submitAssignmentInputSchema.extend({ studentId: z.number() }))
    .mutation(({ input }) => submitAssignment(input, input.studentId)),
  
  gradeAssignment: publicProcedure
    .input(gradeAssignmentInputSchema)
    .mutation(({ input }) => gradeAssignment(input)),
  
  getAssignmentsByModule: publicProcedure
    .input(z.object({ moduleId: z.number() }))
    .query(({ input }) => getAssignmentsByModule(input.moduleId)),
  
  getStudentSubmissions: publicProcedure
    .input(z.object({ studentId: z.number(), assignmentId: z.number().optional() }))
    .query(({ input }) => getStudentSubmissions(input.studentId, input.assignmentId)),

  // Course enrollment routes
  enrollStudent: publicProcedure
    .input(enrollStudentInputSchema)
    .mutation(({ input }) => enrollStudent(input)),
  
  getStudentEnrollments: publicProcedure
    .input(z.object({ studentId: z.number() }))
    .query(({ input }) => getStudentEnrollments(input.studentId)),
  
  getCourseEnrollments: publicProcedure
    .input(z.object({ courseId: z.number() }))
    .query(({ input }) => getCourseEnrollments(input.courseId)),

  // Progress tracking routes
  updateStudentProgress: publicProcedure
    .input(updateProgressInputSchema.extend({ studentId: z.number() }))
    .mutation(({ input }) => updateStudentProgress(input, input.studentId)),
  
  getStudentProgress: publicProcedure
    .input(z.object({ studentId: z.number(), courseId: z.number().optional() }))
    .query(({ input }) => getStudentProgress(input.studentId, input.courseId)),

  // Discussion routes
  createDiscussion: publicProcedure
    .input(createDiscussionInputSchema.extend({ authorId: z.number() }))
    .mutation(({ input }) => createDiscussion(input, input.authorId)),
  
  createDiscussionReply: publicProcedure
    .input(createDiscussionReplyInputSchema.extend({ authorId: z.number() }))
    .mutation(({ input }) => createDiscussionReply(input, input.authorId)),
  
  getCourseDiscussions: publicProcedure
    .input(z.object({ courseId: z.number() }))
    .query(({ input }) => getCourseDiscussions(input.courseId)),
  
  getDiscussionReplies: publicProcedure
    .input(z.object({ discussionId: z.number() }))
    .query(({ input }) => getDiscussionReplies(input.discussionId)),
});

export type AppRouter = typeof appRouter;

async function start() {
  const port = process.env['SERVER_PORT'] || 2022;
  const server = createHTTPServer({
    middleware: (req, res, next) => {
      cors()(req, res, next);
    },
    router: appRouter,
    createContext() {
      return {};
    },
  });
  server.listen(port);
  console.log(`LMS TRPC server listening at port: ${port}`);
}

start();