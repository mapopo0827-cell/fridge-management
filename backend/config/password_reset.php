<?php

return [
    'ttl_minutes' => (int) env('PASSWORD_RESET_TTL_MINUTES', 30),
    'used_token_retention_hours' => (int) env('PASSWORD_RESET_USED_TOKEN_RETENTION_HOURS', 24),
    'reset_frontend_url' => env('PASSWORD_RESET_FRONTEND_URL', 'http://localhost'),
];
