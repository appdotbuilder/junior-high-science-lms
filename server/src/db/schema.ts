import {
  serial,
  text,
  pgTable,
  timestamp,
  integer,
  boolean,
  pgEnum,
  jsonb
} from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Define enums
export const userRoleEnum = pgEnum('user_role', ['student', 'teacher', 'administrator']);
export const materialTypeEnum = pgEnum('material_type', ['text', 'image', 'video', 'quiz', 'assignment']);
export const submissionStatusEnum = pgEnum('submission_status', ['pending', 'submitted', 'graded']);
export const quizQuestionTypeEnum = pgEnum('quiz_question_type', ['multiple_choice', 'true_false', 'short_answer', 'essay']);

// Users table
export const usersTable = pgTable('users', {
  id: serial('id').primaryKey(),
  username: text('username').notNull().unique(),
  email: text('email').notNull().unique(),
  password_hash: text('password_hash').notNull(),
  full_name: text('full_name').notNull(),
  role: userRoleEnum('role').notNull(),
  class_name: text('class_name'), // Nullable for students' class
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// Courses table
export const coursesTable = pgTable('courses', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description'), // Nullable
  teacher_id: integer('teacher_id').notNull().references(() => usersTable.id),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// Modules table
export const modulesTable = pgTable('modules', {
  id: serial('id').primaryKey(),
  course_id: integer('course_id').notNull().references(() => coursesTable.id, { onDelete: 'cascade' }),
  title: text('title').notNull(),
  description: text('description'), // Nullable
  order_index: integer('order_index').notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// Learning materials table
export const learningMaterialsTable = pgTable('learning_materials', {
  id: serial('id').primaryKey(),
  module_id: integer('module_id').notNull().references(() => modulesTable.id, { onDelete: 'cascade' }),
  title: text('title').notNull(),
  content: text('content'), // Nullable for non-text materials
  material_type: materialTypeEnum('material_type').notNull(),
  file_url: text('file_url'), // Nullable for text-only materials
  order_index: integer('order_index').notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// Quizzes table
export const quizzesTable = pgTable('quizzes', {
  id: serial('id').primaryKey(),
  module_id: integer('module_id').notNull().references(() => modulesTable.id, { onDelete: 'cascade' }),
  title: text('title').notNull(),
  description: text('description'), // Nullable
  total_points: integer('total_points').notNull(),
  time_limit_minutes: integer('time_limit_minutes'), // Nullable
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// Quiz questions table
export const quizQuestionsTable = pgTable('quiz_questions', {
  id: serial('id').primaryKey(),
  quiz_id: integer('quiz_id').notNull().references(() => quizzesTable.id, { onDelete: 'cascade' }),
  question_text: text('question_text').notNull(),
  question_type: quizQuestionTypeEnum('question_type').notNull(),
  correct_answer: text('correct_answer').notNull(),
  options: text('options'), // JSON string for multiple choice options, nullable
  points: integer('points').notNull(),
  order_index: integer('order_index').notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
});

// Student progress table
export const studentProgressTable = pgTable('student_progress', {
  id: serial('id').primaryKey(),
  student_id: integer('student_id').notNull().references(() => usersTable.id),
  material_id: integer('material_id').notNull().references(() => learningMaterialsTable.id, { onDelete: 'cascade' }),
  completed: boolean('completed').notNull().default(false),
  completion_date: timestamp('completion_date'), // Nullable
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// Quiz attempts table
export const quizAttemptsTable = pgTable('quiz_attempts', {
  id: serial('id').primaryKey(),
  student_id: integer('student_id').notNull().references(() => usersTable.id),
  quiz_id: integer('quiz_id').notNull().references(() => quizzesTable.id, { onDelete: 'cascade' }),
  answers: text('answers').notNull(), // JSON string of answers
  score: integer('score'), // Nullable until graded
  max_score: integer('max_score').notNull(),
  submitted_at: timestamp('submitted_at'), // Nullable
  created_at: timestamp('created_at').defaultNow().notNull(),
});

// Assignments table
export const assignmentsTable = pgTable('assignments', {
  id: serial('id').primaryKey(),
  module_id: integer('module_id').notNull().references(() => modulesTable.id, { onDelete: 'cascade' }),
  title: text('title').notNull(),
  description: text('description'), // Nullable
  due_date: timestamp('due_date'), // Nullable
  max_points: integer('max_points').notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// Assignment submissions table
export const assignmentSubmissionsTable = pgTable('assignment_submissions', {
  id: serial('id').primaryKey(),
  assignment_id: integer('assignment_id').notNull().references(() => assignmentsTable.id, { onDelete: 'cascade' }),
  student_id: integer('student_id').notNull().references(() => usersTable.id),
  content: text('content'), // Nullable
  file_url: text('file_url'), // Nullable
  status: submissionStatusEnum('status').notNull().default('pending'),
  score: integer('score'), // Nullable until graded
  feedback: text('feedback'), // Nullable
  submitted_at: timestamp('submitted_at'), // Nullable
  graded_at: timestamp('graded_at'), // Nullable
  created_at: timestamp('created_at').defaultNow().notNull(),
});

// Discussions table
export const discussionsTable = pgTable('discussions', {
  id: serial('id').primaryKey(),
  course_id: integer('course_id').notNull().references(() => coursesTable.id, { onDelete: 'cascade' }),
  title: text('title').notNull(),
  content: text('content').notNull(),
  author_id: integer('author_id').notNull().references(() => usersTable.id),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// Discussion replies table
export const discussionRepliesTable = pgTable('discussion_replies', {
  id: serial('id').primaryKey(),
  discussion_id: integer('discussion_id').notNull().references(() => discussionsTable.id, { onDelete: 'cascade' }),
  content: text('content').notNull(),
  author_id: integer('author_id').notNull().references(() => usersTable.id),
  parent_reply_id: integer('parent_reply_id'), // Nullable, self-referencing for nested replies
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// Course enrollments table
export const courseEnrollmentsTable = pgTable('course_enrollments', {
  id: serial('id').primaryKey(),
  student_id: integer('student_id').notNull().references(() => usersTable.id),
  course_id: integer('course_id').notNull().references(() => coursesTable.id, { onDelete: 'cascade' }),
  enrolled_at: timestamp('enrolled_at').defaultNow().notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
});

// Define relations
export const usersRelations = relations(usersTable, ({ many }) => ({
  taughtCourses: many(coursesTable),
  enrollments: many(courseEnrollmentsTable),
  progress: many(studentProgressTable),
  quizAttempts: many(quizAttemptsTable),
  assignmentSubmissions: many(assignmentSubmissionsTable),
  discussions: many(discussionsTable),
  discussionReplies: many(discussionRepliesTable),
}));

export const coursesRelations = relations(coursesTable, ({ one, many }) => ({
  teacher: one(usersTable, {
    fields: [coursesTable.teacher_id],
    references: [usersTable.id],
  }),
  modules: many(modulesTable),
  enrollments: many(courseEnrollmentsTable),
  discussions: many(discussionsTable),
}));

export const modulesRelations = relations(modulesTable, ({ one, many }) => ({
  course: one(coursesTable, {
    fields: [modulesTable.course_id],
    references: [coursesTable.id],
  }),
  learningMaterials: many(learningMaterialsTable),
  quizzes: many(quizzesTable),
  assignments: many(assignmentsTable),
}));

export const learningMaterialsRelations = relations(learningMaterialsTable, ({ one, many }) => ({
  module: one(modulesTable, {
    fields: [learningMaterialsTable.module_id],
    references: [modulesTable.id],
  }),
  progress: many(studentProgressTable),
}));

export const quizzesRelations = relations(quizzesTable, ({ one, many }) => ({
  module: one(modulesTable, {
    fields: [quizzesTable.module_id],
    references: [modulesTable.id],
  }),
  questions: many(quizQuestionsTable),
  attempts: many(quizAttemptsTable),
}));

export const quizQuestionsRelations = relations(quizQuestionsTable, ({ one }) => ({
  quiz: one(quizzesTable, {
    fields: [quizQuestionsTable.quiz_id],
    references: [quizzesTable.id],
  }),
}));

export const studentProgressRelations = relations(studentProgressTable, ({ one }) => ({
  student: one(usersTable, {
    fields: [studentProgressTable.student_id],
    references: [usersTable.id],
  }),
  material: one(learningMaterialsTable, {
    fields: [studentProgressTable.material_id],
    references: [learningMaterialsTable.id],
  }),
}));

export const quizAttemptsRelations = relations(quizAttemptsTable, ({ one }) => ({
  student: one(usersTable, {
    fields: [quizAttemptsTable.student_id],
    references: [usersTable.id],
  }),
  quiz: one(quizzesTable, {
    fields: [quizAttemptsTable.quiz_id],
    references: [quizzesTable.id],
  }),
}));

export const assignmentsRelations = relations(assignmentsTable, ({ one, many }) => ({
  module: one(modulesTable, {
    fields: [assignmentsTable.module_id],
    references: [modulesTable.id],
  }),
  submissions: many(assignmentSubmissionsTable),
}));

export const assignmentSubmissionsRelations = relations(assignmentSubmissionsTable, ({ one }) => ({
  assignment: one(assignmentsTable, {
    fields: [assignmentSubmissionsTable.assignment_id],
    references: [assignmentsTable.id],
  }),
  student: one(usersTable, {
    fields: [assignmentSubmissionsTable.student_id],
    references: [usersTable.id],
  }),
}));

export const discussionsRelations = relations(discussionsTable, ({ one, many }) => ({
  course: one(coursesTable, {
    fields: [discussionsTable.course_id],
    references: [coursesTable.id],
  }),
  author: one(usersTable, {
    fields: [discussionsTable.author_id],
    references: [usersTable.id],
  }),
  replies: many(discussionRepliesTable),
}));

export const discussionRepliesRelations = relations(discussionRepliesTable, ({ one, many }) => ({
  discussion: one(discussionsTable, {
    fields: [discussionRepliesTable.discussion_id],
    references: [discussionsTable.id],
  }),
  author: one(usersTable, {
    fields: [discussionRepliesTable.author_id],
    references: [usersTable.id],
  }),
  parentReply: one(discussionRepliesTable, {
    fields: [discussionRepliesTable.parent_reply_id],
    references: [discussionRepliesTable.id],
  }),
  childReplies: many(discussionRepliesTable),
}));

export const courseEnrollmentsRelations = relations(courseEnrollmentsTable, ({ one }) => ({
  student: one(usersTable, {
    fields: [courseEnrollmentsTable.student_id],
    references: [usersTable.id],
  }),
  course: one(coursesTable, {
    fields: [courseEnrollmentsTable.course_id],
    references: [coursesTable.id],
  }),
}));

// TypeScript types for the table schemas
export type User = typeof usersTable.$inferSelect;
export type NewUser = typeof usersTable.$inferInsert;

export type Course = typeof coursesTable.$inferSelect;
export type NewCourse = typeof coursesTable.$inferInsert;

export type Module = typeof modulesTable.$inferSelect;
export type NewModule = typeof modulesTable.$inferInsert;

export type LearningMaterial = typeof learningMaterialsTable.$inferSelect;
export type NewLearningMaterial = typeof learningMaterialsTable.$inferInsert;

export type Quiz = typeof quizzesTable.$inferSelect;
export type NewQuiz = typeof quizzesTable.$inferInsert;

export type QuizQuestion = typeof quizQuestionsTable.$inferSelect;
export type NewQuizQuestion = typeof quizQuestionsTable.$inferInsert;

export type StudentProgress = typeof studentProgressTable.$inferSelect;
export type NewStudentProgress = typeof studentProgressTable.$inferInsert;

export type QuizAttempt = typeof quizAttemptsTable.$inferSelect;
export type NewQuizAttempt = typeof quizAttemptsTable.$inferInsert;

export type Assignment = typeof assignmentsTable.$inferSelect;
export type NewAssignment = typeof assignmentsTable.$inferInsert;

export type AssignmentSubmission = typeof assignmentSubmissionsTable.$inferSelect;
export type NewAssignmentSubmission = typeof assignmentSubmissionsTable.$inferInsert;

export type Discussion = typeof discussionsTable.$inferSelect;
export type NewDiscussion = typeof discussionsTable.$inferInsert;

export type DiscussionReply = typeof discussionRepliesTable.$inferSelect;
export type NewDiscussionReply = typeof discussionRepliesTable.$inferInsert;

export type CourseEnrollment = typeof courseEnrollmentsTable.$inferSelect;
export type NewCourseEnrollment = typeof courseEnrollmentsTable.$inferInsert;

// Export all tables for enabling relation queries
export const tables = {
  users: usersTable,
  courses: coursesTable,
  modules: modulesTable,
  learningMaterials: learningMaterialsTable,
  quizzes: quizzesTable,
  quizQuestions: quizQuestionsTable,
  studentProgress: studentProgressTable,
  quizAttempts: quizAttemptsTable,
  assignments: assignmentsTable,
  assignmentSubmissions: assignmentSubmissionsTable,
  discussions: discussionsTable,
  discussionReplies: discussionRepliesTable,
  courseEnrollments: courseEnrollmentsTable,
};