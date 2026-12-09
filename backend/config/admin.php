<?php

return [
    'email' => strtolower((string) env('ADMIN_EMAIL', '')),
    'password_hash' => (string) env('ADMIN_PASSWORD_HASH', ''),
    'name' => env('ADMIN_NAME', 'Administrator Fresh Consultant'),
];
