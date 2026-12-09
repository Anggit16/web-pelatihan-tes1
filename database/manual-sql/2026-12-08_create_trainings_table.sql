-- Skema penyimpanan katalog pelatihan Fresh Consultant.
-- Jalankan manual pada MySQL/MariaDB Laragon setelah memilih database project.
-- Tidak dijalankan otomatis oleh aplikasi dan bukan file migration.

CREATE TABLE IF NOT EXISTS `trainings` (
    `id` CHAR(36) NOT NULL,
    `slug` VARCHAR(191) NOT NULL,
    `title` VARCHAR(255) NOT NULL,
    `short_title` VARCHAR(191) NOT NULL,
    `type` VARCHAR(32) NOT NULL,
    `type_label` VARCHAR(100) NOT NULL,
    `category` VARCHAR(191) NOT NULL,
    `certification` VARCHAR(191) NOT NULL,
    `method` VARCHAR(100) NOT NULL,
    `location` VARCHAR(191) NOT NULL,
    `date_range` VARCHAR(191) NOT NULL,
    `duration` VARCHAR(100) NOT NULL,
    `price` VARCHAR(100) NOT NULL,
    `quota` VARCHAR(100) NOT NULL,
    `image` VARCHAR(1000) NOT NULL,
    `summary` TEXT NOT NULL,
    `description` JSON NOT NULL,
    `modules` JSON NOT NULL,
    `requirements` JSON NOT NULL,
    `facilities` JSON NOT NULL,
    `training_methods` JSON NOT NULL,
    `schedules` JSON NOT NULL,
    `created_at` TIMESTAMP NULL,
    `updated_at` TIMESTAMP NULL,
    PRIMARY KEY (`id`),
    UNIQUE KEY `trainings_slug_unique` (`slug`),
    KEY `trainings_type_index` (`type`),
    KEY `trainings_category_index` (`category`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
