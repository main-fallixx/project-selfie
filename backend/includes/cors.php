<?php
$localConfigPath = __DIR__ . '/../config/local.php';
$localConfig = is_file($localConfigPath) ? require $localConfigPath : [];
$origin = $localConfig['frontend_origin'] ?? getenv('FRONTEND_ORIGIN');
if ($origin) {
    header("Access-Control-Allow-Origin: $origin");
    header('Vary: Origin');
    header('Access-Control-Allow-Credentials: true');
}
header('Access-Control-Allow-Headers: Content-Type');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}
