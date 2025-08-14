import { z } from 'zod';

// Enums
export const userRoleEnum = z.enum(['student', 'teacher', 'administrator']);
export type UserRole = z.infer<typeof userRoleEnum>;

export const materialTypeEnum = z.enum(['text', 'image', 'video', 'quiz', 'assignment']);
export type MaterialType = z.infer<typeof materialTypeEnum>;

export const submissionStatusEnum = z.enum(['pending', 'submitted', 'graded']);
export type SubmissionStatus = z.infer<typeof submissionStatusEnum>;

export const quizQuestionTypeEnum = z.enum(['multiple_choice', 'true_false', 'short_answer', 'essay']);
export type QuizQuestionType = z.infer<typeof quizQuestionTypeEnum>;

// User schema
export const userSchema = z.object({
  id: z.number(),
  username: z.string(),
  email: z.string().email(),
  password_hash: z.string(),
  full_name: z.string(),
  role: userRoleEnum,
  class_name: z.string().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type User = z.infer<typeof userSchema>;

// Course schema
export const courseSchema = z.object({
  id: z.number(),
  title: z.string(),
  description: z.string().nullable(),
  teacher_id: z.number(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Course = z.infer<typeof courseSchema>;

// Module schema
export const moduleSchema = z.object({
  id: z.number(),
  course_id: z.number(),
  title: z.string(),
  description: z.string().nullable(),
  order_index: z.number().int(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Module = z.infer<typeof moduleSchema>;

// Learning material schema
export const learningMaterialSchema = z.object({
  id: z.number(),
  module_id: z.number(),
  title: z.string(),
  content: z.string().nullable(),
  material_type: materialTypeEnum,
  file_url: z.string().nullable(),
  order_index: z.number().int(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type LearningMaterial = z.infer<typeof learningMaterialSchema>;

// Quiz schema
export const quizSchema = z.object({
  id: z.number(),
  module_id: z.number(),
  title: z.string(),
  description: z.string().nullable(),
  total_points: z.number().int(),
  time_limit_minutes: z.number().int().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Quiz = z.infer<typeof quizSchema>;

// Quiz question schema
export const quizQuestionSchema = z.object({
  id: z.number(),
  quiz_id: z.number(),
  question_text: z.string(),
  question_type: quizQuestionTypeEnum,
  correct_answer: z.string(),
  options: z.string().nullable(), // JSON string for multiple choice options
  points: z.number().int(),
  order_index: z.number().int(),
  created_at: z.coerce.date()
});

export type QuizQuestion = z.infer<typeof quizQuestionSchema>;

// Student progress schema
export const studentProgressSchema = z.object({
  id: z.number(),
  student_id: z.number(),
  material_id: z.number(),
  completed: z.boolean(),
  completion_date: z.coerce.date().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type StudentProgress = z.infer<typeof studentProgressSchema>;

// Quiz attempt schema
export const quizAttemptSchema = z.object({
  id: z.number(),
  student_id: z.number(),
  quiz_id: z.number(),
  answers: z.string(), // JSON string of answers
  score: z.number().nullable(),
  max_score: z.number().int(),
  submitted_at: z.coerce.date().nullable(),
  created_at: z.coerce.date()
});

export type QuizAttempt = z.infer<typeof quizAttemptSchema>;

// Assignment schema
export const assignmentSchema = z.object({
  id: z.number(),
  module_id: z.number(),
  title: z.string(),
  description: z.string().nullable(),
  due_date: z.coerce.date().nullable(),
  max_points: z.number().int(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Assignment = z.infer<typeof assignmentSchema>;

// Assignment submission schema
export const assignmentSubmissionSchema = z.object({
  id: z.number(),
  assignment_id: z.number(),
  student_id: z.number(),
  content: z.string().nullable(),
  file_url: z.string().nullable(),
  status: submissionStatusEnum,
  score: z.number().nullable(),
  feedback: z.string().nullable(),
  submitted_at: z.coerce.date().nullable(),
  graded_at: z.coerce.date().nullable(),
  created_at: z.coerce.date()
});

export type AssignmentSubmission = z.infer<typeof assignmentSubmissionSchema>;

// Discussion schema
export const discussionSchema = z.object({
  id: z.number(),
  course_id: z.number(),
  title: z.string(),
  content: z.string(),
  author_id: z.number(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Discussion = z.infer<typeof discussionSchema>;

// Discussion reply schema
export const discussionReplySchema = z.object({
  id: z.number(),
  discussion_id: z.number(),
  content: z.string(),
  author_id: z.number(),
  parent_reply_id: z.number().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type DiscussionReply = z.infer<typeof discussionReplySchema>;

// Course enrollment schema
export const courseEnrollmentSchema = z.object({
  id: z.number(),
  student_id: z.number(),
  course_id: z.number(),
  enrolled_at: z.coerce.date(),
  created_at: z.coerce.date()
});

export type CourseEnrollment = z.infer<typeof courseEnrollmentSchema>;

// Input schemas for creating entities

export const createUserInputSchema = z.object({
  username: z.string().min(3).max(50),
  email: z.string().email(),
  password: z.string().min(6),
  full_name: z.string().min(1).max(100),
  role: userRoleEnum,
  class_name: z.string().nullable()
});

export type CreateUserInput = z.infer<typeof createUserInputSchema>;

export const createCourseInputSchema = z.object({
  title: z.string().min(1).max(200),
  description: z.string().nullable(),
  teacher_id: z.number()
});

export type CreateCourseInput = z.infer<typeof createCourseInputSchema>;

export const createModuleInputSchema = z.object({
  course_id: z.number(),
  title: z.string().min(1).max(200),
  description: z.string().nullable(),
  order_index: z.number().int().nonnegative()
});

export type CreateModuleInput = z.infer<typeof createModuleInputSchema>;

export const createLearningMaterialInputSchema = z.object({
  module_id: z.number(),
  title: z.string().min(1).max(200),
  content: z.string().nullable(),
  material_type: materialTypeEnum,
  file_url: z.string().nullable(),
  order_index: z.number().int().nonnegative()
});

export type CreateLearningMaterialInput = z.infer<typeof createLearningMaterialInputSchema>;

export const createQuizInputSchema = z.object({
  module_id: z.number(),
  title: z.string().min(1).max(200),
  description: z.string().nullable(),
  total_points: z.number().int().positive(),
  time_limit_minutes: z.number().int().positive().nullable()
});

export type CreateQuizInput = z.infer<typeof createQuizInputSchema>;

export const createQuizQuestionInputSchema = z.object({
  quiz_id: z.number(),
  question_text: z.string().min(1),
  question_type: quizQuestionTypeEnum,
  correct_answer: z.string(),
  options: z.string().nullable(),
  points: z.number().int().positive(),
  order_index: z.number().int().nonnegative()
});

export type CreateQuizQuestionInput = z.infer<typeof createQuizQuestionInputSchema>;

export const submitQuizInputSchema = z.object({
  quiz_id: z.number(),
  answers: z.record(z.string()) // Question ID to answer mapping
});

export type SubmitQuizInput = z.infer<typeof submitQuizInputSchema>;

export const createAssignmentInputSchema = z.object({
  module_id: z.number(),
  title: z.string().min(1).max(200),
  description: z.string().nullable(),
  due_date: z.coerce.date().nullable(),
  max_points: z.number().int().positive()
});

export type CreateAssignmentInput = z.infer<typeof createAssignmentInputSchema>;

export const submitAssignmentInputSchema = z.object({
  assignment_id: z.number(),
  content: z.string().nullable(),
  file_url: z.string().nullable()
});

export type SubmitAssignmentInput = z.infer<typeof submitAssignmentInputSchema>;

export const gradeAssignmentInputSchema = z.object({
  submission_id: z.number(),
  score: z.number().nonnegative(),
  feedback: z.string().nullable()
});

export type GradeAssignmentInput = z.infer<typeof gradeAssignmentInputSchema>;

export const createDiscussionInputSchema = z.object({
  course_id: z.number(),
  title: z.string().min(1).max(200),
  content: z.string().min(1)
});

export type CreateDiscussionInput = z.infer<typeof createDiscussionInputSchema>;

export const createDiscussionReplyInputSchema = z.object({
  discussion_id: z.number(),
  content: z.string().min(1),
  parent_reply_id: z.number().nullable()
});

export type CreateDiscussionReplyInput = z.infer<typeof createDiscussionReplyInputSchema>;

export const enrollStudentInputSchema = z.object({
  student_id: z.number(),
  course_id: z.number()
});

export type EnrollStudentInput = z.infer<typeof enrollStudentInputSchema>;

export const updateProgressInputSchema = z.object({
  material_id: z.number(),
  completed: z.boolean()
});

export type UpdateProgressInput = z.infer<typeof updateProgressInputSchema>;

// Update schemas for existing entities

export const updateUserInputSchema = z.object({
  id: z.number(),
  username: z.string().min(3).max(50).optional(),
  email: z.string().email().optional(),
  full_name: z.string().min(1).max(100).optional(),
  class_name: z.string().nullable().optional()
});

export type UpdateUserInput = z.infer<typeof updateUserInputSchema>;

export const updateCourseInputSchema = z.object({
  id: z.number(),
  title: z.string().min(1).max(200).optional(),
  description: z.string().nullable().optional()
});

export type UpdateCourseInput = z.infer<typeof updateCourseInputSchema>;

export const updateModuleInputSchema = z.object({
  id: z.number(),
  title: z.string().min(1).max(200).optional(),
  description: z.string().nullable().optional(),
  order_index: z.number().int().nonnegative().optional()
});

export type UpdateModuleInput = z.infer<typeof updateModuleInputSchema>;

export const updateLearningMaterialInputSchema = z.object({
  id: z.number(),
  title: z.string().min(1).max(200).optional(),
  content: z.string().nullable().optional(),
  file_url: z.string().nullable().optional(),
  order_index: z.number().int().nonnegative().optional()
});

export type UpdateLearningMaterialInput = z.infer<typeof updateLearningMaterialInputSchema>;