<?php
declare(strict_types=1);

require_once __DIR__ . '/api/helpers.php';

send_cors_headers();

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'OPTIONS') {
    http_response_code(204);
    exit;
}

$method = strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');
$uriPath = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
$uriPath = rtrim($uriPath, '/') ?: '/';

// Strip optional /api prefix
$route = preg_replace('#^/api(?=/|$)#', '', $uriPath) ?: '/';
$segments = array_values(array_filter(explode('/', $route), static fn($s) => $s !== ''));

$dataDir = __DIR__ . '/data';

// GET /api/health
if ($method === 'GET' && ($segments === [] || $segments[0] === 'health')) {
    json_response([
        'status' => 'ok',
        'service' => 'ASHIA PHP Backend API',
        'phpVersion' => PHP_VERSION,
        'timestamp' => gmdate('c'),
    ]);
}

// GET /api/site
if ($method === 'GET' && $segments[0] === 'site') {
    $site = read_json_file($dataDir . '/site.json');
    if ($site === null) {
        json_response(['error' => 'Site configuration not found'], 500);
    }
    json_response($site);
}

// GET /api/pages or GET /api/pages/{slug}
if ($method === 'GET' && $segments[0] === 'pages') {
    $pages = read_json_file($dataDir . '/pages.json');
    if (!is_array($pages)) {
        json_response(['error' => 'Pages data not found'], 500);
    }
    if (count($segments) === 1) {
        json_response($pages);
    }
    $slug = $segments[1];
    $aliasMap = [
        'aboutus' => 'about',
        'privacy-policy' => 'privacyPolicy',
    ];
    $key = $aliasMap[$slug] ?? $slug;
    if (!array_key_exists($key, $pages)) {
        json_response(['error' => "Page '{$slug}' not found"], 404);
    }
    json_response($pages[$key]);
}

// GET /api/posts or GET /api/posts/{slug}
if ($method === 'GET' && $segments[0] === 'posts') {
    $posts = read_json_file($dataDir . '/posts.json');
    if (!is_array($posts)) {
        json_response(['error' => 'Posts data not found'], 500);
    }

    if (count($segments) === 1) {
        $q = trim((string)($_GET['q'] ?? ''));
        $category = trim((string)($_GET['category'] ?? ''));
        $limit = isset($_GET['limit']) ? max(1, (int)$_GET['limit']) : null;

        $filtered = array_values(array_filter($posts, static function (array $post) use ($q, $category): bool {
            if ($category !== '' && strcasecmp($post['category'] ?? '', $category) !== 0) {
                return false;
            }
            if ($q !== '') {
                $haystack = strtolower(($post['title'] ?? '') . ' ' . ($post['excerpt'] ?? ''));
                return str_contains($haystack, strtolower($q));
            }
            return true;
        }));

        if ($limit !== null) {
            $filtered = array_slice($filtered, 0, $limit);
        }

        json_response([
            'total' => count($filtered),
            'posts' => $filtered,
        ]);
    }

    $slug = $segments[1];
    foreach ($posts as $post) {
        if (($post['slug'] ?? '') === $slug) {
            $related = array_values(array_filter($posts, static fn($p) => ($p['slug'] ?? '') !== $slug));
            json_response([
                'post' => $post,
                'related' => array_slice($related, 0, 3),
            ]);
        }
    }
    json_response(['error' => "Post '{$slug}' not found"], 404);
}

// POST /api/contact
if ($method === 'POST' && $segments[0] === 'contact') {
    $body = read_request_body();
    $name = trim((string)($body['name'] ?? ''));
    $email = trim((string)($body['email'] ?? ''));
    $phone = trim((string)($body['phone'] ?? ''));
    $subject = trim((string)($body['subject'] ?? 'General Inquiry'));
    $message = trim((string)($body['message'] ?? ''));
    $type = trim((string)($body['type'] ?? 'contact'));

    $errors = [];
    if ($name === '') {
        $errors['name'] = 'Name is required.';
    }
    if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors['email'] = 'A valid email address is required.';
    }
    if ($message === '') {
        $errors['message'] = 'Message is required.';
    }

    if ($errors !== []) {
        json_response(['error' => 'Validation failed', 'fields' => $errors], 422);
    }

    $record = [
        'id' => bin2hex(random_bytes(8)),
        'type' => $type,
        'name' => $name,
        'email' => $email,
        'phone' => $phone,
        'subject' => $subject,
        'message' => $message,
        'createdAt' => gmdate('c'),
    ];

    if (!append_submission('contacts.json', $record)) {
        json_response(['error' => 'Unable to save inquiry'], 500);
    }

    json_response([
        'status' => 'ok',
        'message' => 'Thank you for contacting ASHIA. Your message has been received.',
        'id' => $record['id'],
    ], 201);
}

// POST /api/newsletter
if ($method === 'POST' && $segments[0] === 'newsletter') {
    $body = read_request_body();
    $email = trim((string)($body['email'] ?? ''));

    if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        json_response(['error' => 'Please enter a valid email address.'], 422);
    }

    $record = [
        'id' => bin2hex(random_bytes(8)),
        'email' => strtolower($email),
        'subscribedAt' => gmdate('c'),
    ];

    if (!append_submission('newsletter.json', $record)) {
        json_response(['error' => 'Unable to save subscription'], 500);
    }

    json_response([
        'status' => 'ok',
        'message' => 'Thank you for subscribing to the ASHIA newsletter.',
    ], 201);
}

json_response(['error' => 'Endpoint not found', 'path' => $uriPath], 404);
