<?php
namespace App\Models;

use App\Config\Database;
use PDO;
use PDOException;
use Exception;

class Dashboard {
    private PDO $conn;
    private string $table = "employees";

    public function __construct() {
        try {
            $db = new Database();
            $this->conn = $db->getConnection();
        } catch (Exception $e) {
            error_log("Database connection failed: " . $e->getMessage());
            throw new Exception("Database connection error");
        }
    }

    public function getTotalUsers(): int {
        try {
            $query = "SELECT COUNT(*) as total_users FROM {$this->table}";
            $stmt = $this->conn->prepare($query);
            $stmt->execute();
            return (int)$stmt->fetch(PDO::FETCH_ASSOC)['total_users'];
        } catch (PDOException $e) {
            error_log("getTotalUsers failed: " . $e->getMessage());
            return 0;
        }
    }

    public function getGenderData(?int $year = null): array {
        try {
            if ($year) {
                $query = "
                    SELECT 
                        DATE_FORMAT(created_at, '%b') AS month,
                        gender,
                        COUNT(*) AS count
                    FROM {$this->table}
                    WHERE YEAR(created_at) = :year
                    GROUP BY month, gender
                    ORDER BY MONTH(created_at)
                ";
                $stmt = $this->conn->prepare($query);
                $stmt->bindValue(':year', $year, PDO::PARAM_INT);
            } else {
                $query = "
                    SELECT 
                        DATE_FORMAT(created_at, '%b') AS month,
                        gender,
                        COUNT(*) AS count
                    FROM {$this->table}
                    GROUP BY month, gender
                    ORDER BY MONTH(created_at)
                ";
                $stmt = $this->conn->prepare($query);
            }

            $stmt->execute();
            $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

            $result = [];
            foreach ($rows as $row) {
                $month = $row['month'];
                $gender = ucfirst(strtolower($row['gender']));
                $count = (int)$row['count'];

                if (!isset($result[$month])) {
                    $result[$month] = ['month' => $month, 'Male' => 0, 'Female' => 0];
                }

                $result[$month][$gender] = $count;
            }

            return array_values($result);

        } catch (PDOException $e) {
            error_log('getGenderData failed: ' . $e->getMessage());
            return [];
        }
    }

    public function getAgeData(): array {
        try {
            $query = "
                SELECT
                    CASE
                        WHEN age BETWEEN 18 AND 25 THEN '18-25'
                        WHEN age BETWEEN 26 AND 35 THEN '26-35'
                        WHEN age BETWEEN 36 AND 45 THEN '36-45'
                        WHEN age BETWEEN 46 AND 60 THEN '46-60'
                        ELSE '60+'
                    END AS age_group,
                    COUNT(*) as count
                FROM {$this->table}
                GROUP BY age_group
                ORDER BY age_group ASC
            ";
            $stmt = $this->conn->prepare($query);
            $stmt->execute();
            return $stmt->fetchAll(PDO::FETCH_ASSOC);
        } catch (PDOException $e) {
            error_log("getAgeData failed: " . $e->getMessage());
            return [];
        }
    }
}
