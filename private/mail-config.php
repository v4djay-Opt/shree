<?php
/**
 * Server-side mail configuration for send-enquiry.php
 *
 * IMPORTANT: This file is protected by .htaccess and must NOT be readable from the web.
 */

return [
    // Replace with the actual email address where enquiries should be sent.
    'to_email' => '',

    // Replace with a valid sender address on your domain.
    'from_email' => '',

    // Honeypot field name. Must match the frontend config in js/config.js.
    'honeypot_field' => 'website',

    // Subject line prefix
    'subject_prefix' => '[Website Enquiry]',
];
