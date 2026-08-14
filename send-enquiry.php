<?php
declare(strict_types=1);
/**
 * Secure enquiry form handler for Shree Properties & Interiors.
 *
 * Designed for shared hosting / cPanel environments.
 * Before enabling, configure recipient details in private/mail-config.php.
 */

// Strict error reporting in development only. Never expose details in production.
error_reporting(0);
ini_set('display_errors', '0');

// JSON response
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

// Only accept POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

// Load server-side configuration (not publicly accessible)
$configPath = __DIR__ . '/private/mail-config.php';
if (!file_exists($configPath)) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Form not configured']);
    exit;
}
$config = require $configPath;

// Origin / Referer check (simple CSRF mitigation for public forms)
$host = ($_SERVER['HTTP_HOST'] ?? '');
$origin = ($_SERVER['HTTP_ORIGIN'] ?? '');
$referer = ($_SERVER['HTTP_REFERER'] ?? '');

function isSameHost(string $url, string $host): bool {
    $parsed = parse_url($url);
    $checkHost = $parsed['host'] ?? '';
    return $checkHost === $host || str_ends_with($checkHost, '.' . $host);
}

if ($origin && !isSameHost($origin, $host)) {
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => 'Invalid origin']);
    exit;
}
if ($referer && !isSameHost($referer, $host)) {
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => 'Invalid referer']);
    exit;
}

// Secure session for rate limiting
$isHttps = !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off';
ini_set('session.cookie_httponly', '1');
ini_set('session.cookie_secure', $isHttps ? '1' : '0');
ini_set('session.cookie_samesite', 'Strict');
ini_set('session.use_strict_mode', '1');
session_start();

// Regenerate session ID periodically
if (!empty($_SESSION['last_regen']) && time() - $_SESSION['last_regen'] > 300) {
    session_regenerate_id(true);
    $_SESSION['last_regen'] = time();
} elseif (empty($_SESSION['last_regen'])) {
    $_SESSION['last_regen'] = time();
}

// Rate limiting (per IP + per session)
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$ipKey = 'rate_' . md5($ip);
$sessionKey = 'rate_session';
$now = time();
$rateLimitSeconds = 30;
$maxAttemptsPerSession = 10;

if (!empty($_SESSION[$ipKey]) && ($now - $_SESSION[$ipKey]) < $rateLimitSeconds) {
    http_response_code(429);
    echo json_encode(['success' => false, 'message' => 'Too many requests. Please wait a moment.']);
    exit;
}
$_SESSION[$ipKey] = $now;

$_SESSION[$sessionKey] = ($_SESSION[$sessionKey] ?? 0) + 1;
if ($_SESSION[$sessionKey] > $maxAttemptsPerSession) {
    http_response_code(429);
    echo json_encode(['success' => false, 'message' => 'Too many submissions. Please try again later.']);
    exit;
}

// Read input (JSON or form-encoded)
$contentType = $_SERVER['CONTENT_TYPE'] ?? '';
if (stripos($contentType, 'application/json') !== false) {
    $raw = file_get_contents('php://input');
    $data = json_decode($raw, true) ?: [];
} else {
    $data = $_POST;
}

// Honeypot check
$honeypotField = is_string($config['honeypot_field'] ?? null) ? $config['honeypot_field'] : 'website';
if (!empty($data[$honeypotField])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Invalid submission']);
    exit;
}

// Input sanitisation helper
function cleanText($value, int $maxLength = 400): string {
    if (!is_string($value)) return '';
    $value = trim($value);
    // Strip control characters
    $value = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $value);
    // Normalise whitespace
    $value = preg_replace('/\s+/u', ' ', $value);
    return mb_substr($value, 0, $maxLength, 'UTF-8');
}

function cleanEmail($value): string {
    if (!is_string($value)) return '';
    $value = trim($value);
    $value = filter_var($value, FILTER_SANITIZE_EMAIL);
    return mb_substr($value, 0, 120, 'UTF-8');
}

// Extract and validate fields
$name = cleanText($data['name'] ?? '', 80);
$phone = cleanText($data['phone'] ?? ($data['mobile'] ?? ''), 22);
$email = cleanEmail($data['email'] ?? '');
$message = cleanText($data['message'] ?? ($data['requirement'] ?? ($data['interest'] ?? '')), 800);
$pageUrl = cleanText($data['page_url'] ?? '', 300);
$submittedAt = cleanText($data['submitted_at'] ?? '', 30);
$interestType = cleanText($data['interest_type'] ?? '', 40);
$propertyName = cleanText($data['property_name'] ?? '', 120);

$errors = [];
if (empty($name) || mb_strlen($name, 'UTF-8') < 2) {
    $errors[] = 'Name is required';
}
if (empty($phone) || !preg_match('/^[\d\s\-+()]{10,22}$/', $phone)) {
    $errors[] = 'Phone number is required';
} else {
    $digitsOnly = preg_replace('/\D/', '', $phone);
    if (strlen($digitsOnly) < 10 || strlen($digitsOnly) > 15) {
        $errors[] = 'Phone number should have 10 to 15 digits';
    }
}
if (!empty($email) && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'Invalid email address';
}
if (empty($message)) {
    $errors[] = 'Message is required';
}

if (!empty($errors)) {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => 'Validation failed', 'errors' => $errors]);
    exit;
}

// Ensure mail recipient is configured
$to = filter_var($config['to_email'] ?? '', FILTER_VALIDATE_EMAIL);
if (empty($to)) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Form recipient not configured']);
    exit;
}

$fromEmail = filter_var($config['from_email'] ?? '', FILTER_VALIDATE_EMAIL)
    ?: ('noreply@' . $host);
$subjectPrefix = is_string($config['subject_prefix'] ?? null) ? $config['subject_prefix'] : '[Website Enquiry]';

// Build safe email headers
$safeName = str_replace(["\r", "\n"], '', $name);
$safeEmail = str_replace(["\r", "\n"], '', $email);
$subject = $subjectPrefix . ' Enquiry from ' . $safeName;

$body = "New website enquiry\n\n";
$body .= "Name: " . $safeName . "\n";
$body .= "Phone: " . str_replace(["\r", "\n"], '', $phone) . "\n";
if ($safeEmail) $body .= "Email: " . $safeEmail . "\n";
if ($interestType) $body .= "Interest: " . $interestType . "\n";
if ($propertyName) $body .= "Property: " . $propertyName . "\n";
$body .= "Message:\n" . $message . "\n\n";
$body .= "Page URL: " . $pageUrl . "\n";
$body .= "Submitted at: " . $submittedAt . "\n";

$headers = "From: " . $fromEmail . "\r\n";
$headers .= "Reply-To: " . ($safeEmail ?: $fromEmail) . "\r\n";
$headers .= "Content-Type: text/plain; charset=utf-8\r\n";
$headers .= "X-Mailer: PHP/" . phpversion() . "\r\n";

// Send mail
$mailSent = mail($to, $subject, $body, $headers);

if (!$mailSent) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Unable to send enquiry. Please call or WhatsApp us.']);
    exit;
}

echo json_encode(['success' => true, 'message' => 'Thank you. We will contact you shortly.']);
exit;
