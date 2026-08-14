<?php
require '../includes/db.php';
require '../includes/auth.php';
require '../includes/cors.php';
header('Content-Type: application/json');

$input = json_decode(file_get_contents('php://input'), true);
$adminCount = (int)$pdo->query('SELECT COUNT(*) FROM admins')->fetchColumn();
if ($adminCount === 0) {
    http_response_code(428);
    die(json_encode(['error' => 'No administrator has been configured yet. Create the first admin account.']));
}
$stmt = $pdo->prepare('SELECT * FROM admins WHERE username = ?');
$stmt->execute([$input['username'] ?? '']);
$admin = $stmt->fetch();

if ($admin && password_verify($input['password'] ?? '', $admin['password_hash'])) {
    $_SESSION['admin_id'] = $admin['id'];
    echo json_encode(['success' => true, 'admin' => ['id' => $admin['id'], 'name' => $admin['username'], 'email' => $admin['username'], 'isOwner' => true]]);
} else {
    http_response_code(401);
    echo json_encode(['error' => 'Invalid credentials']);
}
