<?php
namespace App\Models;

use App\Config\Database;
use PDO;
use PDOException;
use Exception;

class User {
    private PDO $conn;
    private string $table = "users";

    public function __construct() {
        try {
            $db = new Database();
            $this->conn = $db->getConnection();
        } catch (PDOException $e) {
            error_log("Database connection failed: " . $e->getMessage());
            throw new Exception("Database connection error");
        }
    }

    // Get user by ID
    public function getById(int $id): ?array {
        try {
            $stmt = $this->conn->prepare("SELECT id, name, email, mobile FROM {$this->table} WHERE id = :id LIMIT 1");
            $stmt->bindValue(":id", $id, PDO::PARAM_INT);
            $stmt->execute();
            $user = $stmt->fetch(PDO::FETCH_ASSOC);
            return $user ?: null;
        } catch (PDOException $e) {
            error_log("getById failed: " . $e->getMessage());
            return null;
        }
    }

    // Update user info
    public function update(int $id, string $name, string $email, string $mobile): bool {
        try {
            $stmt = $this->conn->prepare("
                UPDATE {$this->table} 
                SET name = :name, email = :email, mobile = :mobile 
                WHERE id = :id
            ");
            $stmt->bindValue(":name", $name);
            $stmt->bindValue(":email", $email);
            $stmt->bindValue(":mobile", $mobile);
            $stmt->bindValue(":id", $id, PDO::PARAM_INT);
            return $stmt->execute();
        } catch (PDOException $e) {
            error_log("update failed: " . $e->getMessage());
            return false;
        }
    }

    // Get user by email
    public function getByEmail(string $email): ?array {
        try {
            $stmt = $this->conn->prepare("SELECT * FROM {$this->table} WHERE email = :email LIMIT 1");
            $stmt->bindValue(":email", $email);
            $stmt->execute();
            $user = $stmt->fetch(PDO::FETCH_ASSOC);
            return $user ?: null;
        } catch (PDOException $e) {
            error_log("getByEmail failed: " . $e->getMessage());
            return null;
        }
    }

    // Get user by mobile number
    public function getByNumber(string $mobile): ?array {
        try {
            $stmt = $this->conn->prepare("SELECT * FROM {$this->table} WHERE mobile = :mobile LIMIT 1");
            $stmt->bindValue(":mobile", $mobile);
            $stmt->execute();
            $user = $stmt->fetch(PDO::FETCH_ASSOC);
            return $user ?: null;
        } catch (PDOException $e) {
            error_log("getByNumber failed: " . $e->getMessage());
            return null;
        }
    }

    // Create new user
    public function create(string $name, string $email, string $password, string $mobile): bool {
        try {
            $hashedPassword = password_hash($password, PASSWORD_DEFAULT);

            $stmt = $this->conn->prepare("
                INSERT INTO {$this->table} (name, email, password, mobile) 
                VALUES (:name, :email, :password, :mobile)
            ");
            $stmt->bindValue(":name", $name);
            $stmt->bindValue(":email", $email);
            $stmt->bindValue(":password", $hashedPassword);
            $stmt->bindValue(":mobile", $mobile);

            return $stmt->execute();
        } catch (PDOException $e) {
            error_log("create failed: " . $e->getMessage());
            return false;
        }
    }
}
