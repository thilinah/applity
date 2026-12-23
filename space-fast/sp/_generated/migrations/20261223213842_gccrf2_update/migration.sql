ALTER TABLE `{prefix}sp_courses` ADD INDEX `isPublished_queried` (`isPublished`), ALGORITHM=INPLACE, LOCK=NONE;
--> statement-breakpoint
ALTER TABLE `{prefix}sp_courses` ADD INDEX `sortOrder_queried` (`sortOrder`), ALGORITHM=INPLACE, LOCK=NONE;
--> statement-breakpoint
ALTER TABLE `{prefix}sp_modules` ADD INDEX `sortOrder_queried` (`sortOrder`), ALGORITHM=INPLACE, LOCK=NONE;
--> statement-breakpoint
ALTER TABLE `{prefix}sp_lessons` ADD INDEX `sortOrder_queried` (`sortOrder`), ALGORITHM=INPLACE, LOCK=NONE;
--> statement-breakpoint
ALTER TABLE `{prefix}sp_challenges` ADD INDEX `sortOrder_queried` (`sortOrder`), ALGORITHM=INPLACE, LOCK=NONE;
--> statement-breakpoint
ALTER TABLE `{prefix}sp_trainings` ADD INDEX `sortOrder_queried` (`sortOrder`), ALGORITHM=INPLACE, LOCK=NONE;
