<?php
namespace App\Helpers;

class RateLimiter
{
    public static function limit(string $key, int $maxRequests = 60, int $timeWindow = 60): void
    {
        $rateLimitDir = __DIR__ . '/../storage/ratelimit/';

        if (!is_dir($rateLimitDir)) {
            mkdir($rateLimitDir, 0777, true);
        }

        $file = $rateLimitDir . "ratelimit_" . md5($key) . ".json";

        $currentTime = time();
        $data = [
            "requests" => 0,
            "start_time" => $currentTime
        ];

        if (file_exists($file)) {
            $data = json_decode(file_get_contents($file), true) ?? $data;
        }

        if ($currentTime - $data["start_time"] > $timeWindow) {
            $data["requests"] = 0;
            $data["start_time"] = $currentTime;
        }

        $data["requests"]++;

        file_put_contents($file, json_encode($data));

        if ($data["requests"] > $maxRequests) {
            http_response_code(429);
            echo json_encode([
                "success" => false,
                "message" => "Rate limit exceeded. Please wait before trying again."
            ]);
            exit();
        }
    }
}
