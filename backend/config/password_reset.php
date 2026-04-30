<?php

return [
    'ttl_minutes' => (int) env('PASSWORD_RESET_TTL_MINUTES', 30),
    'request_frontend_url' => env('PASSWORD_RESET_FRONTEND_URL', 'http://localhost'),
];
