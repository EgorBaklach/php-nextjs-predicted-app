<?php
namespace App\Controllers;

use Laminas\Diactoros\Response\JsonResponse;

class PageController {
    public function index() {
        return new JsonResponse(['title' => 'Main Page', 'text' => 'Hello world']);
    }

    public function about() {
        return new JsonResponse(['title' => 'About Us', 'text' => 'This is a simple PHP-Next.js component project.']);
    }

    public function notFound() {
        return new JsonResponse(['title' => 'Error 404', 'text' => '404 not found'], 404);
    }

    public function methodNotAllowed() {
        return new JsonResponse(['title' => 'Error 405', 'text' => 'Method not allowed'], 405);
    }

    public function internalError($message = 'Internal Server Error') {
        return new JsonResponse(['title' => 'Error 500', 'text' => $message], 500);
    }
}
