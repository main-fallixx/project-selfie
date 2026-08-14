<?php
require '../includes/auth.php';
require '../includes/cors.php';
requireAdmin();
header('Content-Type: application/json');

$localConfigPath = __DIR__ . '/../config/local.php';
$localConfig = is_file($localConfigPath) ? require $localConfigPath : [];

$folder = $_POST['folder'] ?? 'products'; // products | gallery | blog | logos | videos
$allowed = ['products', 'gallery', 'blog', 'logos', 'videos'];
if (!in_array($folder, $allowed)) { http_response_code(400); die(json_encode(['error' => 'Invalid folder'])); }

if (empty($_FILES['file']['tmp_name'])) {
    http_response_code(422);
    die(json_encode(['error' => 'No file received']));
}

$targetDir = __DIR__ . "/../uploads/$folder/";
if (!is_dir($targetDir) && !mkdir($targetDir, 0755, true)) {
    http_response_code(500);
    die(json_encode(['error' => 'Upload directory is unavailable']));
}
$filename = uniqid() . '_' . basename($_FILES['file']['name']);
$targetPath = $targetDir . $filename;

if (move_uploaded_file($_FILES['file']['tmp_name'], $targetPath)) {
    $uploadBaseUrl = rtrim($localConfig['upload_base_url'] ?? (getenv('UPLOAD_BASE_URL') ?: '/uploads'), '/');
    echo json_encode(['success' => true, 'path' => "$uploadBaseUrl/$folder/$filename"]);
} else {
    http_response_code(500);
    echo json_encode(['error' => 'Upload failed']);
}
