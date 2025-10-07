<?php
namespace App\Models;

use App\Config\Database;
use PDO;
use PDOException;
use Exception;

class Role {
    private PDO $conn;
    private string $table = "roles";

    public function __construct() {
        try {
            $db = new Database();
            $this->conn = $db->getConnection();
        } catch (Exception $e) {
            error_log("Database connection failed: " . $e->getMessage());
            throw new Exception("Database connection error");
        }
    }

    /**
     * Fetch all roles from the roles table
     *
     * @return array
     */
    public function getAll(): array {
        try {
            $stmt = $this->conn->prepare("SELECT * FROM {$this->table} ORDER BY name ASC");
            $stmt->execute();
            return $stmt->fetchAll(PDO::FETCH_ASSOC);
        } catch (PDOException $e) {
            error_log("getAll roles failed: " . $e->getMessage());
            return [];
        }
    }
}
