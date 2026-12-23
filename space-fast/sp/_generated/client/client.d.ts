export type Id<Kind extends string = string> = number & {
	readonly __sp_kind?: Kind;
};
export type Role = "guest" | "subscriber" | "author" | "editor" | "admin";
export interface User {
	id: number;
	name: string;
	role: Role;
}
export interface Media {
	id: number;
	url: string;
	mime: string;
	size: number;
	width: number | null;
	height: number | null;
	alt: string | null;
	filename: string;
	createdAt: string;
	sizes: Record<string, {
		url: string;
		width: number;
		height: number;
	}>;
	focal: {
		x: number;
		y: number;
	} | null;
	author: number | null;
	caption: string;
}
export interface PrivateFile {
	id: number;
	bucket: string;
	filename: string;
	mime: string;
	size: number;
	sha256?: string | null;
	ownerId: number | null;
	createdAt: string;
	url: string;
}
export interface RevisionSummary {
	id: number;
	version: number;
	op: "create" | "update" | "delete" | "restore" | "purge";
	at: string;
	user: {
		id: number;
		name: string;
	} | null;
	schemaMigration: string | null;
	changed: string[] | null;
}
export interface RevisionDiff<T = Record<string, unknown>> {
	from: number;
	to: number;
	changes: {
		field: keyof T & string;
		from: unknown;
		to: unknown;
	}[];
}
export type Status = "draft" | "published" | "scheduled";
export type Locale = never;
export interface Course {
	id: Id<"courses">;
	title: string;
	slug: string;
	description: string;
	coverImage: string | null;
	language: string;
	lockLessons: boolean;
	isPublished: boolean;
	minAge: number;
	sortOrder: number;
	difficulty: string | null;
	author: number | null;
	createdAt: string;
	updatedAt: string;
	uid: string | null;
}
export interface CourseInsert {
	title: string;
	slug: string;
	description?: string;
	coverImage?: string | null;
	language?: string;
	lockLessons?: boolean;
	isPublished?: boolean;
	minAge?: number;
	sortOrder?: number;
	difficulty?: string | null;
	uid?: string | null;
}
export interface CoursePatch {
	title?: string;
	slug?: string;
	description?: string;
	coverImage?: string | null;
	language?: string;
	lockLessons?: boolean;
	isPublished?: boolean;
	minAge?: number;
	sortOrder?: number;
	difficulty?: string | null;
	uid?: string | null;
}
export interface CourseWith {
	modules?: true | {
		where?: ModuleFilter;
		orderBy?: ModuleOrder;
		limit?: number;
		offset?: number;
		with?: ModuleWith;
	};
	enrollments?: true | {
		where?: EnrollmentFilter;
		orderBy?: EnrollmentOrder;
		limit?: number;
		offset?: number;
		with?: EnrollmentWith;
	};
	grades?: true | {
		where?: GradeFilter;
		orderBy?: GradeOrder;
		limit?: number;
		offset?: number;
		with?: GradeWith;
	};
	invitations?: true | {
		where?: InvitationFilter;
		orderBy?: InvitationOrder;
		limit?: number;
		offset?: number;
		with?: InvitationWith;
	};
}
export interface CourseFilter {
	id?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	title?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	slug?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	description?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	coverImage?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	language?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	lockLessons?: boolean | null | {
		eq?: boolean | null;
		ne?: boolean | null;
		gt?: boolean;
		gte?: boolean;
		lt?: boolean;
		lte?: boolean;
		in?: boolean[];
		notIn?: boolean[];
		isNull?: true;
		isNotNull?: true;
	};
	isPublished?: boolean | null | {
		eq?: boolean | null;
		ne?: boolean | null;
		gt?: boolean;
		gte?: boolean;
		lt?: boolean;
		lte?: boolean;
		in?: boolean[];
		notIn?: boolean[];
		isNull?: true;
		isNotNull?: true;
	};
	minAge?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	sortOrder?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	difficulty?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	author?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	createdAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	updatedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	uid?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	modules?: true | ModuleFilter;
	enrollments?: true | EnrollmentFilter;
	grades?: true | GradeFilter;
	invitations?: true | InvitationFilter;
	AND?: CourseFilter[];
	OR?: CourseFilter[];
	NOT?: CourseFilter;
}
export type CourseOrder = Partial<Record<"id" | "title" | "slug" | "description" | "coverImage" | "language" | "lockLessons" | "isPublished" | "minAge" | "sortOrder" | "difficulty" | "author" | "createdAt" | "updatedAt" | "uid", "asc" | "desc">> | string;
export interface Module {
	id: Id<"modules">;
	courseId: Id<"courses">;
	title: string;
	slug: string;
	description: string;
	quickReference: string;
	sortOrder: number;
	author: number | null;
	createdAt: string;
	updatedAt: string;
	uid: string | null;
}
export interface ModuleInsert {
	courseId: Id<"courses">;
	title: string;
	slug: string;
	description?: string;
	quickReference?: string;
	sortOrder?: number;
	uid?: string | null;
}
export interface ModulePatch {
	courseId?: number;
	title?: string;
	slug?: string;
	description?: string;
	quickReference?: string;
	sortOrder?: number;
	uid?: string | null;
}
export interface ModuleWith {
	courseId?: true | {
		where?: CourseFilter;
		orderBy?: CourseOrder;
		limit?: number;
		offset?: number;
		with?: CourseWith;
	};
	lessons?: true | {
		where?: LessonFilter;
		orderBy?: LessonOrder;
		limit?: number;
		offset?: number;
		with?: LessonWith;
	};
	challenges?: true | {
		where?: ChallengeFilter;
		orderBy?: ChallengeOrder;
		limit?: number;
		offset?: number;
		with?: ChallengeWith;
	};
}
export interface ModuleFilter {
	id?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	courseId?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	} | CourseFilter;
	title?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	slug?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	description?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	quickReference?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	sortOrder?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	author?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	createdAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	updatedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	uid?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	lessons?: true | LessonFilter;
	challenges?: true | ChallengeFilter;
	AND?: ModuleFilter[];
	OR?: ModuleFilter[];
	NOT?: ModuleFilter;
}
export type ModuleOrder = Partial<Record<"id" | "courseId" | "title" | "slug" | "description" | "quickReference" | "sortOrder" | "author" | "createdAt" | "updatedAt" | "uid", "asc" | "desc">> | string;
export interface Lesson {
	id: Id<"lessons">;
	moduleId: Id<"modules">;
	title: string;
	slug: string;
	content: string;
	starterCode: string;
	coachTip: string;
	sortOrder: number;
	steps: {
		key: string;
		title: string;
		instructions: string;
		starterCode: string;
		expectedOutput: string;
		hint: string;
		codeCheck: unknown | null;
		xp: number;
		sortOrder: number;
	}[];
	author: number | null;
	createdAt: string;
	updatedAt: string;
	uid: string | null;
}
export interface LessonInsert {
	moduleId: Id<"modules">;
	title: string;
	slug: string;
	content?: string;
	starterCode?: string;
	coachTip?: string;
	sortOrder?: number;
	steps?: {
		key: string;
		title?: string;
		instructions?: string;
		starterCode?: string;
		expectedOutput?: string;
		hint?: string;
		codeCheck?: unknown | null;
		xp?: number;
		sortOrder?: number;
	}[];
	uid?: string | null;
}
export interface LessonPatch {
	moduleId?: number;
	title?: string;
	slug?: string;
	content?: string;
	starterCode?: string;
	coachTip?: string;
	sortOrder?: number;
	steps?: {
		key: string;
		title?: string;
		instructions?: string;
		starterCode?: string;
		expectedOutput?: string;
		hint?: string;
		codeCheck?: unknown | null;
		xp?: number;
		sortOrder?: number;
	}[];
	uid?: string | null;
}
export interface LessonWith {
	moduleId?: true | {
		where?: ModuleFilter;
		orderBy?: ModuleOrder;
		limit?: number;
		offset?: number;
		with?: ModuleWith;
	};
	stepProgress?: true | {
		where?: StepProgressFilter;
		orderBy?: StepProgressOrder;
		limit?: number;
		offset?: number;
		with?: StepProgressWith;
	};
	lessonProgress?: true | {
		where?: LessonProgressFilter;
		orderBy?: LessonProgressOrder;
		limit?: number;
		offset?: number;
		with?: LessonProgressWith;
	};
}
export interface LessonFilter {
	id?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	moduleId?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	} | ModuleFilter;
	title?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	slug?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	content?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	starterCode?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	coachTip?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	sortOrder?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	steps?: {
		key: string;
		title: string;
		instructions: string;
		starterCode: string;
		expectedOutput: string;
		hint: string;
		codeCheck: unknown | null;
		xp: number;
		sortOrder: number;
	}[] | null | {
		eq?: {
			key: string;
			title: string;
			instructions: string;
			starterCode: string;
			expectedOutput: string;
			hint: string;
			codeCheck: unknown | null;
			xp: number;
			sortOrder: number;
		}[] | null;
		ne?: {
			key: string;
			title: string;
			instructions: string;
			starterCode: string;
			expectedOutput: string;
			hint: string;
			codeCheck: unknown | null;
			xp: number;
			sortOrder: number;
		}[] | null;
		isNull?: true;
		isNotNull?: true;
	};
	author?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	createdAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	updatedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	uid?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	stepProgress?: true | StepProgressFilter;
	lessonProgress?: true | LessonProgressFilter;
	AND?: LessonFilter[];
	OR?: LessonFilter[];
	NOT?: LessonFilter;
}
export type LessonOrder = Partial<Record<"id" | "moduleId" | "title" | "slug" | "content" | "starterCode" | "coachTip" | "sortOrder" | "author" | "createdAt" | "updatedAt" | "uid", "asc" | "desc">> | string;
export interface Challenge {
	id: Id<"challenges">;
	moduleId: Id<"modules"> | null;
	title: string;
	slug: string;
	description: string;
	difficulty: string;
	starterCode: string;
	testCases: unknown[];
	maxScore: number;
	sortOrder: number;
	language: string;
	minAge: number;
	functionName: string;
	visibleTestCount: number;
	topic: string;
	author: number | null;
	createdAt: string;
	updatedAt: string;
	uid: string | null;
}
export interface ChallengeInsert {
	moduleId?: Id<"modules"> | null;
	title: string;
	slug: string;
	description?: string;
	difficulty?: string;
	starterCode?: string;
	testCases?: unknown[];
	maxScore?: number;
	sortOrder?: number;
	language?: string;
	minAge?: number;
	functionName?: string;
	visibleTestCount?: number;
	topic?: string;
	uid?: string | null;
}
export interface ChallengePatch {
	moduleId?: number | null;
	title?: string;
	slug?: string;
	description?: string;
	difficulty?: string;
	starterCode?: string;
	testCases?: unknown[];
	maxScore?: number;
	sortOrder?: number;
	language?: string;
	minAge?: number;
	functionName?: string;
	visibleTestCount?: number;
	topic?: string;
	uid?: string | null;
}
export interface ChallengeWith {
	moduleId?: true | {
		where?: ModuleFilter;
		orderBy?: ModuleOrder;
		limit?: number;
		offset?: number;
		with?: ModuleWith;
	};
	trainings?: true | {
		where?: TrainingFilter;
		orderBy?: TrainingOrder;
		limit?: number;
		offset?: number;
		with?: TrainingWith;
	};
	challengeSubmissions?: true | {
		where?: ChallengeSubmissionFilter;
		orderBy?: ChallengeSubmissionOrder;
		limit?: number;
		offset?: number;
		with?: ChallengeSubmissionWith;
	};
}
export interface ChallengeFilter {
	id?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	moduleId?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	} | ModuleFilter;
	title?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	slug?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	description?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	difficulty?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	starterCode?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	testCases?: unknown[] | null | {
		eq?: unknown[] | null;
		ne?: unknown[] | null;
		isNull?: true;
		isNotNull?: true;
	};
	maxScore?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	sortOrder?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	language?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	minAge?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	functionName?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	visibleTestCount?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	topic?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	author?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	createdAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	updatedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	uid?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	trainings?: true | TrainingFilter;
	challengeSubmissions?: true | ChallengeSubmissionFilter;
	AND?: ChallengeFilter[];
	OR?: ChallengeFilter[];
	NOT?: ChallengeFilter;
}
export type ChallengeOrder = Partial<Record<"id" | "moduleId" | "title" | "slug" | "description" | "difficulty" | "starterCode" | "maxScore" | "sortOrder" | "language" | "minAge" | "functionName" | "visibleTestCount" | "topic" | "author" | "createdAt" | "updatedAt" | "uid", "asc" | "desc">> | string;
export interface Training {
	id: Id<"trainings">;
	challengeId: Id<"challenges">;
	title: string;
	slug: string;
	language: string;
	description: string;
	intro: string;
	summary: string;
	segments: unknown[];
	sortOrder: number;
	author: number | null;
	createdAt: string;
	updatedAt: string;
	uid: string | null;
}
export interface TrainingInsert {
	challengeId: Id<"challenges">;
	title: string;
	slug: string;
	language?: string;
	description?: string;
	intro?: string;
	summary?: string;
	segments?: unknown[];
	sortOrder?: number;
	uid?: string | null;
}
export interface TrainingPatch {
	challengeId?: number;
	title?: string;
	slug?: string;
	language?: string;
	description?: string;
	intro?: string;
	summary?: string;
	segments?: unknown[];
	sortOrder?: number;
	uid?: string | null;
}
export interface TrainingWith {
	challengeId?: true | {
		where?: ChallengeFilter;
		orderBy?: ChallengeOrder;
		limit?: number;
		offset?: number;
		with?: ChallengeWith;
	};
}
export interface TrainingFilter {
	id?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	challengeId?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	} | ChallengeFilter;
	title?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	slug?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	language?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	description?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	intro?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	summary?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	segments?: unknown[] | null | {
		eq?: unknown[] | null;
		ne?: unknown[] | null;
		isNull?: true;
		isNotNull?: true;
	};
	sortOrder?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	author?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	createdAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	updatedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	uid?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	AND?: TrainingFilter[];
	OR?: TrainingFilter[];
	NOT?: TrainingFilter;
}
export type TrainingOrder = Partial<Record<"id" | "challengeId" | "title" | "slug" | "language" | "description" | "intro" | "summary" | "sortOrder" | "author" | "createdAt" | "updatedAt" | "uid", "asc" | "desc">> | string;
export interface Badge {
	id: Id<"badges">;
	name: string;
	description: string;
	icon: string;
	criteria: unknown | null;
	author: number | null;
	createdAt: string;
	updatedAt: string;
	uid: string | null;
}
export interface BadgeInsert {
	name: string;
	description: string;
	icon: string;
	criteria?: unknown | null;
	uid?: string | null;
}
export interface BadgePatch {
	name?: string;
	description?: string;
	icon?: string;
	criteria?: unknown | null;
	uid?: string | null;
}
export interface BadgeWith {
	userBadges?: true | {
		where?: UserBadgeFilter;
		orderBy?: UserBadgeOrder;
		limit?: number;
		offset?: number;
		with?: UserBadgeWith;
	};
}
export interface BadgeFilter {
	id?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	name?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	description?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	icon?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	criteria?: unknown | null | {
		eq?: unknown | null;
		ne?: unknown | null;
		isNull?: true;
		isNotNull?: true;
	};
	author?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	createdAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	updatedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	uid?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	userBadges?: true | UserBadgeFilter;
	AND?: BadgeFilter[];
	OR?: BadgeFilter[];
	NOT?: BadgeFilter;
}
export type BadgeOrder = Partial<Record<"id" | "name" | "description" | "icon" | "author" | "createdAt" | "updatedAt" | "uid", "asc" | "desc">> | string;
export interface Profile {
	id: Id<"profiles">;
	userId: number;
	username: string;
	name: string;
	email: string;
	role: string;
	xp: number;
	streakDays: number;
	lastActiveAt: string | null;
	avatarUrl: string | null;
	author: number | null;
	createdAt: string;
	updatedAt: string;
}
export interface ProfileInsert {
	userId: number;
	username: string;
	name: string;
	email?: string;
	role?: string;
	xp?: number;
	streakDays?: number;
	lastActiveAt?: string | null;
	avatarUrl?: string | null;
}
export interface ProfilePatch {
	userId?: number;
	username?: string;
	name?: string;
	email?: string;
	role?: string;
	xp?: number;
	streakDays?: number;
	lastActiveAt?: string | null;
	avatarUrl?: string | null;
}
export interface ProfileWith {}
export interface ProfileFilter {
	id?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	userId?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	username?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	name?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	email?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	role?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	xp?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	streakDays?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	lastActiveAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	avatarUrl?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	author?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	createdAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	updatedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	AND?: ProfileFilter[];
	OR?: ProfileFilter[];
	NOT?: ProfileFilter;
}
export type ProfileOrder = Partial<Record<"id" | "userId" | "username" | "name" | "email" | "role" | "xp" | "streakDays" | "lastActiveAt" | "avatarUrl" | "author" | "createdAt" | "updatedAt", "asc" | "desc">> | string;
export interface StepProgress {
	id: Id<"stepProgress">;
	userId: number;
	lessonId: Id<"lessons">;
	stepKey: string;
	completed: boolean;
	completedAt: string | null;
	failedAttempts: number;
	xpAwarded: number;
	author: number | null;
	createdAt: string;
	updatedAt: string;
}
export interface StepProgressInsert {
	userId: number;
	lessonId: Id<"lessons">;
	stepKey: string;
	completed?: boolean;
	completedAt?: string | null;
	failedAttempts?: number;
	xpAwarded?: number;
}
export interface StepProgressPatch {
	userId?: number;
	lessonId?: number;
	stepKey?: string;
	completed?: boolean;
	completedAt?: string | null;
	failedAttempts?: number;
	xpAwarded?: number;
}
export interface StepProgressWith {
	lessonId?: true | {
		where?: LessonFilter;
		orderBy?: LessonOrder;
		limit?: number;
		offset?: number;
		with?: LessonWith;
	};
}
export interface StepProgressFilter {
	id?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	userId?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	lessonId?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	} | LessonFilter;
	stepKey?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	completed?: boolean | null | {
		eq?: boolean | null;
		ne?: boolean | null;
		gt?: boolean;
		gte?: boolean;
		lt?: boolean;
		lte?: boolean;
		in?: boolean[];
		notIn?: boolean[];
		isNull?: true;
		isNotNull?: true;
	};
	completedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	failedAttempts?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	xpAwarded?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	author?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	createdAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	updatedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	AND?: StepProgressFilter[];
	OR?: StepProgressFilter[];
	NOT?: StepProgressFilter;
}
export type StepProgressOrder = Partial<Record<"id" | "userId" | "lessonId" | "stepKey" | "completed" | "completedAt" | "failedAttempts" | "xpAwarded" | "author" | "createdAt" | "updatedAt", "asc" | "desc">> | string;
export interface LessonProgress {
	id: Id<"lessonProgress">;
	userId: number;
	lessonId: Id<"lessons">;
	status: string;
	completedAt: string | null;
	author: number | null;
	createdAt: string;
	updatedAt: string;
}
export interface LessonProgressInsert {
	userId: number;
	lessonId: Id<"lessons">;
	status?: string;
	completedAt?: string | null;
}
export interface LessonProgressPatch {
	userId?: number;
	lessonId?: number;
	status?: string;
	completedAt?: string | null;
}
export interface LessonProgressWith {
	lessonId?: true | {
		where?: LessonFilter;
		orderBy?: LessonOrder;
		limit?: number;
		offset?: number;
		with?: LessonWith;
	};
}
export interface LessonProgressFilter {
	id?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	userId?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	lessonId?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	} | LessonFilter;
	status?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	completedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	author?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	createdAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	updatedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	AND?: LessonProgressFilter[];
	OR?: LessonProgressFilter[];
	NOT?: LessonProgressFilter;
}
export type LessonProgressOrder = Partial<Record<"id" | "userId" | "lessonId" | "status" | "completedAt" | "author" | "createdAt" | "updatedAt", "asc" | "desc">> | string;
export interface ChallengeSubmission {
	id: Id<"challengeSubmissions">;
	userId: number;
	challengeId: Id<"challenges">;
	code: string;
	score: number;
	passed: boolean;
	results: unknown | null;
	submittedAt: string;
	author: number | null;
	createdAt: string;
	updatedAt: string;
}
export interface ChallengeSubmissionInsert {
	userId: number;
	challengeId: Id<"challenges">;
	code: string;
	score: number;
	passed?: boolean;
	results?: unknown | null;
	submittedAt?: string;
}
export interface ChallengeSubmissionPatch {
	userId?: number;
	challengeId?: number;
	code?: string;
	score?: number;
	passed?: boolean;
	results?: unknown | null;
	submittedAt?: string;
}
export interface ChallengeSubmissionWith {
	challengeId?: true | {
		where?: ChallengeFilter;
		orderBy?: ChallengeOrder;
		limit?: number;
		offset?: number;
		with?: ChallengeWith;
	};
}
export interface ChallengeSubmissionFilter {
	id?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	userId?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	challengeId?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	} | ChallengeFilter;
	code?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	score?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	passed?: boolean | null | {
		eq?: boolean | null;
		ne?: boolean | null;
		gt?: boolean;
		gte?: boolean;
		lt?: boolean;
		lte?: boolean;
		in?: boolean[];
		notIn?: boolean[];
		isNull?: true;
		isNotNull?: true;
	};
	results?: unknown | null | {
		eq?: unknown | null;
		ne?: unknown | null;
		isNull?: true;
		isNotNull?: true;
	};
	submittedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	author?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	createdAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	updatedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	AND?: ChallengeSubmissionFilter[];
	OR?: ChallengeSubmissionFilter[];
	NOT?: ChallengeSubmissionFilter;
}
export type ChallengeSubmissionOrder = Partial<Record<"id" | "userId" | "challengeId" | "code" | "score" | "passed" | "submittedAt" | "author" | "createdAt" | "updatedAt", "asc" | "desc">> | string;
export interface Enrollment {
	id: Id<"enrollments">;
	userId: number;
	courseId: Id<"courses">;
	enrolledAt: string;
	author: number | null;
	createdAt: string;
	updatedAt: string;
}
export interface EnrollmentInsert {
	userId: number;
	courseId: Id<"courses">;
	enrolledAt?: string;
}
export interface EnrollmentPatch {
	userId?: number;
	courseId?: number;
	enrolledAt?: string;
}
export interface EnrollmentWith {
	courseId?: true | {
		where?: CourseFilter;
		orderBy?: CourseOrder;
		limit?: number;
		offset?: number;
		with?: CourseWith;
	};
}
export interface EnrollmentFilter {
	id?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	userId?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	courseId?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	} | CourseFilter;
	enrolledAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	author?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	createdAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	updatedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	AND?: EnrollmentFilter[];
	OR?: EnrollmentFilter[];
	NOT?: EnrollmentFilter;
}
export type EnrollmentOrder = Partial<Record<"id" | "userId" | "courseId" | "enrolledAt" | "author" | "createdAt" | "updatedAt", "asc" | "desc">> | string;
export interface Grade {
	id: Id<"grades">;
	userId: number;
	courseId: Id<"courses">;
	moduleSlug: string;
	score: number;
	author: number | null;
	createdAt: string;
	updatedAt: string;
}
export interface GradeInsert {
	userId: number;
	courseId: Id<"courses">;
	moduleSlug: string;
	score?: number;
}
export interface GradePatch {
	userId?: number;
	courseId?: number;
	moduleSlug?: string;
	score?: number;
}
export interface GradeWith {
	courseId?: true | {
		where?: CourseFilter;
		orderBy?: CourseOrder;
		limit?: number;
		offset?: number;
		with?: CourseWith;
	};
}
export interface GradeFilter {
	id?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	userId?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	courseId?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	} | CourseFilter;
	moduleSlug?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	score?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	author?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	createdAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	updatedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	AND?: GradeFilter[];
	OR?: GradeFilter[];
	NOT?: GradeFilter;
}
export type GradeOrder = Partial<Record<"id" | "userId" | "courseId" | "moduleSlug" | "score" | "author" | "createdAt" | "updatedAt", "asc" | "desc">> | string;
export interface Invitation {
	id: Id<"invitations">;
	teacherId: number;
	courseId: Id<"courses">;
	token: string;
	expiresAt: string | null;
	maxUses: number | null;
	useCount: number;
	author: number | null;
	createdAt: string;
	updatedAt: string;
}
export interface InvitationInsert {
	teacherId: number;
	courseId: Id<"courses">;
	token: string;
	expiresAt?: string | null;
	maxUses?: number | null;
	useCount?: number;
}
export interface InvitationPatch {
	teacherId?: number;
	courseId?: number;
	token?: string;
	expiresAt?: string | null;
	maxUses?: number | null;
	useCount?: number;
}
export interface InvitationWith {
	courseId?: true | {
		where?: CourseFilter;
		orderBy?: CourseOrder;
		limit?: number;
		offset?: number;
		with?: CourseWith;
	};
}
export interface InvitationFilter {
	id?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	teacherId?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	courseId?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	} | CourseFilter;
	token?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		like?: string;
		ilike?: string;
		notLike?: string;
		notIlike?: string;
		isNull?: true;
		isNotNull?: true;
	};
	expiresAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	maxUses?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	useCount?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	author?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	createdAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	updatedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	AND?: InvitationFilter[];
	OR?: InvitationFilter[];
	NOT?: InvitationFilter;
}
export type InvitationOrder = Partial<Record<"id" | "teacherId" | "courseId" | "token" | "expiresAt" | "maxUses" | "useCount" | "author" | "createdAt" | "updatedAt", "asc" | "desc">> | string;
export interface UserBadge {
	id: Id<"userBadges">;
	userId: number;
	badgeId: Id<"badges">;
	earnedAt: string;
	author: number | null;
	createdAt: string;
	updatedAt: string;
}
export interface UserBadgeInsert {
	userId: number;
	badgeId: Id<"badges">;
	earnedAt?: string;
}
export interface UserBadgePatch {
	userId?: number;
	badgeId?: number;
	earnedAt?: string;
}
export interface UserBadgeWith {
	badgeId?: true | {
		where?: BadgeFilter;
		orderBy?: BadgeOrder;
		limit?: number;
		offset?: number;
		with?: BadgeWith;
	};
}
export interface UserBadgeFilter {
	id?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	userId?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	badgeId?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	} | BadgeFilter;
	earnedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	author?: number | null | {
		eq?: number | null;
		ne?: number | null;
		gt?: number;
		gte?: number;
		lt?: number;
		lte?: number;
		in?: number[];
		notIn?: number[];
		isNull?: true;
		isNotNull?: true;
	};
	createdAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	updatedAt?: string | null | {
		eq?: string | null;
		ne?: string | null;
		gt?: string;
		gte?: string;
		lt?: string;
		lte?: string;
		in?: string[];
		notIn?: string[];
		isNull?: true;
		isNotNull?: true;
	};
	AND?: UserBadgeFilter[];
	OR?: UserBadgeFilter[];
	NOT?: UserBadgeFilter;
}
export type UserBadgeOrder = Partial<Record<"id" | "userId" | "badgeId" | "earnedAt" | "author" | "createdAt" | "updatedAt", "asc" | "desc">> | string;
export interface LanguageSettings {
	python: boolean;
	javascript: boolean;
	php: boolean;
	rust: boolean;
	kids: boolean;
}
export interface LanguageSettingsPatch {
	python?: boolean;
	javascript?: boolean;
	php?: boolean;
	rust?: boolean;
	kids?: boolean;
}
export type MeInput = Record<string, never>;
export type MeOutput = {
	id: string;
	email: string;
	username: string;
	name: string;
	role: "STUDENT" | "TEACHER" | "ADMIN";
	xp: number;
	streakDays: number;
	avatarUrl: string | null;
	createdAt: string;
};
export interface UpdateProfileInput {
	name: string;
}
export type UpdateProfileOutput = {
	id: string;
	email: string;
	username: string;
	name: string;
	role: "STUDENT" | "TEACHER" | "ADMIN";
	xp: number;
	streakDays: number;
	avatarUrl: string | null;
	createdAt: string;
};
export interface SetUserRoleInput {
	userId: string;
	role: "STUDENT" | "TEACHER";
}
export type SetUserRoleOutput = {
	userId: string;
	role: string;
};
export type ConfigInput = Record<string, never>;
export type ConfigOutput = {
	languages: Record<string, boolean>;
};
export type ListCoursesInput = Record<string, never>;
export type ListCoursesOutput = ({
	id: string;
	title: string;
	slug: string;
	description: string;
	coverImage: string | null;
	language: string | "python";
	lockLessons: boolean;
	isPublished: boolean;
	minAge: number;
	sortOrder: number;
	difficulty: string | null;
	modules: ({
		id: string;
		title: string;
		slug: string;
		description: string;
		quickReference: string;
		sortOrder: number;
		lessons: ({
			id: string;
			title: string;
			slug: string;
			content: string;
			starterCode: string | null;
			coachTip: string;
			sortOrder: number;
		})[];
		challenges: ({
			id: string;
			title: string;
			slug: string;
			description: string;
			difficulty: string;
			starterCode: string;
			testCases: unknown[];
			visibleTestCount: number;
			totalTestCount: number;
			maxScore: number;
			sortOrder: number;
			language: string;
			minAge: number;
			functionName: string;
			topic: string;
			trainingId: string | null;
		})[];
	})[];
})[];
export interface GetCourseInput {
	id: string;
}
export type GetCourseOutput = {
	id: string;
	title: string;
	slug: string;
	description: string;
	coverImage: string | null;
	language: string;
	lockLessons: boolean;
	isPublished: boolean;
	minAge: number;
	sortOrder: number;
	difficulty: string | null;
	modules: ({
		id: string;
		title: string;
		slug: string;
		description: string;
		quickReference: string;
		sortOrder: number;
		lessons: ({
			id: string;
			title: string;
			slug: string;
			content: string;
			starterCode: string | null;
			coachTip: string;
			sortOrder: number;
		})[];
		challenges: ({
			id: string;
			title: string;
			slug: string;
			description: string;
			difficulty: string;
			starterCode: string;
			testCases: unknown[];
			visibleTestCount: number;
			totalTestCount: number;
			maxScore: number;
			sortOrder: number;
			language: string;
			minAge: number;
			functionName: string;
			topic: string;
			trainingId: string | null;
		})[];
	})[];
};
export interface GetLessonInput {
	id: string;
}
export type GetLessonOutput = {
	id: string;
	title: string;
	slug: string;
	content: string;
	starterCode: string | null;
	coachTip: string;
	sortOrder: number;
	steps: ({
		id: string;
		title: string;
		instructions: string;
		starterCode: string | null;
		expectedOutput: string;
		hint: string | null;
		codeCheck?: unknown | null;
		xp: number | number;
		sortOrder: number;
	})[];
	module: {
		id: string;
		title: string;
		slug: string;
		description: string;
		quickReference: string;
		sortOrder: number;
		course: {
			id: string;
			language: string | "python";
		} | null;
		lessons: ({
			id: string;
			title: string;
			sortOrder: number;
		})[];
		challenges: ({
			id: string;
			title: string;
			sortOrder: number;
		})[];
	} | null;
};
export interface GetLessonStepsInput {
	lessonId: string;
}
export type GetLessonStepsOutput = ({
	id: string;
	title: string;
	instructions: string;
	starterCode: string | null;
	expectedOutput: string;
	hint: string | null;
	codeCheck?: unknown | null;
	xp: number | number;
	sortOrder: number;
})[];
export interface ListChallengesInput {
	language?: string;
	minAge?: number;
	userAge?: number;
}
export type ListChallengesOutput = ({
	id: string;
	title: string;
	slug: string;
	description: string;
	difficulty: string | "EASY";
	starterCode: string;
	testCases: unknown[];
	visibleTestCount: number | number;
	totalTestCount: number;
	maxScore: number | number;
	sortOrder: number;
	language: string | "python";
	minAge: number;
	functionName: string;
	topic: string;
	trainingId: string | null;
})[];
export interface GetChallengeInput {
	id: string;
}
export type GetChallengeOutput = {
	id: string;
	title: string;
	slug: string;
	description: string;
	difficulty: string;
	starterCode: string;
	testCases: unknown[];
	visibleTestCount: number;
	totalTestCount: number;
	maxScore: number;
	sortOrder: number;
	language: string;
	minAge: number;
	functionName: string;
	topic: string;
	trainingId: string | null;
};
export type ListTrainingsInput = Record<string, never>;
export type ListTrainingsOutput = ({
	id: string;
	title: string;
	slug: string;
	challengeId: string;
	challengeTitle: string;
	language: string | "python";
	description: string;
	intro: string;
	summary: string;
	segments: unknown[];
	sortOrder: number;
})[];
export interface GetTrainingInput {
	id: string;
}
export type GetTrainingOutput = {
	id: string;
	title: string;
	slug: string;
	challengeId: string;
	challengeTitle: string;
	language: string | "python";
	description: string;
	intro: string;
	summary: string;
	segments: unknown[];
	sortOrder: number;
};
export interface UpdateLessonProgressInput {
	lessonId: string;
	status: "IN_PROGRESS" | "COMPLETED";
}
export type UpdateLessonProgressOutput = {
	id: string;
	userId: string;
	lessonId: string;
	status: string;
	completedAt: string | null;
};
export interface GetCourseProgressInput {
	courseId: string;
}
export type GetCourseProgressOutput = {
	id: string;
	title: string;
	slug: string;
	description: string;
	coverImage: string | null;
	language: string;
	lockLessons: boolean;
	isPublished: boolean;
	minAge: number;
	sortOrder: number;
	difficulty: string | null;
	modules: ({
		id: string;
		title: string;
		slug: string;
		description: string;
		quickReference: string;
		sortOrder: number;
		lessons: ({
			id: string;
			title: string;
			slug: string;
			content: string;
			starterCode: string | null;
			coachTip: string;
			sortOrder: number;
			progress: ({
				status: string;
				completedAt: string | null;
			})[];
		})[];
		challenges: ({
			id: string;
			title: string;
			slug: string;
			description: string;
			difficulty: string;
			starterCode: string;
			testCases: unknown[];
			visibleTestCount: number;
			totalTestCount: number;
			maxScore: number;
			sortOrder: number;
			language: string;
			minAge: number;
			functionName: string;
			topic: string;
			trainingId: string | null;
			submissions: [{
				score: number;
				passed: boolean;
				submittedAt: string;
			}] | never[];
		})[];
	})[];
};
export interface CompleteStepInput {
	stepId: string;
}
export type CompleteStepOutput = {
	progress: {
		id: string;
		userId: string;
		stepId: string;
		completed: boolean;
		completedAt: string | null;
		failedAttempts: number;
		xpAwarded: number;
	};
	xpAwarded: number;
	totalXp: number;
	alreadyCompleted: boolean;
};
export interface StepAttemptFailedInput {
	stepId: string;
}
export type StepAttemptFailedOutput = {
	id: string;
	userId: string;
	stepId: string;
	completed: boolean;
	completedAt: string | null;
	failedAttempts: number;
	xpAwarded: number;
};
export interface GetStepProgressInput {
	lessonId: string;
}
export type GetStepProgressOutput = ({
	id: string;
	title: string;
	instructions: string;
	starterCode: string | null;
	expectedOutput: string;
	hint: string | null;
	codeCheck?: unknown | null;
	xp: number | number;
	sortOrder: number;
	progress: [{
		completed: boolean;
	}] | never[];
})[];
export interface SubmitModuleChallengeInput {
	challengeId: string;
	code: string;
	score: number;
	passed: boolean;
	results?: unknown;
}
export type SubmitModuleChallengeOutput = {
	id: string;
	userId: string;
	challengeId: string;
	score: number;
	passed: boolean;
	results?: unknown | null;
	submittedAt: string;
	code: string;
} | {
	id: string;
	userId: string;
	challengeId: string;
	score: number;
	passed: boolean;
	results?: unknown | null;
	submittedAt: string;
};
export interface SubmitChallengeInput {
	id: string;
	code: string;
	passed: boolean;
	results?: unknown;
}
export type SubmitChallengeOutput = {
	submission: {
		id: string;
		userId: string;
		challengeId: string;
		score: number;
		passed: boolean;
		results?: unknown | null;
		submittedAt: string;
		code: string;
	} | {
		id: string;
		userId: string;
		challengeId: string;
		score: number;
		passed: boolean;
		results?: unknown | null;
		submittedAt: string;
	};
	xpAwarded: number;
	totalXp: number;
	attemptNumber: number;
	fullXpEarned: boolean;
	halfXpEarned: boolean;
	alreadyPassed: boolean;
};
export interface ListSubmissionsInput {
	challengeId: string;
}
export type ListSubmissionsOutput = ({
	id: string;
	userId: string;
	challengeId: string;
	score: number;
	passed: boolean;
	results?: unknown | null;
	submittedAt: string;
	code: string;
} | {
	id: string;
	userId: string;
	challengeId: string;
	score: number;
	passed: boolean;
	results?: unknown | null;
	submittedAt: string;
})[];
export interface GetSubmissionInput {
	submissionId: string;
}
export type GetSubmissionOutput = {
	id: string;
	userId: string;
	challengeId: string;
	score: number;
	passed: boolean;
	results?: unknown | null;
	submittedAt: string;
	code: string;
} | {
	id: string;
	userId: string;
	challengeId: string;
	score: number;
	passed: boolean;
	results?: unknown | null;
	submittedAt: string;
};
export interface GetGradesInput {
	courseId: string;
}
export type GetGradesOutput = ({
	id: string;
	userId: string;
	courseId: string;
	moduleSlug: string;
	score: number;
	updatedAt: string;
})[];
export interface CreateInvitationInput {
	courseId: string;
	maxUses?: number;
	expiresAt?: string;
}
export type CreateInvitationOutput = {
	id: string;
	teacherId: string;
	courseId: string;
	token: string;
	expiresAt: string | null;
	maxUses: number | null;
	useCount: number;
	createdAt: string;
};
export interface AcceptInvitationInput {
	token: string;
}
export type AcceptInvitationOutput = {
	courseId: string;
};
export type TeacherStudentsInput = Record<string, never>;
export type TeacherStudentsOutput = ({
	id: string;
	enrolledAt: string;
	user: {
		id: string;
		email: string;
		username: string;
		name: string;
		role: "STUDENT" | "TEACHER" | "ADMIN";
		xp: number;
		streakDays: number;
		avatarUrl: string | null;
		createdAt: string;
	} | null;
	course: {
		id: string;
		title: string;
	} | null;
})[];
export interface Collections {
	courses: {
		row: Course;
		insert: CourseInsert;
		patch: CoursePatch;
		with: CourseWith;
		filter: CourseFilter;
		order: CourseOrder;
	};
	modules: {
		row: Module;
		insert: ModuleInsert;
		patch: ModulePatch;
		with: ModuleWith;
		filter: ModuleFilter;
		order: ModuleOrder;
	};
	lessons: {
		row: Lesson;
		insert: LessonInsert;
		patch: LessonPatch;
		with: LessonWith;
		filter: LessonFilter;
		order: LessonOrder;
	};
	challenges: {
		row: Challenge;
		insert: ChallengeInsert;
		patch: ChallengePatch;
		with: ChallengeWith;
		filter: ChallengeFilter;
		order: ChallengeOrder;
	};
	trainings: {
		row: Training;
		insert: TrainingInsert;
		patch: TrainingPatch;
		with: TrainingWith;
		filter: TrainingFilter;
		order: TrainingOrder;
	};
	badges: {
		row: Badge;
		insert: BadgeInsert;
		patch: BadgePatch;
		with: BadgeWith;
		filter: BadgeFilter;
		order: BadgeOrder;
	};
	profiles: {
		row: Profile;
		insert: ProfileInsert;
		patch: ProfilePatch;
		with: ProfileWith;
		filter: ProfileFilter;
		order: ProfileOrder;
	};
	stepProgress: {
		row: StepProgress;
		insert: StepProgressInsert;
		patch: StepProgressPatch;
		with: StepProgressWith;
		filter: StepProgressFilter;
		order: StepProgressOrder;
	};
	lessonProgress: {
		row: LessonProgress;
		insert: LessonProgressInsert;
		patch: LessonProgressPatch;
		with: LessonProgressWith;
		filter: LessonProgressFilter;
		order: LessonProgressOrder;
	};
	challengeSubmissions: {
		row: ChallengeSubmission;
		insert: ChallengeSubmissionInsert;
		patch: ChallengeSubmissionPatch;
		with: ChallengeSubmissionWith;
		filter: ChallengeSubmissionFilter;
		order: ChallengeSubmissionOrder;
	};
	enrollments: {
		row: Enrollment;
		insert: EnrollmentInsert;
		patch: EnrollmentPatch;
		with: EnrollmentWith;
		filter: EnrollmentFilter;
		order: EnrollmentOrder;
	};
	grades: {
		row: Grade;
		insert: GradeInsert;
		patch: GradePatch;
		with: GradeWith;
		filter: GradeFilter;
		order: GradeOrder;
	};
	invitations: {
		row: Invitation;
		insert: InvitationInsert;
		patch: InvitationPatch;
		with: InvitationWith;
		filter: InvitationFilter;
		order: InvitationOrder;
	};
	userBadges: {
		row: UserBadge;
		insert: UserBadgeInsert;
		patch: UserBadgePatch;
		with: UserBadgeWith;
		filter: UserBadgeFilter;
		order: UserBadgeOrder;
	};
}
export interface Globals {
	languageSettings: {
		row: LanguageSettings;
		patch: LanguageSettingsPatch;
	};
}
export interface Actions {
	me: {
		input: MeInput;
		output: MeOutput;
	};
	updateProfile: {
		input: UpdateProfileInput;
		output: UpdateProfileOutput;
	};
	setUserRole: {
		input: SetUserRoleInput;
		output: SetUserRoleOutput;
	};
	config: {
		input: ConfigInput;
		output: ConfigOutput;
	};
	listCourses: {
		input: ListCoursesInput;
		output: ListCoursesOutput;
	};
	getCourse: {
		input: GetCourseInput;
		output: GetCourseOutput;
	};
	getLesson: {
		input: GetLessonInput;
		output: GetLessonOutput;
	};
	getLessonSteps: {
		input: GetLessonStepsInput;
		output: GetLessonStepsOutput;
	};
	listChallenges: {
		input: ListChallengesInput;
		output: ListChallengesOutput;
	};
	getChallenge: {
		input: GetChallengeInput;
		output: GetChallengeOutput;
	};
	listTrainings: {
		input: ListTrainingsInput;
		output: ListTrainingsOutput;
	};
	getTraining: {
		input: GetTrainingInput;
		output: GetTrainingOutput;
	};
	updateLessonProgress: {
		input: UpdateLessonProgressInput;
		output: UpdateLessonProgressOutput;
	};
	getCourseProgress: {
		input: GetCourseProgressInput;
		output: GetCourseProgressOutput;
	};
	completeStep: {
		input: CompleteStepInput;
		output: CompleteStepOutput;
	};
	stepAttemptFailed: {
		input: StepAttemptFailedInput;
		output: StepAttemptFailedOutput;
	};
	getStepProgress: {
		input: GetStepProgressInput;
		output: GetStepProgressOutput;
	};
	submitModuleChallenge: {
		input: SubmitModuleChallengeInput;
		output: SubmitModuleChallengeOutput;
	};
	submitChallenge: {
		input: SubmitChallengeInput;
		output: SubmitChallengeOutput;
	};
	listSubmissions: {
		input: ListSubmissionsInput;
		output: ListSubmissionsOutput;
	};
	getSubmission: {
		input: GetSubmissionInput;
		output: GetSubmissionOutput;
	};
	getGrades: {
		input: GetGradesInput;
		output: GetGradesOutput;
	};
	createInvitation: {
		input: CreateInvitationInput;
		output: CreateInvitationOutput;
	};
	acceptInvitation: {
		input: AcceptInvitationInput;
		output: AcceptInvitationOutput;
	};
	teacherStudents: {
		input: TeacherStudentsInput;
		output: TeacherStudentsOutput;
	};
}
export declare const SCHEMA: {
	readonly name: "applity";
	readonly app: "applity";
	readonly abilities: {
		readonly actions: {
			readonly me: {
				readonly ability: "me";
			};
			readonly updateProfile: {
				readonly ability: "update-profile";
			};
			readonly setUserRole: {
				readonly ability: "set-user-role";
			};
			readonly config: {
				readonly ability: "config";
				readonly readonly: true;
				readonly idempotent: true;
			};
			readonly listCourses: {
				readonly ability: "list-courses";
				readonly readonly: true;
				readonly idempotent: true;
			};
			readonly getCourse: {
				readonly ability: "get-course";
				readonly readonly: true;
				readonly idempotent: true;
			};
			readonly getLesson: {
				readonly ability: "get-lesson";
				readonly readonly: true;
				readonly idempotent: true;
			};
			readonly getLessonSteps: {
				readonly ability: "get-lesson-steps";
				readonly readonly: true;
				readonly idempotent: true;
			};
			readonly listChallenges: {
				readonly ability: "list-challenges";
				readonly readonly: true;
				readonly idempotent: true;
			};
			readonly getChallenge: {
				readonly ability: "get-challenge";
				readonly readonly: true;
				readonly idempotent: true;
			};
			readonly listTrainings: {
				readonly ability: "list-trainings";
				readonly readonly: true;
				readonly idempotent: true;
			};
			readonly getTraining: {
				readonly ability: "get-training";
				readonly readonly: true;
				readonly idempotent: true;
			};
			readonly updateLessonProgress: {
				readonly ability: "update-lesson-progress";
			};
			readonly getCourseProgress: {
				readonly ability: "get-course-progress";
			};
			readonly completeStep: {
				readonly ability: "complete-step";
			};
			readonly stepAttemptFailed: {
				readonly ability: "step-attempt-failed";
			};
			readonly getStepProgress: {
				readonly ability: "get-step-progress";
				readonly readonly: true;
				readonly idempotent: true;
			};
			readonly submitModuleChallenge: {
				readonly ability: "submit-module-challenge";
			};
			readonly submitChallenge: {
				readonly ability: "submit-challenge";
			};
			readonly listSubmissions: {
				readonly ability: "list-submissions";
				readonly readonly: true;
				readonly idempotent: true;
			};
			readonly getSubmission: {
				readonly ability: "get-submission";
				readonly readonly: true;
				readonly idempotent: true;
			};
			readonly getGrades: {
				readonly ability: "get-grades";
				readonly readonly: true;
				readonly idempotent: true;
			};
			readonly createInvitation: {
				readonly ability: "create-invitation";
			};
			readonly acceptInvitation: {
				readonly ability: "accept-invitation";
			};
			readonly teacherStudents: {
				readonly ability: "teacher-students";
				readonly readonly: true;
				readonly idempotent: true;
			};
		};
		readonly globals: {
			readonly languageSettings: "language-settings";
		};
	};
	readonly collections: {
		readonly courses: {
			readonly path: "courses";
			readonly primaryKey: "id";
			readonly drafts: false;
			readonly revisions: false;
			readonly softDelete: false;
			readonly localized: false;
			readonly relations: {
				readonly modules: {
					readonly kind: "many";
					readonly collection: "modules";
					readonly optional: false;
				};
				readonly enrollments: {
					readonly kind: "many";
					readonly collection: "enrollments";
					readonly optional: false;
				};
				readonly grades: {
					readonly kind: "many";
					readonly collection: "grades";
					readonly optional: false;
				};
				readonly invitations: {
					readonly kind: "many";
					readonly collection: "invitations";
					readonly optional: false;
				};
			};
			readonly media: readonly [];
			readonly mediaList: readonly [];
			readonly files: readonly [];
			readonly ability: "courses";
		};
		readonly modules: {
			readonly path: "modules";
			readonly primaryKey: "id";
			readonly drafts: false;
			readonly revisions: false;
			readonly softDelete: false;
			readonly localized: false;
			readonly relations: {
				readonly courseId: {
					readonly kind: "one";
					readonly collection: "courses";
					readonly optional: false;
				};
				readonly lessons: {
					readonly kind: "many";
					readonly collection: "lessons";
					readonly optional: false;
				};
				readonly challenges: {
					readonly kind: "many";
					readonly collection: "challenges";
					readonly optional: false;
				};
			};
			readonly media: readonly [];
			readonly mediaList: readonly [];
			readonly files: readonly [];
			readonly ability: "modules";
		};
		readonly lessons: {
			readonly path: "lessons";
			readonly primaryKey: "id";
			readonly drafts: false;
			readonly revisions: false;
			readonly softDelete: false;
			readonly localized: false;
			readonly relations: {
				readonly moduleId: {
					readonly kind: "one";
					readonly collection: "modules";
					readonly optional: false;
				};
				readonly stepProgress: {
					readonly kind: "many";
					readonly collection: "stepProgress";
					readonly optional: false;
				};
				readonly lessonProgress: {
					readonly kind: "many";
					readonly collection: "lessonProgress";
					readonly optional: false;
				};
			};
			readonly media: readonly [];
			readonly mediaList: readonly [];
			readonly files: readonly [];
			readonly ability: "lessons";
		};
		readonly challenges: {
			readonly path: "challenges";
			readonly primaryKey: "id";
			readonly drafts: false;
			readonly revisions: false;
			readonly softDelete: false;
			readonly localized: false;
			readonly relations: {
				readonly moduleId: {
					readonly kind: "one";
					readonly collection: "modules";
					readonly optional: true;
				};
				readonly trainings: {
					readonly kind: "many";
					readonly collection: "trainings";
					readonly optional: false;
				};
				readonly challengeSubmissions: {
					readonly kind: "many";
					readonly collection: "challengeSubmissions";
					readonly optional: false;
				};
			};
			readonly media: readonly [];
			readonly mediaList: readonly [];
			readonly files: readonly [];
			readonly ability: "challenges";
		};
		readonly trainings: {
			readonly path: "trainings";
			readonly primaryKey: "id";
			readonly drafts: false;
			readonly revisions: false;
			readonly softDelete: false;
			readonly localized: false;
			readonly relations: {
				readonly challengeId: {
					readonly kind: "one";
					readonly collection: "challenges";
					readonly optional: false;
				};
			};
			readonly media: readonly [];
			readonly mediaList: readonly [];
			readonly files: readonly [];
			readonly ability: "trainings";
		};
		readonly badges: {
			readonly path: "badges";
			readonly primaryKey: "id";
			readonly drafts: false;
			readonly revisions: false;
			readonly softDelete: false;
			readonly localized: false;
			readonly relations: {
				readonly userBadges: {
					readonly kind: "many";
					readonly collection: "userBadges";
					readonly optional: false;
				};
			};
			readonly media: readonly [];
			readonly mediaList: readonly [];
			readonly files: readonly [];
			readonly ability: "badges";
		};
		readonly profiles: {
			readonly path: "profiles";
			readonly primaryKey: "id";
			readonly drafts: false;
			readonly revisions: false;
			readonly softDelete: false;
			readonly localized: false;
			readonly relations: {};
			readonly media: readonly [];
			readonly mediaList: readonly [];
			readonly files: readonly [];
			readonly ability: "profiles";
		};
		readonly stepProgress: {
			readonly path: "step_progress";
			readonly primaryKey: "id";
			readonly drafts: false;
			readonly revisions: false;
			readonly softDelete: false;
			readonly localized: false;
			readonly relations: {
				readonly lessonId: {
					readonly kind: "one";
					readonly collection: "lessons";
					readonly optional: false;
				};
			};
			readonly media: readonly [];
			readonly mediaList: readonly [];
			readonly files: readonly [];
			readonly ability: "step-progress";
		};
		readonly lessonProgress: {
			readonly path: "lesson_progress";
			readonly primaryKey: "id";
			readonly drafts: false;
			readonly revisions: false;
			readonly softDelete: false;
			readonly localized: false;
			readonly relations: {
				readonly lessonId: {
					readonly kind: "one";
					readonly collection: "lessons";
					readonly optional: false;
				};
			};
			readonly media: readonly [];
			readonly mediaList: readonly [];
			readonly files: readonly [];
			readonly ability: "lesson-progress";
		};
		readonly challengeSubmissions: {
			readonly path: "challenge_submissions";
			readonly primaryKey: "id";
			readonly drafts: false;
			readonly revisions: false;
			readonly softDelete: false;
			readonly localized: false;
			readonly relations: {
				readonly challengeId: {
					readonly kind: "one";
					readonly collection: "challenges";
					readonly optional: false;
				};
			};
			readonly media: readonly [];
			readonly mediaList: readonly [];
			readonly files: readonly [];
			readonly ability: "challenge-submissions";
		};
		readonly enrollments: {
			readonly path: "enrollments";
			readonly primaryKey: "id";
			readonly drafts: false;
			readonly revisions: false;
			readonly softDelete: false;
			readonly localized: false;
			readonly relations: {
				readonly courseId: {
					readonly kind: "one";
					readonly collection: "courses";
					readonly optional: false;
				};
			};
			readonly media: readonly [];
			readonly mediaList: readonly [];
			readonly files: readonly [];
			readonly ability: "enrollments";
		};
		readonly grades: {
			readonly path: "grades";
			readonly primaryKey: "id";
			readonly drafts: false;
			readonly revisions: false;
			readonly softDelete: false;
			readonly localized: false;
			readonly relations: {
				readonly courseId: {
					readonly kind: "one";
					readonly collection: "courses";
					readonly optional: false;
				};
			};
			readonly media: readonly [];
			readonly mediaList: readonly [];
			readonly files: readonly [];
			readonly ability: "grades";
		};
		readonly invitations: {
			readonly path: "invitations";
			readonly primaryKey: "id";
			readonly drafts: false;
			readonly revisions: false;
			readonly softDelete: false;
			readonly localized: false;
			readonly relations: {
				readonly courseId: {
					readonly kind: "one";
					readonly collection: "courses";
					readonly optional: false;
				};
			};
			readonly media: readonly [];
			readonly mediaList: readonly [];
			readonly files: readonly [];
			readonly ability: "invitations";
		};
		readonly userBadges: {
			readonly path: "user_badges";
			readonly primaryKey: "id";
			readonly drafts: false;
			readonly revisions: false;
			readonly softDelete: false;
			readonly localized: false;
			readonly relations: {
				readonly badgeId: {
					readonly kind: "one";
					readonly collection: "badges";
					readonly optional: false;
				};
			};
			readonly media: readonly [];
			readonly mediaList: readonly [];
			readonly files: readonly [];
			readonly ability: "user-badges";
		};
	};
	readonly globals: readonly ["languageSettings"];
	readonly actions: readonly ["me", "updateProfile", "setUserRole", "config", "listCourses", "getCourse", "getLesson", "getLessonSteps", "listChallenges", "getChallenge", "listTrainings", "getTraining", "updateLessonProgress", "getCourseProgress", "completeStep", "stepAttemptFailed", "getStepProgress", "submitModuleChallenge", "submitChallenge", "listSubmissions", "getSubmission", "getGrades", "createInvitation", "acceptInvitation", "teacherStudents"];
	readonly buckets: readonly [];
};
export type SchemaDescriptor = typeof SCHEMA;
type Descriptor = typeof SCHEMA;
type CollectionDescriptors = Descriptor["collections"];
/** Schema keys of every collection (`client.<key>`). */
export type CollectionKey = keyof Collections & keyof CollectionDescriptors & string;
type Row<K extends CollectionKey> = Collections[K]["row"];
type Rels<K extends CollectionKey> = CollectionDescriptors[K]["relations"];
type IdOf<K extends CollectionKey> = Row<K>[CollectionDescriptors[K]["primaryKey"] & keyof Row<K>];
/** `with` keys that load something (`false`/`undefined` entries load nothing). */
type Requested<W> = { [P in keyof W]-?: W[P] extends false | undefined | null ? never : P }[keyof W];
type NestedWith<V> = V extends {
	with: infer W;
} ? W : {};
type RelationValue<
	R,
	V
> = R extends {
	kind: "one";
	collection: infer T extends CollectionKey;
	optional: infer O;
} ? RowWith<T, NestedWith<V>> | (O extends false ? never : null) : R extends {
	kind: "many";
	collection: infer T extends CollectionKey;
} ? RowWith<T, NestedWith<V>>[] : never;
type WithValue<
	K extends CollectionKey,
	P,
	V
> = P extends keyof Rels<K> ? RelationValue<Rels<K>[P], V> : P extends CollectionDescriptors[K]["mediaList"][number] ? Media[] | (null extends Row<K>[P & keyof Row<K>] ? null : never) : P extends CollectionDescriptors[K]["media"][number] ? Media | null : P extends CollectionDescriptors[K]["files"][number] ? PrivateFile | number | (null extends Row<K>[P & keyof Row<K>] ? null : never) : never;
/**
* A row of collection `K` loaded with `with: W`: `one` relations become the related row (or null when
* optional), `many` relations a list, and requested media columns are replaced in place by media rows.
* Requested file columns become the file row when the bucket's read rule admits the viewer, else stay the id.
*/
export type RowWith<
	K extends CollectionKey,
	W
> = [Requested<W>] extends [never] ? Row<K> : ([Requested<W> & keyof Row<K>] extends [never] ? Row<K> : Omit<Row<K>, Requested<W> & keyof Row<K>>) & { -readonly [P in Exclude<Requested<W>, OptionalKeys<Row<K>>>]: WithValue<K, P, W[P]> } & { -readonly [P in Extract<Requested<W>, OptionalKeys<Row<K>>>]?: WithValue<K, P, W[P]> };
type OptionalKeys<T> = { [P in keyof T]-?: {} extends Pick<T, P> ? P : never }[keyof T] & PropertyKey;
/** Rejects `with` keys that are neither relations nor media columns (`with: { autor: true }`). */
type ExactWith<
	K extends CollectionKey,
	W
> = W & { [P in Exclude<keyof W, keyof Collections[K]["with"]>]: never };
type StatusQuery<K extends CollectionKey> = CollectionDescriptors[K]["drafts"] extends true ? {
	/** Shorthand for `where: { status }` (ANDed with `where`). */ status?: Status;
} : {};
type LocaleQuery<K extends CollectionKey> = CollectionDescriptors[K]["localized"] extends true ? {
	/** Rows in this locale, falling back to the default locale per translation group; `"*"` = every row. Default: the default locale. */ locale?: Locale | "*";
} : {};
export type ListQuery<
	K extends CollectionKey,
	W = Collections[K]["with"]
> = {
	where?: Collections[K]["filter"];
	/** `{ createdAt: "desc", title: "asc" }` or the wire form `"-createdAt,title"`. */
	orderBy?: Collections[K]["order"];
	limit?: number;
	offset?: number;
	search?: string;
	with?: W;
	/** Soft-delete filter: `"exclude"` (default), `"include"`, or `"only"`. Non-default modes require `restore` or `delete` access. */
	deleted?: "exclude" | "include" | "only";
} & StatusQuery<K> & LocaleQuery<K>;
/**
* A read. Await it for one answer, or `subscribe` to keep it current: the callback gets the result
* now and again whenever it changes, always as this client's visitor reads it.
*/
export interface Query<T> extends Promise<T> {
	/** The same for the same call with the same arguments: what a cache or a hook keys on. */
	readonly key: string;
	/**
	* Calls `onData` with the result, and again each time it changes. `onError` gets the problem of a
	* read the server refuses (a `get` whose row is missing or unreadable is a 404) and network
	* failures; the subscription continues. `seed` is an answer rendered on the server
	* (`SpacePress\Live\Module::evaluate`): its data is delivered at once and its token sent with the
	* first request. Returns a function that ends the subscription.
	*/
	subscribe(onData: (data: T) => void, onError?: (error: SpacePressError) => void, seed?: {
		token: string;
		data: T;
	}): () => void;
	/**
	* Shows subscribers `update(current)` at once, before the server has answered a write. Call
	* `settle()` when the write succeeded (the change stays until the server's next answer replaces
	* it) or `rollback()` when it failed (subscribers get the server's data back).
	*/
	optimistic(update: (current: T) => T): {
		settle(): void;
		rollback(): void;
	};
}
export interface CollectionClient<K extends CollectionKey> {
	list<const W extends Collections[K]["with"] = Extract<{}, Collections[K]["with"]>>(q?: ListQuery<K, ExactWith<K, W>>): Query<RowWith<K, W>[]>;
	/**
	* One page and the `cursor` of the next (null on the last page): pass it back as `cursor`. A page
	* with `offset` can be awaited but not subscribed to (`subscribe` throws): subscribe by `cursor`.
	*/
	paginate<const W extends Collections[K]["with"] = Extract<{}, Collections[K]["with"]>>(q?: ListQuery<K, ExactWith<K, W>> & {
		cursor?: string | null;
	}): Query<{
		rows: RowWith<K, W>[];
		cursor: string | null;
	}>;
	/** With `locale`, the row of `id`'s translation group in that locale (or its fallback). */
	get<const W extends Collections[K]["with"] = Extract<{}, Collections[K]["with"]>>(id: IdOf<K>, q?: {
		with?: ExactWith<K, W>;
	} & LocaleQuery<K>): Query<RowWith<K, W>>;
	/** How many rows `list` with this filter would return without a limit. */
	count(q?: {
		where?: Collections[K]["filter"];
	} & StatusQuery<K> & LocaleQuery<K>): Query<number>;
	create(data: Collections[K]["insert"]): Promise<Row<K>>;
	/**
	* On a collection, add `_rev` (from a read) to the patch to refuse the update when the row changed
	* since: a 409 `stale_revision`. While someone else has the row open in the editor the update is a
	* 409 `locked`; `takeover: true` takes over their edit lock.
	*/
	update(id: IdOf<K>, patch: Collections[K]["patch"] & WriteConditions): Promise<Row<K>>;
	delete(id: IdOf<K>, options?: WriteConditions): Promise<Row<K>>;
	/** Restores a soft-deleted row (and any cascade-deleted children sharing its deletion group). */
	restore(id: IdOf<K>): Promise<Row<K>>;
	/** Permanently removes the row from storage (default access `"system"`). */
	purge(id: IdOf<K>): Promise<Row<K>>;
	/** `list(q).subscribe(onRows, onError)`. Returns a function that stops watching. */
	watch<const W extends Collections[K]["with"] = Extract<{}, Collections[K]["with"]>>(q: ListQuery<K, ExactWith<K, W>> | undefined, onRows: (rows: RowWith<K, W>[]) => void, onError?: (error: SpacePressError) => void): () => void;
	revisions: {
		/** Newest first. Needs `update` access on the row. */
		list(id: IdOf<K>): Promise<RevisionSummary[]>;
		get(id: IdOf<K>, revisionId: number): Promise<Row<K>>;
		/** Diffs two revisions (by version or revision id) as this viewer may read them. */
		diff(id: IdOf<K>, fromVersion: number, toVersion: number): Promise<RevisionDiff<Row<K>>>;
		/** Runs the update pipeline with the revision as the patch; returns the updated row. */
		restore(id: IdOf<K>, revisionId: number): Promise<Row<K>>;
	};
	/**
	* Save `patch` as the item's staged version: the live row stays as it is until `promote`. One
	* staged version per item, shared by everyone who may update it; each call adds to it. Post
	* kinds only. Every staged call needs `update` access on the row, and answers 404 without it.
	*/
	stage(id: IdOf<K>, patch: Collections[K]["patch"] & WriteConditions): Promise<StagedVersion<K>>;
	/** The staged version: the row as it would be once promoted. 404 when nothing is staged. */
	staged(id: IdOf<K>): Promise<StagedVersion<K>>;
	/** The staged fields whose value differs from the live row, with both values. */
	compare(id: IdOf<K>): Promise<StagedComparison<K>>;
	/**
	* Make the staged version live, as an update of the row by the caller. With `at` (a future ISO
	* time) the promote is scheduled instead, and `at: null` cancels a scheduled one; both return
	* the staged version.
	*/
	promote(id: IdOf<K>, options?: WriteConditions): Promise<Row<K>>;
	promote(id: IdOf<K>, options: {
		at: string | null;
	} & WriteConditions): Promise<StagedVersion<K>>;
	/** End the staged version. It stays in the row's revisions, as `revision`. */
	discard(id: IdOf<K>, options?: WriteConditions): Promise<{
		revision: number;
	}>;
	/** A signed link to the staged version that works without signing in for `ttl` seconds (an hour by default). */
	previewLink(id: IdOf<K>, options?: {
		ttl?: number;
	}): Promise<StagedPreview>;
}
/** A staged version: the row once promoted, the fields that are staged, who staged last. */
/**
* A write's conditions on a collection's row: `_rev`, the token a read returned (the row's own, or a
* staged version's for stage, promote and discard), refuses the write if the row changed since;
* `takeover` takes over another user's edit lock.
*/
export interface WriteConditions {
	_rev?: string;
	takeover?: boolean;
}
export interface StagedVersion<K extends CollectionKey> {
	/** The revision holding it. */
	id: number;
	row: Row<K>;
	fields: (keyof Row<K> & string)[];
	by: {
		id: number;
		name: string;
	} | null;
	at: string;
	/** When a scheduled promote runs, or null. */
	promoteAt: string | null;
	/** The staged version's token, for the next stage, promote or discard. */
	_rev: string;
	/** Why the last scheduled promote did not run. */
	error?: {
		code: string;
		detail: string;
		at: string;
	};
}
export interface StagedComparison<K extends CollectionKey> extends Omit<StagedVersion<K>, "row" | "fields"> {
	changes: { [F in keyof Row<K> & string]: {
		field: F;
		live: Row<K>[F];
		staged: Row<K>[F];
	} }[keyof Row<K> & string][];
}
export interface StagedPreview {
	token: string;
	expiresAt: string;
	/** Reads the staged version without signing in. */
	api: string;
	/** The item's own page showing the staged version, when the kind has a public URL. */
	url: string | null;
}
export interface MediaQuery {
	where?: Record<string, unknown>;
	orderBy?: Record<string, "asc" | "desc"> | string;
	limit?: number;
	offset?: number;
}
export interface MediaClient {
	list(q?: MediaQuery): Promise<Media[]>;
	get(id: number): Promise<Media>;
	/** `multipart/form-data` with fields `file` and `alt`. */
	upload(file: Blob, opts?: {
		alt?: string;
		filename?: string;
	}): Promise<Media>;
	/** Editors only. A new `focal` point (0..1 from the top-left) regenerates every `cover` size. */
	update(id: number, patch: {
		alt?: string | null;
		focal?: {
			x: number;
			y: number;
		} | null;
	}): Promise<Media>;
	delete(id: number): Promise<Media>;
}
export interface FileBucketClient {
	/** `multipart/form-data` field `file`; the bucket's `accept`, `maxBytes` and `create` rule apply. */
	upload(file: Blob, opts?: {
		filename?: string;
	}): Promise<PrivateFile>;
	/** The row with a fresh `url`: a signed download link valid for 5 minutes. */
	get(id: number): Promise<PrivateFile>;
	delete(id: number): Promise<PrivateFile>;
}
export type FilesClient = { readonly [B in Descriptor["buckets"][number]]: FileBucketClient };
export type ActionsClient = { [A in keyof Actions]: {} extends Actions[A]["input"] ? (input?: Actions[A]["input"]) => Promise<Actions[A]["output"]> : (input: Actions[A]["input"]) => Promise<Actions[A]["output"]> };
export type GlobalsClient = { [G in keyof Globals]: {
	get(): Promise<Globals[G]["row"]>;
	update(patch: Globals[G]["patch"]): Promise<Globals[G]["row"]>;
} };
/** The tokens a signed-in client holds (`auth.session()`). */
export interface Session {
	accessToken: string;
	refreshToken: string;
	/** Epoch milliseconds. */
	expiresAt: number;
}
export interface AuthClient {
	/** Redirects to `<issuer>/authorize` (PKCE S256); the promise never settles. */
	signIn(opts?: {
		returnTo?: string;
	}): Promise<never>;
	/** On the redirect URI: exchanges `?code` at `<issuer>/token`, keeps the tokens, returns the user. */
	handleCallback(): Promise<User>;
	/** Starts a guest session (`role: "guest"`) and keeps its tokens. */
	guest(): Promise<User>;
	/** Sends the current guest to the issuer's screens to upgrade in place; never settles. */
	upgrade(): Promise<never>;
	/** The signed-in user (with `member`, the auth collection row, when the app has one), or null. */
	me(): Promise<User | null>;
	/** Revokes the session and forgets the tokens; also signs out at the issuer when `returnTo` is given. */
	signOut(opts?: {
		returnTo?: string;
	}): Promise<void>;
	/** The held tokens, for server-side callers that forward them; null when signed out. */
	session(): Session | null;
}
/** Reference to a query accepted by `client.cache` (a `Query`, an `api.<kind>.list(...)` ref, or a cache key). */
export type CacheTarget<T = unknown> = Query<T> | {
	readonly __sp: "query";
	readonly kind: string;
	readonly op: "list" | "get" | "count" | "paginate";
	readonly id?: string | number;
	readonly args?: Record<string, unknown>;
} | string;
/** Normalized per-page query cache exposed at `client.cache`. */
export interface ClientCache {
	get<T = unknown>(target: CacheTarget<T>): T | undefined;
	set<T = unknown>(target: CacheTarget<T>, valueOrUpdater: T | ((current: T | undefined) => T)): {
		settle(): void;
		rollback(): void;
	};
	optimistic<T = unknown>(target: CacheTarget<T>, update: (current: T) => T): {
		settle(): void;
		rollback(): void;
	};
	updateKind(kind: string, update: (current: unknown, descriptor: {
		kind?: string;
		op: string;
		id?: string | number;
		args?: Record<string, unknown>;
	}) => unknown): {
		settle(): void;
		rollback(): void;
	};
	invalidate(topics?: string | readonly string[]): void;
	revisions(): Record<string, number>;
	applyRevisions(revs: Record<string, number>): string[];
	sync(topics?: Record<string, number>): Promise<{
		status: number;
		revisions: Record<string, number>;
		changed: string[];
	}>;
}
export type Client = { readonly [K in CollectionKey]: CollectionClient<K> } & {
	readonly media: MediaClient;
	readonly files: FilesClient;
	readonly actions: ActionsClient;
	readonly globals: GlobalsClient;
	readonly auth: AuthClient;
	readonly cache: ClientCache;
	/** `GET /wp-json/spacepress/v1`: the app's description (kinds, fields, globals, actions), as `spacepress pull` reads it. */
	schema(): Promise<unknown>;
};
/** One committed transaction's changes, as the runtime's `sp_realtime_changes` hook sends them. */
export interface ChangeNotice {
	id: string;
	at: string;
	/** `ids: null` means "some rows changed": too many to list, or ids withheld from a shared room. */
	changes: {
		collection: string;
		ops: ("create" | "update" | "delete")[];
		ids: (string | number)[] | null;
	}[];
}
/**
* Delivers change notices from the host (Cast, a WebSocket relay, Pusher, ...). SpacePress ships none.
* `connect` starts delivery and returns a stop function; call `status("live")` once notices flow
* and `status("down")` when they stop, so the client polls meanwhile.
*/
export interface RealtimeTransport {
	connect(deliver: (notice: ChangeNotice) => void, status: (state: "live" | "down") => void): () => void;
}
export interface RealtimeOptions {
	/** The transport. Default: the one a host registered with `registerRealtimeTransport`; `false` = polling only. */
	transport?: RealtimeTransport | false;
	/**
	* How often subscriptions ask the server while no transport is live. Default: adaptive, between
	* the bounds the server gives (2 s after a change, growing by half up to 30 s while nothing
	* changes, each wait jittered by 20%). `{ min, max }` sets the bounds, a number a fixed interval,
	* and `false` turns polling off. A hidden tab doesn't poll; it asks once when it is shown again.
	*/
	pollMs?: number | false | {
		min?: number;
		max?: number;
	};
	/**
	* A slow safety refresh while the transport is live, covering a notice the transport lost.
	* Default 60000 with up to ±20% jitter per refresh; `false` turns it off.
	*/
	livePollMs?: number | false;
	/** Enable lightweight `GET /_sync?topics=...` 304 revision checks on poll ticks (default: true). */
	sync?: boolean;
	/** Enable Spacefast Server-Sent Events (`GET /_events?topics=...`) push invalidation (default: auto from page capability). */
	sse?: boolean;
	/** Optional custom `EventSource` constructor (for tests or non-browser runtimes). */
	EventSource?: new (url: string, init?: {
		withCredentials?: boolean;
	}) => EventSourceLike;
}
export interface EventSourceLike {
	readonly readyState: number;
	addEventListener(type: string, listener: (event: {
		data?: string;
		lastEventId?: string;
	}) => void): void;
	removeEventListener?(type: string, listener: (event: {
		data?: string;
		lastEventId?: string;
	}) => void): void;
	close(): void;
}
/** For host scripts: every client on this page, created before or after, uses this transport by default. */
export declare function registerRealtimeTransport(transport: RealtimeTransport): void;
export interface ClientOptions {
	/**
	* The site's REST root: "https://x.test/wp-json" (or "https://x.test/?rest_route=" without pretty
	* permalinks; WordPress names it in the `Link: <…>; rel="https://api.w.org/"` header of every page).
	* The app's API URL ("https://x.test/wp-json/spacepress/v1") is accepted too, and a site URL without
	* either is taken as its `/wp-json`. Default: the root a SpacePress page names for the client, else
	* `/wp-json` on the page's origin.
	*/
	url?: string;
	/**
	* The app API's route below the REST root, when the site serves it somewhere other than
	* `/spacepress/v1` (`sp_api_namespace`). With it, `url` is taken as the REST root as given, so a
	* site with another REST prefix (`https://x.test/api`) works too. A SpacePress page names both.
	*/
	api?: string;
	/**
	* Use what a WordPress page prints for the client (`wp-script-module-data-@spacepress/client`): its
	* REST root and the app API's namespace (unless `url` is given), and a signed-in visitor's REST
	* nonce (unless `fetch`, `headers`, `nonce` or `auth` brings another credential; `true` uses it
	* anyway). Default: on; `false` ignores the page.
	*/
	wordpress?: boolean;
	/** WordPress cookie auth: the REST nonce; sent as `X-WP-Nonce` with `credentials: "same-origin"`. */
	nonce?: string;
	fetch?: typeof fetch;
	/** Extra headers on every request (e.g. `Authorization: Basic ...` for application passwords). They win over the above. */
	headers?: Record<string, string>;
	/** Frontend sign-in (design §6.2). */
	auth?: AuthOptions;
	/** Live updates for `subscribe` and `watch`. */
	realtime?: RealtimeOptions;
}
export interface AuthOptions {
	/** The spacepress-identity OIDC issuer (`https://x.test/identity`). Default: `issuer` from `GET /auth/config`. */
	issuer?: string;
	/** The registered application's client id. */
	clientId?: string;
	/** Where the issuer sends the browser back (the page that calls `handleCallback()`). */
	redirectUri?: string;
	/** Where tokens live: in memory (default) or `sessionStorage` under `spacepress.auth:<base url>`. */
	storage?: "memory" | "session";
	/** A write rejected as unauthenticated while signed out starts a guest session and is retried once. */
	guests?: boolean;
}
/** RFC 9457 problem document, as the runtime sends it. */
export interface Problem {
	type: string;
	title: string;
	status: number;
	code: string;
	detail: string;
	pointer?: string;
}
/** Thrown for every non-2xx response; the fields are the problem document. Network failures: status 0, code "network". */
export declare class SpacePressError extends Error {
	readonly status: number;
	readonly code: string;
	readonly detail: string;
	readonly title: string;
	readonly type: string;
	readonly pointer?: string;
	constructor(problem: Problem);
}
export declare function createClient(options?: ClientOptions): Client;
/**
* Runs `read` now and again whenever one of `collections` (schema keys) changes, while `client`'s
* transport is live, or on its polling interval otherwise. For reads a `subscribe` can't express:
* an action's result, a global. Returns a function that stops watching.
*/
export declare function watch<T>(client: Client, collections: readonly CollectionKey[], read: () => Promise<T>, onResult: (value: T) => void, onError?: (error: SpacePressError) => void): () => void;
export {};
