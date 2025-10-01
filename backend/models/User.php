<?php
require_once __DIR__ . "/../config/database.php";

class User {
    private $conn;
    private $table = "users";

    public function __construct() {
        $database = new Database();
        $this->conn = $database->getConnection();
    }

    public function getById($id) {
        $stmt = $this->conn->prepare("SELECT id, name, email, mobile FROM {$this->table} WHERE id = :id LIMIT 1");
        $stmt->bindParam(":id", $id);
        $stmt->execute();
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    // Update user info
    public function update($id, $name, $email, $mobile) {
        $stmt = $this->conn->prepare("
            UPDATE {$this->table} 
            SET name = :name, email = :email, mobile = :mobile 
            WHERE id = :id
        ");
        $stmt->bindParam(":name", $name);
        $stmt->bindParam(":email", $email);
        $stmt->bindParam(":mobile", $mobile);
        $stmt->bindParam(":id", $id);
        return $stmt->execute();
    }
    
    // Get user by email
    public function getByEmail($email) {
        $stmt = $this->conn->prepare("SELECT * FROM {$this->table} WHERE email = :email LIMIT 1");
        $stmt->bindParam(":email", $email);
        $stmt->execute();
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    public function getByNumber($mobile_number) {
        $stmt = $this->conn->prepare("SELECT * FROM {$this->table} WHERE mobile = :mobile LIMIT 1");
        $stmt->bindParam(":mobile", $mobile_number, PDO::PARAM_STR); // ✅ match placeholder
        $stmt->execute();
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }


    public function create($name, $email, $password, $mobile) {

        $hashedPassword = password_hash($password, PASSWORD_DEFAULT);
        $stmt = $this->conn->prepare("
            INSERT INTO {$this->table} (name, email, password, mobile) 
            VALUES (:name, :email, :password, :mobile)
        ");
        $stmt->bindParam(":name", $name);
        $stmt->bindParam(":email", $email);
        $stmt->bindParam(":password", $hashedPassword);
        $stmt->bindParam(":mobile", $mobile);
        return $stmt->execute();
    }
}
