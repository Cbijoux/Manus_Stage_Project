CREATE TABLE `admission_applications` (
	`id` varchar(36) NOT NULL,
	`studentName` varchar(200) NOT NULL,
	`requestedClass` varchar(24) NOT NULL,
	`guardianName` varchar(200) NOT NULL,
	`guardianEmail` varchar(320) NOT NULL,
	`guardianPhone` varchar(48) NOT NULL,
	`privacyAcknowledgedAt` timestamp NOT NULL,
	`status` enum('pending','approved','rejected') NOT NULL DEFAULT 'pending',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`reviewedByEmail` varchar(320),
	`reviewedAt` timestamp,
	CONSTRAINT `admission_applications_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE INDEX `admission_applications_guardian_created_idx` ON `admission_applications` (`guardianEmail`,`createdAt`);--> statement-breakpoint
CREATE INDEX `admission_applications_status_created_idx` ON `admission_applications` (`status`,`createdAt`);