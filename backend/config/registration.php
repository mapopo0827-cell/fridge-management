<?php

return [
    'verification_ttl_minutes' => (int) env('REGISTER_VERIFICATION_TTL_MINUTES', 10),
    'setup_ttl_minutes' => (int) env('REGISTER_SETUP_TTL_MINUTES', 10),
    'resend_cooldown_seconds' => (int) env('REGISTER_RESEND_COOLDOWN_SECONDS', 60),
    'verify_frontend_url' => env('REGISTER_VERIFY_FRONTEND_URL', 'http://localhost'),
];
