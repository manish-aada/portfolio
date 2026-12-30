<?php
/**
 * Portfolio Contact Form Handler — Manish Kumar Aada
 * Works out of the box on local WAMP (http://localhost/portfolio/)
 * and on any live PHP hosting server.
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'message' => 'Method not allowed.']);
    exit;
}

// Honeypot spam protection
$honeypot = trim((string)($_POST['website'] ?? ''));
if ($honeypot !== '') {
    echo json_encode(['ok' => true, 'message' => 'Thank you! Your message has been received.']);
    exit;
}

// Collect & sanitize inputs
$name    = trim(strip_tags((string)($_POST['name'] ?? '')));
$email   = trim((string)($_POST['email'] ?? ''));
$subject = trim(strip_tags((string)($_POST['subject'] ?? 'Portfolio Inquiry')));
$message = trim(strip_tags((string)($_POST['message'] ?? '')));

// Validate fields
if (mb_strlen($name) < 2 || mb_strlen($name) > 100) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'message' => 'Please enter a valid name (2–100 characters).']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL) || mb_strlen($email) > 150) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'message' => 'Please enter a valid email address.']);
    exit;
}

if (mb_strlen($subject) > 150) {
    $subject = mb_substr($subject, 0, 150);
}
if ($subject === '') {
    $subject = 'New Portfolio Inquiry';
}

if (mb_strlen($message) < 10 || mb_strlen($message) > 4000) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'message' => 'Message must be between 10 and 4000 characters.']);
    exit;
}

// Prevent email header injection
$safeName    = preg_replace('/[\r\n]+/', ' ', $name);
$safeEmail   = preg_replace('/[\r\n]+/', '', $email);
$safeSubject = preg_replace('/[\r\n]+/', ' ', $subject);

// Save inquiry securely to local protected log (/data/messages.jsonl)
$dataDir = __DIR__ . DIRECTORY_SEPARATOR . 'data';
if (!is_dir($dataDir)) {
    @mkdir($dataDir, 0750, true);
}

$record = [
    'timestamp' => date('c'),
    'name'      => $safeName,
    'email'     => $safeEmail,
    'subject'   => $safeSubject,
    'message'   => $message,
    'ip'        => $_SERVER['REMOTE_ADDR'] ?? 'unknown',
];

$logFile = $dataDir . DIRECTORY_SEPARATOR . 'messages.jsonl';
$saved = @file_put_contents(
    $logFile,
    json_encode($record, JSON_UNESCAPED_UNICODE) . PHP_EOL,
    FILE_APPEND | LOCK_EX
);

// ---------------------------------------------------------------------------
// OPTIONAL LIVE EMAIL DELIVERY (Update recipient & enable when going live!)
// ---------------------------------------------------------------------------
$SEND_EMAIL_ON_LIVE = false; // Set true on live hosting with mail()/SMTP configured
$RECIPIENT_EMAIL    = 'Manish.aada05@gmail.com';

if ($SEND_EMAIL_ON_LIVE) {
    $emailBody = "Name: {$safeName}\nEmail: {$safeEmail}\nSubject: {$safeSubject}\n\nMessage:\n{$message}\n";
    $headers = [
        'From: Portfolio Contact <no-reply@' . ($_SERVER['HTTP_HOST'] ?? 'localhost') . '>',
        'Reply-To: ' . $safeEmail,
        'Content-Type: text/plain; charset=UTF-8',
    ];
    @mail($RECIPIENT_EMAIL, '[Portfolio] ' . $safeSubject, $emailBody, implode("\r\n", $headers));
}

if ($saved === false && !$SEND_EMAIL_ON_LIVE) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'message' => 'Could not save message. Check folder write permissions for /data/.']);
    exit;
}

echo json_encode([
    'ok' => true,
    'message' => 'Thank you, ' . $safeName . '! Your message has been received. I will get back to you soon.'
]);
