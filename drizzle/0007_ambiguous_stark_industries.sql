CREATE TABLE `student_annual_outcomes` (
	`id` varchar(36) NOT NULL,
	`studentId` varchar(36) NOT NULL,
	`schoolYear` varchar(20) NOT NULL,
	`outcome` enum('admis','maintenu','admis_ailleurs','maintenu_ailleurs') NOT NULL,
	`decidedByEmail` varchar(320) NOT NULL,
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `student_annual_outcomes_id` PRIMARY KEY(`id`),
	CONSTRAINT `student_annual_outcome_unique` UNIQUE(`studentId`,`schoolYear`)
);
--> statement-breakpoint
CREATE TABLE `teacher_assignments` (
	`id` varchar(36) NOT NULL,
	`teacherEmail` varchar(320) NOT NULL,
	`classId` varchar(36) NOT NULL,
	`subject` varchar(160) NOT NULL,
	`assignedByEmail` varchar(320) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `teacher_assignments_id` PRIMARY KEY(`id`),
	CONSTRAINT `teacher_assignment_unique` UNIQUE(`teacherEmail`,`classId`,`subject`)
);
--> statement-breakpoint
ALTER TABLE `grades` ADD `maxScore` int DEFAULT 100 NOT NULL;--> statement-breakpoint
ALTER TABLE `student_annual_outcomes` ADD CONSTRAINT `student_annual_outcomes_studentId_students_id_fk` FOREIGN KEY (`studentId`) REFERENCES `students`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `teacher_assignments` ADD CONSTRAINT `teacher_assignments_classId_school_classes_id_fk` FOREIGN KEY (`classId`) REFERENCES `school_classes`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `teacher_assignments_email_idx` ON `teacher_assignments` (`teacherEmail`);--> statement-breakpoint
CREATE INDEX `teacher_assignments_class_idx` ON `teacher_assignments` (`classId`);