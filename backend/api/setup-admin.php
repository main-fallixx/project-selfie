<?php
require '../includes/db.php';
require '../includes/cors.php';
header('Content-Type: application/json');

// This endpoint works only before the first account exists.
// Once an admin is created it is permanently disabled.
if ((int)$pdo->query('SELECT COUNT(*) FROM admins')->fetchColumn() > 0) {
    http_response_code(403);
    die(json_encode(['error' => 'An administrator already exists. Sign in instead.']));
}

$input = json_decode(file_get_contents('php://input'), true) ?: [];
$username = trim($input['username'] ?? '');
$password = $input['password'] ?? '';
if ($username === '' || strlen($password) < 10) {
    http_response_code(422);
    die(json_encode(['error' => 'Enter an admin username and a password with at least 10 characters.']));
}

$stmt = $pdo->prepare('INSERT INTO admins (username, password_hash) VALUES (?, ?)');
$stmt->execute([$username, password_hash($password, PASSWORD_DEFAULT)]);
echo json_encode(['success' => true]);
