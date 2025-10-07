<?php 
namespace App\Models;

use PDO;
use Exception;
use App\Config\Database;

class Report
{
    private $conn;
    private $table = "goqii_user_ready_data"; 
    public function __construct()
    {
        $database = new Database();
        $this->conn = $database->getConnection();
    }

   public function getAll($divisionsType = null, $startDate = null, $endDate = null)
{
    try {
        $mainQuery = "
            SELECT 
                areaId, 
                areaName, 
                programId, 
                programName,
                clinicName,
                COUNT(*) AS total_accounts,
                SUM(CASE WHEN onboardedDate IS NOT NULL THEN 1 ELSE 0 END) AS onboarded_count
            FROM " . $this->table . "
            WHERE 1=1
        ";

        $params = [];

        if ($startDate) {
            $mainQuery .= " AND createdTime >= :startDate";
            $params['startDate'] = $startDate . ' 00:00:00';
        }

        if ($endDate) {
            $mainQuery .= " AND createdTime <= :endDate";
            $params['endDate'] = $endDate . ' 23:59:59';
        }


        $mainQuery .= "
            GROUP BY areaId, areaName, programId, clinicName
            ORDER BY areaName, clinicName, programName
        ";

        $stmt = $this->conn->prepare($mainQuery);
        $stmt->execute($params);
        $results = $stmt->fetchAll(PDO::FETCH_ASSOC);

        $structuredReport = [];
        $areaSummaries = [];

        foreach ($results as $row) {
            $areaName = $row['areaName'];
            $areaId = $row['areaId'];
            $programName = $row['programName'];
            $programId = $row['programId'];
            $practiceName = $row['clinicName'];
            $accountCreated = (int)$row['total_accounts'];
            $onboardedCount = (int)$row['onboarded_count'];

            if (!isset($areaSummaries[$areaName])) {
                $areaSummaries[$areaName] = [
                    'areaId' => $areaId,
                    'totalOnboarded' => 0,
                    'programs' => [],
                    'practices' => []
                ];
            }

            $areaSummaries[$areaName]['totalOnboarded'] += $onboardedCount;

            if (!isset($areaSummaries[$areaName]['programs'][$programId])) {
                $areaSummaries[$areaName]['programs'][$programId] = [
                    'programName' => $programName,
                    'programId' => $programId,
                    'accountCreated' => 0,
                    'totalOnboarded' => 0,
                ];
            }

            $areaSummaries[$areaName]['programs'][$programId]['accountCreated'] += $accountCreated;
            $areaSummaries[$areaName]['programs'][$programId]['totalOnboarded'] += $onboardedCount;

            if (!isset($areaSummaries[$areaName]['practices'][$practiceName])) {
                $areaSummaries[$areaName]['practices'][$practiceName] = [];
            }

            if ($onboardedCount > 0) {
                $areaSummaries[$areaName]['practices'][$practiceName][] = [
                    'programmeName' => $programName,
                    'onboardedCount' => $onboardedCount,
                ];
            }
        }

        foreach ($areaSummaries as $areaName => $data) {
            $structuredReport[$areaName] = [
                'areaId' => $data['areaId'],
                'totalOnboarded' => $data['totalOnboarded'],
                'programs' => array_values($data['programs']),
                'practices' => $data['practices'],
            ];
        }

        return $structuredReport;

    } catch (Exception $e) {
        throw new Exception("Database query error: " . $e->getMessage());
    }
}

}

?>