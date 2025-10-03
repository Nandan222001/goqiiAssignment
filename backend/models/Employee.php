<?php
require_once __DIR__ . "/../config/database.php";

class Employee {
    private $conn;
    private $table = "employees";

    public function __construct() {
        $database = new Database();
        $this->conn = $database->getConnection();
    }

    public function getAll($limit, $offset, $search = '', $sortBy = '', $sortOrder = '', $role = '') {
        $query = "SELECT e.id, e.name, e.email, r.name AS role 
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
            $allowedSort = ['id', 'name', 'email', 'role'];
            if (in_array($sortBy, $allowedSort)) {
                $query .= " ORDER BY $sortBy " . (strtolower($sortOrder) === "desc" ? "DESC" : "ASC");
            }
        } else {
            $query .= " ORDER BY e.id ASC";
        }

        // Limit and offset
        $query .= " LIMIT :limit OFFSET :offset";

        $stmt = $this->conn->prepare($query);

        // Bind params
        foreach ($params as $key => $value) {
            $stmt->bindValue($key, $value, is_int($value) ? PDO::PARAM_INT : PDO::PARAM_STR);
        }
        $stmt->bindValue(":limit", $limit, PDO::PARAM_INT);
        $stmt->bindValue(":offset", $offset, PDO::PARAM_INT);

        $stmt->execute();
        $data = $stmt->fetchAll(PDO::FETCH_ASSOC);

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
    }


    public function countAll() {
        $stmt = $this->conn->query("SELECT COUNT(*) as total FROM {$this->table}");
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        return $row['total'];
    }

    public function create($data) {
    $stmt = $this->conn->prepare("INSERT INTO {$this->table} (name, email, role_id) VALUES (:name, :email, :role_id)");
    $stmt->bindParam(":name", $data['name']);
    $stmt->bindParam(":email", $data['email']);
    $stmt->bindParam(":role_id", $data['role']);

    if ($stmt->execute()) {
        return [
            "id" => $this->conn->lastInsertId(),
            "name" => $data['name'],
            "email" => $data['email'],
            "role" => $data['role']
        ];
    }
    return false;
}

}
