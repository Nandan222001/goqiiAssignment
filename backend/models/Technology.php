<?php
namespace App\Models;

use App\Config\Database;
use PDO;
use PDOException;
use Exception;

class Technology {
    private PDO $conn;
    private string $table = "technologies";
    private int $userId;

    /**
     * @param int $userId The ID of the authenticated user to scope the data.
     */
    public function __construct(int $userId) {
        $this->userId = $userId;
        try {
            // Assume Database class is in App\Config
            $db = new Database();
            $this->conn = $db->getConnection();
        } catch (Exception $e) {
            error_log("Database connection failed: " . $e->getMessage());
            throw new Exception("Database connection error");
        }
    }

    /**
     * Fetches technologies with filtering, sorting, and pagination, scoped by userId.
     *
     * @param int $page Current page number.
     * @param int $perPage Items per page.
     * @param string $search Search query for name/description.
     * @param string $sortBy Column to sort by.
     * @param string $sortOrder Sort direction ('asc' or 'desc').
     * @param string $statusFilter Filter by technology status.
     * @return array Contains 'technologies' list and 'total' count.
     */
    public function getPaginated(
        int $page, 
        int $perPage, 
        string $search, 
        string $sortBy, 
        string $sortOrder, 
        string $statusFilter
    ): array {
        try {
            $offset = ($page - 1) * $perPage;
            $bindParams = ['user_id' => $this->userId];
            $whereClauses = ["user_id = :user_id"];

            // 1. Status Filter
            if (!empty($statusFilter)) {
                $whereClauses[] = "status = :status_filter";
                $bindParams['status_filter'] = $statusFilter;
            }

            // 2. Search Filter (by name or description)
            if (!empty($search)) {
                $whereClauses[] = "(name LIKE :search OR description LIKE :search)";
                // PDO requires named parameters to be unique, but the value is the same.
                // We reuse the name ':search' but prepare the value with wildcards.
                $bindParams['search'] = "%{$search}%";
            }
            
            $whereSql = "WHERE " . implode(" AND ", $whereClauses);
            
            // 3. Total Count Query
            $countQuery = "SELECT COUNT(*) FROM {$this->table} {$whereSql}";
            $countStmt = $this->conn->prepare($countQuery);
            $countStmt->execute($bindParams);
            $total = $countStmt->fetchColumn();

            // 4. Data Query
            $orderSql = !empty($sortBy) ? "ORDER BY {$sortBy} " . (strtolower($sortOrder) === 'desc' ? 'DESC' : 'ASC') : "ORDER BY id DESC";
            $limitSql = "LIMIT :per_page OFFSET :offset";

            $dataQuery = "SELECT * FROM {$this->table} {$whereSql} {$orderSql} {$limitSql}";
            
            $dataStmt = $this->conn->prepare($dataQuery);
            
            // Bind all parameters
            foreach ($bindParams as $key => &$value) {
                // PDO bindValue needs variables to be passed by reference
                $dataStmt->bindValue($key, $value, is_int($value) ? PDO::PARAM_INT : PDO::PARAM_STR);
            }

            // Bind pagination parameters
            $dataStmt->bindValue('per_page', $perPage, PDO::PARAM_INT);
            $dataStmt->bindValue('offset', $offset, PDO::PARAM_INT);
            
            $dataStmt->execute();
            $technologies = $dataStmt->fetchAll(PDO::FETCH_ASSOC);

            return [
                'technologies' => $technologies,
                'total' => $total
            ];
        } catch (PDOException $e) {
            error_log("getPaginated technologies failed: " . $e->getMessage());
            return ['technologies' => [], 'total' => 0];
        }
    }
    
    /**
     * Creates a new technology record for the authenticated user.
     *
     * @param array $data Technology data (name, description, status).
     * @return array|null The newly created technology record or null on failure.
     */
    public function create(array $data): ?array {
        try {
            $stmt = $this->conn->prepare("INSERT INTO {$this->table} (user_id, name, description, status) VALUES (:user_id, :name, :description, :status)");
            
            $stmt->bindValue(':user_id', $this->userId, PDO::PARAM_INT);
            $stmt->bindValue(':name', $data['name']);
            $stmt->bindValue(':description', $data['description'] ?? '');
            $stmt->bindValue(':status', $data['status']);

            $stmt->execute();
            $newId = $this->conn->lastInsertId();
            
            // Fetch and return the newly created record
            $stmt = $this->conn->prepare("SELECT * FROM {$this->table} WHERE id = :id AND user_id = :user_id");
            $stmt->bindValue(':id', $newId, PDO::PARAM_INT);
            $stmt->bindValue(':user_id', $this->userId, PDO::PARAM_INT);
            $stmt->execute();
            return $stmt->fetch(PDO::FETCH_ASSOC);

        } catch (PDOException $e) {
            error_log("create technology failed: " . $e->getMessage());
            return null;
        }
    }

    /**
     * Updates an existing technology record, scoped by user_id.
     *
     * @param array $data Technology data including id (id, name, description, status).
     * @return array|null The updated technology record or null on failure.
     */
    public function update(array $data): ?array {
        try {
            $stmt = $this->conn->prepare("UPDATE {$this->table} SET name = :name, description = :description, status = :status WHERE id = :id AND user_id = :user_id");

            $stmt->bindValue(':id', $data['id'], PDO::PARAM_INT);
            $stmt->bindValue(':user_id', $this->userId, PDO::PARAM_INT);
            $stmt->bindValue(':name', $data['name']);
            $stmt->bindValue(':description', $data['description'] ?? '');
            $stmt->bindValue(':status', $data['status']);

            $stmt->execute();
            
            if ($stmt->rowCount() === 0) {
                // If no rows were affected, the record might not exist or not belong to the user
                return null;
            }

            // Fetch and return the updated record
            $stmt = $this->conn->prepare("SELECT * FROM {$this->table} WHERE id = :id AND user_id = :user_id");
            $stmt->bindValue(':id', $data['id'], PDO::PARAM_INT);
            $stmt->bindValue(':user_id', $this->userId, PDO::PARAM_INT);
            $stmt->execute();
            return $stmt->fetch(PDO::FETCH_ASSOC);
        } catch (PDOException $e) {
            error_log("update technology failed: " . $e->getMessage());
            return null;
        }
    }

    /**
     * Deletes a technology record, scoped by user_id.
     *
     * @param int $id ID of the technology to delete.
     * @return bool True on success, false on failure (e.g., record not found or doesn't belong to user).
     */
    public function delete(int $id): bool {
        try {
            $stmt = $this->conn->prepare("DELETE FROM {$this->table} WHERE id = :id AND user_id = :user_id");
            $stmt->bindValue(':id', $id, PDO::PARAM_INT);
            $stmt->bindValue(':user_id', $this->userId, PDO::PARAM_INT);

            $stmt->execute();
            
            return $stmt->rowCount() > 0;
        } catch (PDOException $e) {
            error_log("delete technology failed: " . $e->getMessage());
            return false;
        }
    }
}
