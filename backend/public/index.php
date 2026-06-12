<?php
require_once __DIR__ . '/../vendor/autoload.php';

use Laminas\Diactoros\ServerRequestFactory;
use Laminas\HttpHandlerRunner\Emitter\SapiEmitter;

$router = require_once __DIR__ . '/../src/Routes/web.php';

$request = ServerRequestFactory::fromGlobals();

// Handle CORS
if ($request->getMethod() === 'OPTIONS') {
    $response = new \Laminas\Diactoros\Response();
    return (new SapiEmitter())->emit($response
        ->withHeader('Access-Control-Allow-Origin', 'http://153.75.83.45:3000')
        ->withHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        ->withHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization'));
}

try {
    $response = $router->dispatch($request);
    // Add CORS headers to all responses
    $response = $response->withHeader('Access-Control-Allow-Origin', 'http://153.75.83.45:3000')
                         ->withHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
                         ->withHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
} catch (\League\Route\Http\Exception\NotFoundException $e) {
    $response = new \Laminas\Diactoros\Response\JsonResponse(['title' => 'Error 404', 'text' => '404 not found'], 404);
    $response = $response->withHeader('Access-Control-Allow-Origin', 'http://153.75.83.45:3000');
} catch (\Exception $e) {
    $response = new \Laminas\Diactoros\Response\JsonResponse(['title' => 'Error 500', 'text' => 'An internal server error occurred.'], 500);
    $response = $response->withHeader('Access-Control-Allow-Origin', 'http://153.75.83.45:3000');
}

(new SapiEmitter())->emit($response);
