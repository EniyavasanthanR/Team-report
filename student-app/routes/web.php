<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

Route::get('/hello', function () {
    return 'Hello Laravel';
});

Route::get('/about', function () {
    return 'This is my first Laravel application';
});

Route::get('/students/{id}', function ($id) {
    return "Student ID: $id";
});