<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

Route::view('/clientarea', 'clientarea');

Route::view('/clientarea/{path}', 'clientarea')
    ->where('path', '.*');