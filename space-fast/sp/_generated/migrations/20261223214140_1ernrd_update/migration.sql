ALTER TABLE `{prefix}sp_step_progress` ADD INDEX `completed_queried` (`completed`), ALGORITHM=INPLACE, LOCK=NONE;
--> statement-breakpoint
ALTER TABLE `{prefix}sp_step_progress` ADD INDEX `stepKey_queried` (`stepKey`), ALGORITHM=INPLACE, LOCK=NONE;
--> statement-breakpoint
ALTER TABLE `{prefix}sp_lesson_progress` ADD INDEX `status_queried` (`status`), ALGORITHM=INPLACE, LOCK=NONE;
--> statement-breakpoint
ALTER TABLE `{prefix}sp_challenge_submissions` ADD INDEX `passed_queried` (`passed`), ALGORITHM=INPLACE, LOCK=NONE;
--> statement-breakpoint
ALTER TABLE `{prefix}sp_challenge_submissions` ADD INDEX `score_queried` (`score`), ALGORITHM=INPLACE, LOCK=NONE;
--> statement-breakpoint
ALTER TABLE `{prefix}sp_challenge_submissions` ADD INDEX `submittedAt_queried` (`submittedAt`), ALGORITHM=INPLACE, LOCK=NONE;
--> statement-breakpoint
ALTER TABLE `{prefix}sp_grades` ADD INDEX `moduleSlug_queried` (`moduleSlug`), ALGORITHM=INPLACE, LOCK=NONE;
--> statement-breakpoint
ALTER TABLE `{prefix}sp_invitations` ADD INDEX `teacherId_queried` (`teacherId`), ALGORITHM=INPLACE, LOCK=NONE;
