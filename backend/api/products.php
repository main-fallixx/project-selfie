<?php
require '../includes/db.php';
require '../includes/auth.php';
require '../includes/cors.php';
header('Content-Type: application/json');

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $stmt = $pdo->query('SELECT * FROM products ORDER BY sort_order, title');
    echo json_encode($stmt->fetchAll());
    exit;
}

// Everything below requires admin login
requireAdmin();

if ($method === 'POST') {
    $d = json_decode(file_get_contents('php://input'), true);
    $stmt = $pdo->prepare('INSERT INTO products (id, title, category, description, image_path, badge, focal_point, space_required, running_time, service_note, power_needed)
        VALUES (?,?,?,?,?,?,?,?,?,?,?)');
    $stmt->execute([
        $d['id'], $d['title'], $d['category'], $d['description'], $d['image_path'],
        $d['badge'], $d['focal_point'] ?? 'center', $d['space_required'], $d['running_time'] ?? '3 to 4 hours',
        $d['service_note'], $d['power_needed'] ? 1 : 0,
    ]);
    echo json_encode(['success' => true]);
}

if ($method === 'PUT') {
    $d = json_decode(file_get_contents('php://input'), true);
    $stmt = $pdo->prepare('UPDATE products SET title=?, category=?, description=?, image_path=?, badge=?, focal_point=?, space_required=?, running_time=?, service_note=?, power_needed=? WHERE id=?');
    $stmt->execute([
        $d['title'], $d['category'], $d['description'], $d['image_path'], $d['badge'],
        $d['focal_point'], $d['space_required'], $d['running_time'], $d['service_note'],
        $d['power_needed'] ? 1 : 0, $d['id'],
    ]);
    echo json_encode(['success' => true]);
}

if ($method === 'DELETE') {
    $id = $_GET['id'] ?? '';
    $stmt = $pdo->prepare('DELETE FROM products WHERE id = ?');
    $stmt->execute([$id]);
    echo json_encode(['success' => true]);
}
