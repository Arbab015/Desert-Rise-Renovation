<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

function clean_value(mixed $value, int $limit = 5000): string
{
    $value = str_replace(["\r", "\n", '%0a', '%0d', '%0A', '%0D'], '', (string) $value);
    $value = trim($value);

    if (function_exists('mb_substr')) {
        return mb_substr($value, 0, $limit);
    }

    return substr($value, 0, $limit);
}

function clean_body(mixed $value, int $limit = 6000): string
{
    $value = str_replace("\0", '', (string) $value);
    $value = str_replace("\r\n", "\n", $value);
    $value = str_replace("\r", "\n", $value);
    $value = trim($value);

    if (function_exists('mb_substr')) {
        return mb_substr($value, 0, $limit);
    }

    return substr($value, 0, $limit);
}

function encode_header(string $value): string
{
    return '=?UTF-8?B?' . base64_encode($value) . '?=';
}

function respond(bool $ok, int $status = 200, string $error = ''): never
{
    http_response_code($status);
    echo json_encode(['ok' => $ok, 'error' => $error], JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(false, 405, 'Method not allowed');
}

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!is_array($data)) {
    $data = $_POST;
}

$name = clean_value($data['name'] ?? '', 120);
$phone = clean_value($data['phone'] ?? '', 80);
$email = clean_value($data['email'] ?? '', 180);
$service = clean_value($data['service'] ?? '', 180);
$area = clean_value($data['area'] ?? '', 180);
$message = clean_value($data['message'] ?? $data['review'] ?? '', 5000);
$subject = clean_value($data['subject'] ?? 'Website enquiry', 180);
$body = clean_body($data['body'] ?? '', 6000);
$type = clean_value($data['type'] ?? 'contact', 40);
$websiteValue = $data['website'] ?? '';
$website = is_scalar($websiteValue) ? clean_value($websiteValue, 120) : '';

if ($website !== '' || is_array($websiteValue)) {
    respond(true);
}

$isReview = strtolower($type) === 'review';
$phoneDigits = preg_replace('/\D/', '', $phone) ?? '';
$hasValidEmail = $email !== '' && filter_var($email, FILTER_VALIDATE_EMAIL) !== false;
$content = $body !== '' ? $body : $message;

if (strlen($name) < 2 || $content === '') {
    respond(false, 422, 'Invalid form data');
}

if ($isReview) {
    // Reviews require a valid visitor email and have no phone field.
    if (!$hasValidEmail) {
        respond(false, 422, 'Invalid form data');
    }
} else {
    // Contact / info enquiries require a phone number; email is optional.
    if (strlen($phoneDigits) < 7 || ($email !== '' && !$hasValidEmail)) {
        respond(false, 422, 'Invalid form data');
    }
}

$recipients = [
    'contact' => 'contact@drrenovation.ae',
    'info' => 'info@drrenovation.ae',
];
$recipientKey = strtolower($type) === 'info' ? 'info' : 'contact';
$to = $recipients[$recipientKey];
$fromEmail = $to;
$fromName = 'Desert Rise Renovation Website';
$replyName = $name !== '' ? $name : $fromName;
$replyEmail = $hasValidEmail ? $email : $fromEmail;
$emailForBody = $email !== '' ? $email : '-';

if ($body === '') {
    $body = "New {$type} from website\n\nName: {$name}\nPhone: {$phone}\nEmail: {$emailForBody}\nService: {$service}\nArea: {$area}\nDetails:\n{$message}";
}

$cc = $recipientKey === 'contact' ? $recipients['info'] : $recipients['contact'];

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'From: ' . encode_header($fromName) . ' <' . $fromEmail . '>',
    'Reply-To: ' . encode_header($replyName) . ' <' . $replyEmail . '>',
    'Cc: ' . $cc,
    'X-Mailer: PHP/' . phpversion(),
];

$sent = @mail($to, encode_header($subject), $body, implode("\r\n", $headers), '-f' . $fromEmail);

if (!$sent) {
    respond(false, 500, 'Mail could not be sent');
}

respond(true);
