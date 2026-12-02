CREATE TABLE `admission_assessment_settings` (
	`grade` varchar(24) NOT NULL,
	`questionIds` text NOT NULL,
	`durationMinutes` int NOT NULL,
	`updatedByEmail` varchar(320) NOT NULL,
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `admission_assessment_settings_grade` PRIMARY KEY(`grade`)
);
--> statement-breakpoint
ALTER TABLE `admission_applications` ADD `assessmentQuestionIds` text;