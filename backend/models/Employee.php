<?php
require_once __DIR__ . "/../config/database.php";

class Employee {
    private $conn;
    private $table = "employees";

    public function __construct() {
        $database = new Database();
        $this->conn = $database->getConnection();
    }

    public function getAll($limit, $offset, $search = '') {
    $query = "SELECT * FROM {$this->table}";
    $params = [];

    if (!empty($search)) {
        $query .= " WHERE name LIKE :search OR email LIKE :search OR role LIKE :search";
        $params[':search'] = "%$search%";
    }

    $query .= " LIMIT :limit OFFSET :offset";

    $stmt = $this->conn->prepare($query);

    foreach ($params as $key => $value) {
        $stmt->bindValue($key, $value, PDO::PARAM_STR);
    }
    $stmt->bindValue(":limit", $limit, PDO::PARAM_INT);
    $stmt->bindValue(":offset", $offset, PDO::PARAM_INT);

    $stmt->execute();
    $data = $stmt->fetchAll(PDO::FETCH_ASSOC);

    // total count with search
    $countQuery = "SELECT COUNT(*) as total FROM {$this->table}";
    if (!empty($search)) {
        $countQuery .= " WHERE name LIKE :search OR email LIKE :search OR role LIKE :search";
    }
    $countStmt = $this->conn->prepare($countQuery);
    if (!empty($search)) {
        $countStmt->bindValue(":search", "%$search%", PDO::PARAM_STR);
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
        $stmt = $this->conn->prepare("INSERT INTO {$this->table} (name, email, role) VALUES (:name, :email, :role)");
        $stmt->bindParam(":name", $data['name']);
        $stmt->bindParam(":email", $data['email']);
        $stmt->bindParam(":role", $data['role']);
        return $stmt->execute();
    }
}
