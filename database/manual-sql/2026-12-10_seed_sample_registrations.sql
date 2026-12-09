-- Memasukkan tiga contoh pendaftaran untuk pratinjau halaman admin.
-- Prasyarat: tabel trainings sudah diisi seed program dan tabel registrations sudah dibuat.
-- Aman dijalankan ulang: ID tetap mencegah baris contoh yang sama dimasukkan lebih dari sekali.
-- Alamat example.com dan nomor 000... adalah data fiktif; bukan kontak pendaftar nyata.

INSERT IGNORE INTO `registrations` (
    `id`, `source`, `training_title`, `applicant_name`, `pic_position`,
    `company_name`, `email`, `phone`, `participants`, `method`, `city_location`,
    `preferred_date`, `notes`, `status`, `status_email_sent_at`, `created_at`, `updated_at`
)
SELECT
    '00000000-0000-4000-8000-000000000001',
    'Detail Pelatihan',
    `training`.`title`,
    'Peserta Contoh 01',
    'Koordinator K3',
    'Perusahaan Contoh 01',
    'peserta01@example.com',
    '0000000001',
    2,
    `training`.`method`,
    `training`.`location`,
    NULL,
    'Data contoh untuk pratinjau admin; bukan pendaftaran nyata.',
    'Menunggu',
    NULL,
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
FROM `trainings` AS `training`
WHERE `training`.`slug` = 'pembinaan-dan-sertifikasi-tkbt-tingkat-2-kemnaker-ri'
LIMIT 1;

INSERT IGNORE INTO `registrations` (
    `id`, `source`, `training_title`, `applicant_name`, `pic_position`,
    `company_name`, `email`, `phone`, `participants`, `method`, `city_location`,
    `preferred_date`, `notes`, `status`, `status_email_sent_at`, `created_at`, `updated_at`
)
SELECT
    '00000000-0000-4000-8000-000000000002',
    'Detail Pelatihan',
    `training`.`title`,
    'Peserta Contoh 02',
    'Staf HSE',
    'Perusahaan Contoh 02',
    'peserta02@example.com',
    '0000000002',
    1,
    `training`.`method`,
    `training`.`location`,
    NULL,
    'Data contoh untuk pratinjau admin; bukan pendaftaran nyata.',
    'Menunggu',
    NULL,
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
FROM `trainings` AS `training`
WHERE `training`.`slug` = 'pembinaan-calon-ahli-k3-umum-kemnaker-ri'
LIMIT 1;

INSERT IGNORE INTO `registrations` (
    `id`, `source`, `training_title`, `applicant_name`, `pic_position`,
    `company_name`, `email`, `phone`, `participants`, `method`, `city_location`,
    `preferred_date`, `notes`, `status`, `status_email_sent_at`, `created_at`, `updated_at`
)
SELECT
    '00000000-0000-4000-8000-000000000003',
    'Detail Pelatihan',
    `training`.`title`,
    'Peserta Contoh 03',
    'Petugas P3K',
    'Perusahaan Contoh 03',
    'peserta03@example.com',
    '0000000003',
    3,
    `training`.`method`,
    `training`.`location`,
    NULL,
    'Data contoh untuk pratinjau admin; bukan pendaftaran nyata.',
    'Menunggu',
    NULL,
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
FROM `trainings` AS `training`
WHERE `training`.`slug` = 'sertifikasi-petugas-p3k-di-tempat-kerja-kemnaker-ri'
LIMIT 1;
