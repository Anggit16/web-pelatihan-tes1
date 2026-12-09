-- Penyimpanan pendaftaran dari website publik dan input manual admin.
-- Jalankan manual pada database fresh_consultant setelah dipilih.
-- File ini bukan migration dan tidak dijalankan otomatis oleh Laravel.

CREATE TABLE IF NOT EXISTS `registrations` (
    `id` CHAR(36) NOT NULL,
    `source` VARCHAR(100) NOT NULL,
    `training_title` VARCHAR(255) NOT NULL,
    `applicant_name` VARCHAR(191) NOT NULL,
    `pic_position` VARCHAR(191) NULL,
    `company_name` VARCHAR(191) NOT NULL,
    `email` VARCHAR(254) NOT NULL,
    `phone` VARCHAR(40) NOT NULL,
    `participants` SMALLINT UNSIGNED NOT NULL,
    `method` VARCHAR(100) NOT NULL,
    `city_location` VARCHAR(191) NOT NULL,
    `preferred_date` VARCHAR(191) NULL,
    `notes` TEXT NULL,
    `status` VARCHAR(32) NOT NULL DEFAULT 'Menunggu',
    `status_email_sent_at` TIMESTAMP NULL,
    `created_at` TIMESTAMP NULL,
    `updated_at` TIMESTAMP NULL,
    PRIMARY KEY (`id`),
    KEY `registrations_status_created_at_index` (`status`, `created_at`),
    KEY `registrations_email_index` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
