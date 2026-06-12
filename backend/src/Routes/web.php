<?php
use League\Route\Router;
use App\Controllers\PageController;

$router = new Router();
$controller = new PageController();

$router->get('/', [$controller, 'index']);
$router->get('/about', [$controller, 'about']);

return $router;
