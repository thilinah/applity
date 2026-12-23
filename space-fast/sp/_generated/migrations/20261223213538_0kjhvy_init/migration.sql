CREATE TABLE `{prefix}sp_courses` (
	`id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
	`title` VARCHAR(190) NOT NULL,
	`slug` VARCHAR(190) NOT NULL,
	`description` LONGTEXT DEFAULT ('') NOT NULL,
	`coverImage` LONGTEXT,
	`language` VARCHAR(40) DEFAULT 'python' NOT NULL,
	`lockLessons` TINYINT(1) DEFAULT 0 NOT NULL,
	`isPublished` TINYINT(1) DEFAULT 0 NOT NULL,
	`minAge` BIGINT DEFAULT 0 NOT NULL,
	`sortOrder` BIGINT DEFAULT 0 NOT NULL,
	`difficulty` VARCHAR(40),
	`author` BIGINT,
	`createdAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`updatedAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`uid` VARCHAR(191),
	PRIMARY KEY (`id`),
	UNIQUE KEY `slug_unique` (`slug`),
	UNIQUE KEY `uid_unique` (`uid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
--> statement-breakpoint
CREATE TABLE `{prefix}sp_modules` (
	`id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
	`courseId` BIGINT UNSIGNED NOT NULL,
	`title` VARCHAR(190) NOT NULL,
	`slug` VARCHAR(190) NOT NULL,
	`description` LONGTEXT DEFAULT ('') NOT NULL,
	`quickReference` LONGTEXT DEFAULT ('') NOT NULL,
	`sortOrder` BIGINT DEFAULT 0 NOT NULL,
	`author` BIGINT,
	`createdAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`updatedAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`uid` VARCHAR(191),
	PRIMARY KEY (`id`),
	UNIQUE KEY `slug_unique` (`slug`),
	UNIQUE KEY `uid_unique` (`uid`),
	CONSTRAINT `sp_modules_courseId_fk` FOREIGN KEY (`courseId`) REFERENCES `{prefix}sp_courses` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
--> statement-breakpoint
CREATE TABLE `{prefix}sp_lessons` (
	`id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
	`moduleId` BIGINT UNSIGNED NOT NULL,
	`title` VARCHAR(190) NOT NULL,
	`slug` VARCHAR(190) NOT NULL,
	`content` LONGTEXT DEFAULT ('') NOT NULL,
	`starterCode` LONGTEXT DEFAULT ('') NOT NULL,
	`coachTip` LONGTEXT DEFAULT ('') NOT NULL,
	`sortOrder` BIGINT DEFAULT 0 NOT NULL,
	`steps` LONGTEXT DEFAULT ('[]') NOT NULL,
	`author` BIGINT,
	`createdAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`updatedAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`uid` VARCHAR(191),
	PRIMARY KEY (`id`),
	UNIQUE KEY `slug_unique` (`slug`),
	UNIQUE KEY `uid_unique` (`uid`),
	CONSTRAINT `sp_lessons_moduleId_fk` FOREIGN KEY (`moduleId`) REFERENCES `{prefix}sp_modules` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
--> statement-breakpoint
CREATE TABLE `{prefix}sp_challenges` (
	`id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
	`moduleId` BIGINT UNSIGNED,
	`title` VARCHAR(190) NOT NULL,
	`slug` VARCHAR(190) NOT NULL,
	`description` LONGTEXT DEFAULT ('') NOT NULL,
	`difficulty` VARCHAR(40) DEFAULT 'EASY' NOT NULL,
	`starterCode` LONGTEXT DEFAULT ('') NOT NULL,
	`testCases` LONGTEXT DEFAULT ('[]') NOT NULL,
	`maxScore` BIGINT DEFAULT 100 NOT NULL,
	`sortOrder` BIGINT DEFAULT 0 NOT NULL,
	`language` VARCHAR(40) DEFAULT 'python' NOT NULL,
	`minAge` BIGINT DEFAULT 0 NOT NULL,
	`functionName` VARCHAR(190) DEFAULT '' NOT NULL,
	`visibleTestCount` BIGINT DEFAULT 3 NOT NULL,
	`topic` VARCHAR(190) DEFAULT '' NOT NULL,
	`author` BIGINT,
	`createdAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`updatedAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`uid` VARCHAR(191),
	PRIMARY KEY (`id`),
	UNIQUE KEY `slug_unique` (`slug`),
	UNIQUE KEY `uid_unique` (`uid`),
	CONSTRAINT `sp_challenges_moduleId_fk` FOREIGN KEY (`moduleId`) REFERENCES `{prefix}sp_modules` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
--> statement-breakpoint
CREATE TABLE `{prefix}sp_trainings` (
	`id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
	`challengeId` BIGINT UNSIGNED NOT NULL,
	`title` VARCHAR(190) NOT NULL,
	`slug` VARCHAR(190) NOT NULL,
	`language` VARCHAR(40) DEFAULT 'python' NOT NULL,
	`description` LONGTEXT DEFAULT ('') NOT NULL,
	`intro` LONGTEXT DEFAULT ('') NOT NULL,
	`summary` LONGTEXT DEFAULT ('') NOT NULL,
	`segments` LONGTEXT DEFAULT ('[]') NOT NULL,
	`sortOrder` BIGINT DEFAULT 0 NOT NULL,
	`author` BIGINT,
	`createdAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`updatedAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`uid` VARCHAR(191),
	PRIMARY KEY (`id`),
	UNIQUE KEY `slug_unique` (`slug`),
	UNIQUE KEY `uid_unique` (`uid`),
	CONSTRAINT `sp_trainings_challengeId_fk` FOREIGN KEY (`challengeId`) REFERENCES `{prefix}sp_challenges` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
--> statement-breakpoint
CREATE TABLE `{prefix}sp_badges` (
	`id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
	`name` VARCHAR(190) NOT NULL,
	`description` LONGTEXT NOT NULL,
	`icon` VARCHAR(190) NOT NULL,
	`criteria` LONGTEXT,
	`author` BIGINT,
	`createdAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`updatedAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`uid` VARCHAR(191),
	PRIMARY KEY (`id`),
	UNIQUE KEY `name_unique` (`name`),
	UNIQUE KEY `uid_unique` (`uid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
--> statement-breakpoint
CREATE TABLE `{prefix}sp_profiles` (
	`id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
	`userId` BIGINT NOT NULL,
	`username` VARCHAR(60) NOT NULL,
	`name` VARCHAR(190) NOT NULL,
	`email` VARCHAR(190) DEFAULT '' NOT NULL,
	`role` VARCHAR(20) DEFAULT 'STUDENT' NOT NULL,
	`xp` BIGINT DEFAULT 0 NOT NULL,
	`streakDays` BIGINT DEFAULT 0 NOT NULL,
	`lastActiveAt` CHAR(24),
	`avatarUrl` LONGTEXT,
	`author` BIGINT,
	`createdAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`updatedAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	PRIMARY KEY (`id`),
	UNIQUE KEY `userId_unique` (`userId`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
--> statement-breakpoint
CREATE TABLE `{prefix}sp_step_progress` (
	`id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
	`userId` BIGINT NOT NULL,
	`lessonId` BIGINT UNSIGNED NOT NULL,
	`stepKey` VARCHAR(40) NOT NULL,
	`completed` TINYINT(1) DEFAULT 0 NOT NULL,
	`completedAt` CHAR(24),
	`failedAttempts` BIGINT DEFAULT 0 NOT NULL,
	`xpAwarded` BIGINT DEFAULT 0 NOT NULL,
	`author` BIGINT,
	`createdAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`updatedAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	PRIMARY KEY (`id`),
	UNIQUE KEY `idx_userId_lessonId_stepKey` (`userId`, `lessonId`, `stepKey`),
	CONSTRAINT `sp_step_progress_lessonId_fk` FOREIGN KEY (`lessonId`) REFERENCES `{prefix}sp_lessons` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
--> statement-breakpoint
CREATE TABLE `{prefix}sp_lesson_progress` (
	`id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
	`userId` BIGINT NOT NULL,
	`lessonId` BIGINT UNSIGNED NOT NULL,
	`status` VARCHAR(20) DEFAULT 'NOT_STARTED' NOT NULL,
	`completedAt` CHAR(24),
	`author` BIGINT,
	`createdAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`updatedAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	PRIMARY KEY (`id`),
	UNIQUE KEY `idx_userId_lessonId` (`userId`, `lessonId`),
	CONSTRAINT `sp_lesson_progress_lessonId_fk` FOREIGN KEY (`lessonId`) REFERENCES `{prefix}sp_lessons` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
--> statement-breakpoint
CREATE TABLE `{prefix}sp_challenge_submissions` (
	`id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
	`userId` BIGINT NOT NULL,
	`challengeId` BIGINT UNSIGNED NOT NULL,
	`code` LONGTEXT NOT NULL,
	`score` BIGINT NOT NULL,
	`passed` TINYINT(1) DEFAULT 0 NOT NULL,
	`results` LONGTEXT,
	`submittedAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`author` BIGINT,
	`createdAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`updatedAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	PRIMARY KEY (`id`),
	KEY `idx_userId_challengeId` (`userId`, `challengeId`),
	CONSTRAINT `sp_challenge_submissions_challengeId_fk` FOREIGN KEY (`challengeId`) REFERENCES `{prefix}sp_challenges` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
--> statement-breakpoint
CREATE TABLE `{prefix}sp_enrollments` (
	`id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
	`userId` BIGINT NOT NULL,
	`courseId` BIGINT UNSIGNED NOT NULL,
	`enrolledAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`author` BIGINT,
	`createdAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`updatedAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	PRIMARY KEY (`id`),
	UNIQUE KEY `idx_userId_courseId` (`userId`, `courseId`),
	CONSTRAINT `sp_enrollments_courseId_fk` FOREIGN KEY (`courseId`) REFERENCES `{prefix}sp_courses` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
--> statement-breakpoint
CREATE TABLE `{prefix}sp_grades` (
	`id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
	`userId` BIGINT NOT NULL,
	`courseId` BIGINT UNSIGNED NOT NULL,
	`moduleSlug` VARCHAR(190) NOT NULL,
	`score` DOUBLE DEFAULT 0 NOT NULL,
	`author` BIGINT,
	`createdAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`updatedAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	PRIMARY KEY (`id`),
	UNIQUE KEY `idx_userId_courseId_moduleSlug` (`userId`, `courseId`, `moduleSlug`),
	CONSTRAINT `sp_grades_courseId_fk` FOREIGN KEY (`courseId`) REFERENCES `{prefix}sp_courses` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
--> statement-breakpoint
CREATE TABLE `{prefix}sp_invitations` (
	`id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
	`teacherId` BIGINT NOT NULL,
	`courseId` BIGINT UNSIGNED NOT NULL,
	`token` VARCHAR(64) NOT NULL,
	`expiresAt` CHAR(24),
	`maxUses` BIGINT,
	`useCount` BIGINT DEFAULT 0 NOT NULL,
	`author` BIGINT,
	`createdAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`updatedAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	PRIMARY KEY (`id`),
	UNIQUE KEY `token_unique` (`token`),
	CONSTRAINT `sp_invitations_courseId_fk` FOREIGN KEY (`courseId`) REFERENCES `{prefix}sp_courses` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
--> statement-breakpoint
CREATE TABLE `{prefix}sp_user_badges` (
	`id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
	`userId` BIGINT NOT NULL,
	`badgeId` BIGINT UNSIGNED NOT NULL,
	`earnedAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`author` BIGINT,
	`createdAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`updatedAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	PRIMARY KEY (`id`),
	UNIQUE KEY `idx_userId_badgeId` (`userId`, `badgeId`),
	CONSTRAINT `sp_user_badges_badgeId_fk` FOREIGN KEY (`badgeId`) REFERENCES `{prefix}sp_badges` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS `{prefix}sp__revisions` (
	`id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
	`collection` VARCHAR(64) NOT NULL,
	`pk` VARCHAR(191) NOT NULL,
	`version` BIGINT DEFAULT 1 NOT NULL,
	`op` VARCHAR(16) DEFAULT 'update' NOT NULL,
	`at` CHAR(24) NOT NULL,
	`userId` BIGINT,
	`schemaMigration` VARCHAR(191),
	`row` LONGTEXT NOT NULL,
	`changed` LONGTEXT,
	PRIMARY KEY (`id`),
	KEY `row` (`collection`, `pk`),
	UNIQUE KEY `row_version` (`collection`, `pk`, `version`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
