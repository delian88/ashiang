<?php
declare(strict_types=1);

// Router script for PHP's built-in development server:
// php -S 127.0.0.1:8000 router.php
$path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
$fullPath = __DIR__ . $path;

if ($path !== '/' && is_file($fullPath)) {
    return false;
}

require __DIR__ . '/index.php';
