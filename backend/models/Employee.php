<?php
namespace App\Models;

require_once __DIR__ . '/../config/Database.php';

use App\Config\Database;
use PDO;
use PDOException;
use Exception;

class Employee {
    private $conn;
    private $table = "employees";

    public function __construct() {
        try {
            $database = new Database();
            $this->conn = $database->getConnection();
        } catch (PDOException $e) {
            error_log("Database connection failed: " . $e->getMessage());
            throw new Exception("Database connection failed");
        }
    }

    public function getAll($limit, $offset, $search = '', $sortBy = '', $sortOrder = '', $role = '') {
        try {
            $query = "SELECT e.id, e.name, e.email, e.age, e.gender, r.name AS role 
                    FROM {$this->table} e
                    LEFT JOIN roles r ON e.role_id = r.id";
            $params = [];

            // Search filter
            if (!empty($search)) {
                $query .= " WHERE e.name LIKE :search OR e.email LIKE :search OR r.name LIKE :search";
                $params[':search'] = "%$search%";
            }

            // Role filter
            if (!empty($role)) {
                $query .= empty($params) ? " WHERE" : " AND";
                $query .= " r.id = :role";
                $params[':role'] = $role;
            }

            // Sorting
            if (!empty($sortBy)) {
                $allowedSort = ['id', 'name', 'email', 'role', 'age', 'gender'];
                if (in_array($sortBy, $allowedSort)) {
                    $query .= " ORDER BY $sortBy " . (strtolower($sortOrder) === "desc" ? "DESC" : "ASC");
                }
            } else {
                $query .= " ORDER BY e.id DESC";
            }

            $query .= " LIMIT :limit OFFSET :offset";

            $stmt = $this->conn->prepare($query);

            foreach ($params as $key => $value) {
                $stmt->bindValue($key, $value, is_int($value) ? PDO::PARAM_INT : PDO::PARAM_STR);
            }
            $stmt->bindValue(":limit", $limit, PDO::PARAM_INT);
            $stmt->bindValue(":offset", $offset, PDO::PARAM_INT);

            $stmt->execute();
            $data = $stmt->fetchAll(PDO::FETCH_ASSOC);

            // Count total
            $countQuery = "SELECT COUNT(*) as total FROM {$this->table} e
                        LEFT JOIN roles r ON e.role_id = r.id";
            if (!empty($search) || !empty($role)) {
                $countQuery .= " WHERE";
                $conditions = [];
                if (!empty($search)) {
                    $conditions[] = " e.name LIKE :search OR e.email LIKE :search OR r.name LIKE :search";
                }
                if (!empty($role)) {
                    $conditions[] = " r.id = :role";
                }
                $countQuery .= implode(" AND", $conditions);
            }

            $countStmt = $this->conn->prepare($countQuery);
            if (!empty($search)) {
                $countStmt->bindValue(":search", "%$search%", PDO::PARAM_STR);
            }
            if (!empty($role)) {
                $countStmt->bindValue(":role", $role, PDO::PARAM_INT);
            }
            $countStmt->execute();
            $total = $countStmt->fetch(PDO::FETCH_ASSOC)['total'];

            return [
                'data' => $data,
                'total' => (int)$total
            ];
        } catch (PDOException $e) {
            error_log("getAll failed: " . $e->getMessage());
            return ['data' => [], 'total' => 0];
        }
    }


    public function countAll() {
        try {
            $stmt = $this->conn->query("SELECT COUNT(*) as total FROM {$this->table}");
            $row = $stmt->fetch(PDO::FETCH_ASSOC);
            return $row['total'];
        } catch (PDOException $e) {
            error_log("countAll failed: " . $e->getMessage());
            return 0;
        }
    }

    public function create($data) {
        try {
            $stmt = $this->conn->prepare("INSERT INTO {$this->table} (name, email, role_id, gender, age) VALUES (:name, :email, :role_id, :gender, :age)");
            
            $stmt->bindParam(":name", $data['name']);
            $stmt->bindParam(":email", $data['email']);
            $stmt->bindParam(":role_id", $data['role']);
            $stmt->bindParam(":gender", $data['gender']);
            $stmt->bindParam(":age", $data['age']);

            if ($stmt->execute()) {
                return [
                    "id" => $this->conn->lastInsertId(),
                    "name" => $data['name'],
                    "email" => $data['email'],
                    "gender" => $data['gender'],
                    "age" => $data['age'],
                    "role" => $data['role']
                ];
            }
            return false;
        } catch (PDOException $e) {
            error_log("Create employee failed: " . $e->getMessage());
            return false;
        }
    }


    public function update($data) {
        try {
            $sql = "UPDATE employees 
                    SET name = :name, email = :email, role_id = :role, gender = :gender, age = :age 
                    WHERE id = :id";
            $stmt = $this->conn->prepare($sql);
            
            $stmt->bindParam(':name', $data['name']);
            $stmt->bindParam(':email', $data['email']);
            $stmt->bindParam(':role', $data['role']);
            $stmt->bindParam(':gender', $data['gender']);
            $stmt->bindParam(':age', $data['age']);
            $stmt->bindParam(':id', $data['id'], PDO::PARAM_INT);

            if ($stmt->execute()) {
                $sql2 = "SELECT e.id, e.name, e.email, e.gender, e.age, r.name as role
                        FROM employees e
                        LEFT JOIN roles r ON e.role_id = r.id
                        WHERE e.id = :id";
                $stmt2 = $this->conn->prepare($sql2);
                $stmt2->bindParam(':id', $data['id'], PDO::PARAM_INT);
                $stmt2->execute();
                return $stmt2->fetch(PDO::FETCH_ASSOC);
            }
            return false;
        } catch (PDOException $e) {
            error_log("Update employee failed: " . $e->getMessage());
            return false;
        }
    }

    public function delete($id) {
        try {
            $sql = "DELETE FROM employees WHERE id = :id";
            $stmt = $this->conn->prepare($sql);
            $stmt->bindParam(':id', $id, PDO::PARAM_INT);
            return $stmt->execute();
        } catch (PDOException $e) {
            error_log("Delete employee failed: " . $e->getMessage());
            return false;
        }
    }

}