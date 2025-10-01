<?php
function response($success, $message, $data = null) {
    return [
        "success" => $success,
        "message" => $message,
        "user" => $data
    ];
}
