ALTER TABLE `admission_applications` ADD `assessmentTokenHash` varchar(64);--> statement-breakpoint
ALTER TABLE `admission_applications` ADD `assessmentStartedAt` timestamp;--> statement-breakpoint
ALTER TABLE `admission_applications` ADD `assessmentExpiresAt` timestamp;--> statement-breakpoint
ALTER TABLE `admission_applications` ADD `assessmentSubmittedAt` timestamp;--> statement-breakpoint
ALTER TABLE `admission_applications` ADD `assessmentAnswers` text;--> statement-breakpoint
ALTER TABLE `admission_applications` ADD `assessmentAutoScore` int;--> statement-breakpoint
ALTER TABLE `admission_applications` ADD `assessmentWrittenScore` double;--> statement-breakpoint
ALTER TABLE `admission_applications` ADD `assessmentScore` double;--> statement-breakpoint
ALTER TABLE `admission_applications` ADD `assessmentReviewedByEmail` varchar(320);--> statement-breakpoint
ALTER TABLE `admission_applications` ADD `assessmentReviewedAt` timestamp;