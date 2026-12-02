CREATE TABLE `attendance` (
	`id` varchar(36) NOT NULL,
	`studentId` varchar(36) NOT NULL,
	`date` varchar(10) NOT NULL,
	`status` enum('Prezante','An reta','Absans','Eskize') NOT NULL,
	CONSTRAINT `attendance_id` PRIMARY KEY(`id`),
	CONSTRAINT `attendance_student_date_unique` UNIQUE(`studentId`,`date`)
);
--> statement-breakpoint
CREATE TABLE `departments` (
	`id` varchar(36) NOT NULL,
	`name` varchar(160) NOT NULL,
	`head` varchar(200) NOT NULL DEFAULT '',
	CONSTRAINT `departments_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `grades` (
	`id` varchar(36) NOT NULL,
	`studentId` varchar(36) NOT NULL,
	`subject` varchar(160) NOT NULL,
	`score` int NOT NULL,
	`term` varchar(120) NOT NULL,
	`date` varchar(10) NOT NULL,
	CONSTRAINT `grades_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `payments` (
	`id` varchar(36) NOT NULL,
	`studentId` varchar(36) NOT NULL,
	`amount` int NOT NULL,
	`paidOn` varchar(10) NOT NULL,
	`method` varchar(100) NOT NULL,
	`reference` varchar(160) NOT NULL DEFAULT '',
	CONSTRAINT `payments_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `school_classes` (
	`id` varchar(36) NOT NULL,
	`name` varchar(160) NOT NULL,
	`departmentId` varchar(36) NOT NULL,
	`teacher` varchar(200) NOT NULL DEFAULT '',
	`room` varchar(120) NOT NULL DEFAULT '',
	CONSTRAINT `school_classes_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `school_staff` (
	`id` varchar(36) NOT NULL,
	`name` varchar(200) NOT NULL,
	`title` varchar(160) NOT NULL,
	`email` varchar(320) NOT NULL DEFAULT '',
	`phone` varchar(48) NOT NULL DEFAULT '',
	`department` varchar(160) NOT NULL DEFAULT '',
	CONSTRAINT `school_staff_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `students` (
	`id` varchar(36) NOT NULL,
	`name` varchar(200) NOT NULL,
	`email` varchar(320),
	`phone` varchar(48) NOT NULL DEFAULT '',
	`guardian` varchar(200) NOT NULL DEFAULT '',
	`guardianEmail` varchar(320),
	`dateOfBirth` varchar(10),
	`gender` enum('female','male','unspecified') NOT NULL DEFAULT 'unspecified',
	`classId` varchar(36) NOT NULL,
	`departmentId` varchar(36) NOT NULL,
	`enrolledOn` varchar(10) NOT NULL,
	`totalFee` int NOT NULL DEFAULT 0,
	CONSTRAINT `students_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `attendance` ADD CONSTRAINT `attendance_studentId_students_id_fk` FOREIGN KEY (`studentId`) REFERENCES `students`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `grades` ADD CONSTRAINT `grades_studentId_students_id_fk` FOREIGN KEY (`studentId`) REFERENCES `students`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `payments` ADD CONSTRAINT `payments_studentId_students_id_fk` FOREIGN KEY (`studentId`) REFERENCES `students`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `school_classes` ADD CONSTRAINT `school_classes_departmentId_departments_id_fk` FOREIGN KEY (`departmentId`) REFERENCES `departments`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `students` ADD CONSTRAINT `students_classId_school_classes_id_fk` FOREIGN KEY (`classId`) REFERENCES `school_classes`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `students` ADD CONSTRAINT `students_departmentId_departments_id_fk` FOREIGN KEY (`departmentId`) REFERENCES `departments`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `grades_student_idx` ON `grades` (`studentId`);--> statement-breakpoint
CREATE INDEX `payments_student_idx` ON `payments` (`studentId`);--> statement-breakpoint
CREATE INDEX `school_classes_department_idx` ON `school_classes` (`departmentId`);--> statement-breakpoint
CREATE INDEX `students_email_idx` ON `students` (`email`);--> statement-breakpoint
CREATE INDEX `students_guardian_email_idx` ON `students` (`guardianEmail`);--> statement-breakpoint
CREATE INDEX `students_class_idx` ON `students` (`classId`);--> statement-breakpoint
CREATE INDEX `students_department_idx` ON `students` (`departmentId`);--> statement-breakpoint
INSERT IGNORE INTO `departments` (`id`, `name`, `head`) VALUES
	('00000000-0000-4000-8000-000000000101', 'Kindergarten', ''),
	('00000000-0000-4000-8000-000000000102', 'Fondamental', ''),
	('00000000-0000-4000-8000-000000000103', 'Secondaire', '');--> statement-breakpoint
INSERT IGNORE INTO `school_classes` (`id`, `name`, `departmentId`, `teacher`, `room`) VALUES
	('00000000-0000-4000-8000-000000000001', 'Kindergarten', '00000000-0000-4000-8000-000000000101', '', ''),
	('00000000-0000-4000-8000-000000000002', '1re AF', '00000000-0000-4000-8000-000000000102', '', ''),
	('00000000-0000-4000-8000-000000000003', '2e AF', '00000000-0000-4000-8000-000000000102', '', ''),
	('00000000-0000-4000-8000-000000000004', '3e AF', '00000000-0000-4000-8000-000000000102', '', ''),
	('00000000-0000-4000-8000-000000000005', '4e AF', '00000000-0000-4000-8000-000000000102', '', ''),
	('00000000-0000-4000-8000-000000000006', '5e AF', '00000000-0000-4000-8000-000000000102', '', ''),
	('00000000-0000-4000-8000-000000000007', '6e AF', '00000000-0000-4000-8000-000000000102', '', ''),
	('00000000-0000-4000-8000-000000000008', '7e AF', '00000000-0000-4000-8000-000000000102', '', ''),
	('00000000-0000-4000-8000-000000000009', '8e AF', '00000000-0000-4000-8000-000000000102', '', ''),
	('00000000-0000-4000-8000-000000000010', '9e AF', '00000000-0000-4000-8000-000000000102', '', ''),
	('00000000-0000-4000-8000-000000000011', 'NS1', '00000000-0000-4000-8000-000000000103', '', ''),
	('00000000-0000-4000-8000-000000000012', 'NS2', '00000000-0000-4000-8000-000000000103', '', ''),
	('00000000-0000-4000-8000-000000000013', 'NS3', '00000000-0000-4000-8000-000000000103', '', ''),
	('00000000-0000-4000-8000-000000000014', 'NS4', '00000000-0000-4000-8000-000000000103', '', '');--> statement-breakpoint
INSERT IGNORE INTO `school_staff` (`id`, `name`, `title`, `email`, `phone`, `department`) VALUES
	('00000000-0000-4000-8000-000000000201', 'BIJOUX Roosevelt', 'Direktè', 'bijouxroosevelt0@gmail.com', '+50936278271 / 32170837', ''),
	('00000000-0000-4000-8000-000000000202', 'Jonas BEAUZILE', 'Administratè lekòl', '', '', '');
