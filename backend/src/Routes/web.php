<?php
use League\Route\Router;
use App\Controllers\PageController;

$router = new Router();
$controller = new PageController();

$router->get('/', [$controller, 'index']);
$router->get('/about', [$controller, 'about']);
$router->get('/404', [$controller, 'notFound']);
$router->get('/405', [$controller, 'methodNotAllowed']);
$router->get('/500', [$controller, 'internalError']);

return $router;
