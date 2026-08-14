<?php
// Production credentials belong in server-only settings, never in Git.
$localConfigPath = __DIR__ . '/../config/local.php';
$localConfig = is_file($localConfigPath) ? require $localConfigPath : [];

$host = $localConfig['db_host'] ?? (getenv('DB_HOST') ?: 'localhost');
$dbname = $localConfig['db_name'] ?? getenv('DB_NAME');
$user = $localConfig['db_user'] ?? getenv('DB_USER');
$pass = $localConfig['db_password'] ?? getenv('DB_PASSWORD');

if (!$dbname || !$user || $pass === false) {
    http_response_code(500);
    die(json_encode(['error' => 'Database configuration is incomplete']));
}

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $user, $pass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    die(json_encode(['error' => 'Database connection failed']));
}
