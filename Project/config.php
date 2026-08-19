<?php
$host = 'sql306.infinityfree.com';
$user = 'if0_39136580';
$pass = 'Vortex12q0';  // <--- Replace this!
$db   = 'if0_39136580_vortexsql';

$conn = new mysqli($host, $user, $pass, $db);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>
