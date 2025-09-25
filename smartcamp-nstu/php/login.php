<?php
// Login endpoint disabled: no backend/database used in this project.
http_response_code(410); // Gone
header('Content-Type: application/json');
echo json_encode(['success' => false, 'message' => 'Login endpoint disabled. Frontend-only mode.']);
exit;
?>