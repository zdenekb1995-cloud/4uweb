<?php
// Prijem formulare 4uweb. Odesila na jednu ze dvou pevne danych adres.
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function fail(int $code, string $why): void { http_response_code($code); echo json_encode(['ok' => false, 'error' => $why]); exit; }
function field(string $k, int $max): string {
    $v = $_POST[$k] ?? '';
    if (!is_string($v)) fail(400, 'input');
    $v = trim(str_replace("\0", '', $v));
    if (strlen($v) > $max * 4) fail(400, 'length');
    return $v;
}
function line(string $k, int $max): string { return preg_replace('/[\r\n]+/', ' ', field($k, $max)); }

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') fail(405, 'method');
if (field('web', 200) !== '') { echo json_encode(['ok' => true]); exit; } // past na roboty

$dep = field('dep', 20) === 'faktura' ? 'faktura' : 'poptavka';
$to = $dep === 'faktura' ? '4uweb-sluzby@seznam.cz' : '4uweb@seznam.cz';
$name = line('n', 100); $mail = line('e', 120); $tel = line('t', 40); $type = line('y', 60); $msg = field('m', 4000);
if ($name === '' || $msg === '' || !filter_var($mail, FILTER_VALIDATE_EMAIL)) fail(422, 'required');

$term = '';
if (field('book', 2) === '1') {
    $date = line('date', 10); $time = line('time', 5);
    $kinds = ['phone' => 'telefonicky', 'online' => 'online', 'person' => 'osobne'];
    $kind = $kinds[line('kind', 10)] ?? '';
    $tz = new DateTimeZone('Europe/Prague');
    $d = DateTime::createFromFormat('!Y-m-d', $date, $tz);
    if (!$d || $d->format('Y-m-d') !== $date || $d <= new DateTime('today', $tz) || $d->format('N') > 5
        || !preg_match('/^(09|1[0-6]):(00|30)$/', $time) || $kind === '') fail(422, 'term');
    $term = "TERMIN KONZULTACE: {$d->format('j. n. Y')} v $time ($kind)\n";
}

// max 5 zprav za hodinu z jedne adresy
$f = sys_get_temp_dir() . '/4uweb_' . hash('sha256', '4uweb' . ($_SERVER['REMOTE_ADDR'] ?? ''));
$hits = array_filter((array) json_decode((string) @file_get_contents($f), true), fn($t) => $t > time() - 3600);
if (count($hits) >= 5) fail(429, 'limit');

$subject = ($dep === 'faktura' ? 'Fakturace' : ($term ? 'Konzultace' : 'Poptavka')) . " z webu - $name";
$body = "$term" . "Jmeno: $name\nE-mail: $mail\nTelefon: $tel\nTyp: $type\nJazyk: " . line('lang', 2) . "\n\n$msg\n";
$headers = [
    'From' => '4uweb web <noreply@4uweb.cz>',
    'Reply-To' => $mail,
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=UTF-8',
    'Content-Transfer-Encoding' => '8bit',
];
if (!mail($to, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, $headers)) fail(500, 'mail');
$hits[] = time();
@file_put_contents($f, json_encode(array_values($hits)), LOCK_EX);
echo json_encode(['ok' => true]);
