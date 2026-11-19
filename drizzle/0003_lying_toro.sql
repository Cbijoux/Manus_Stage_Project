CREATE TABLE `parent_feedback` (
	`id` varchar(36) NOT NULL,
	`parentEmail` varchar(320) NOT NULL,
	`body` text NOT NULL,
	`status` enum('submitted','reviewed') NOT NULL DEFAULT 'submitted',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`reviewedByEmail` varchar(320),
	`reviewedAt` timestamp,
	CONSTRAINT `parent_feedback_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `school_gallery` (
	`id` varchar(36) NOT NULL,
	`title` varchar(160) NOT NULL,
	`caption` text NOT NULL,
	`imageKey` varchar(512) NOT NULL,
	`consentConfirmed` boolean NOT NULL DEFAULT false,
	`consentConfirmedByEmail` varchar(320) NOT NULL,
	`consentConfirmedAt` timestamp NOT NULL DEFAULT (now()),
	`status` enum('pending','approved','hidden') NOT NULL DEFAULT 'pending',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`approvedByEmail` varchar(320),
	`approvedAt` timestamp,
	CONSTRAINT `school_gallery_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE INDEX `parent_feedback_parent_status_idx` ON `parent_feedback` (`parentEmail`,`status`,`createdAt`);--> statement-breakpoint
CREATE INDEX `school_gallery_visibility_idx` ON `school_gallery` (`status`,`consentConfirmed`,`createdAt`);
