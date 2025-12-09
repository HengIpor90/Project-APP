<?php

use Illuminate\Support\Facades\Route;


Route::get('/{any}', function () {
    return view('app'); // This is your main React container view
})->where('any', '.*');