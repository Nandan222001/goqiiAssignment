<?php
require_once __DIR__ . "/../config/database.php";

class Role {
    private $conn;
    private $table = "roles";

    public function __construct() {
        $database = new Database();
        $this->conn = $database->getConnection();
    }

    // Fetch all roles
    public function getAll() {
        try {
            $stmt = $this->conn->query("SELECT * FROM {$this->table} ORDER BY name ASC");
            $roles = $stmt->fetchAll(PDO::FETCH_ASSOC);
            return $roles;
        } catch (PDOException $e) {
            return [];
        }
    }
}
?>
