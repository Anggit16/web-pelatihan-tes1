<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\RegistrationController;
use App\Http\Controllers\TrainingController;

Route::get('/', function () {
    return view('welcome');
});

Route::prefix('api')->group(function () {
    Route::get('/csrf-token', fn () => response()->json([
        'token' => request()->session()->token(),
    ]));

    Route::post('/admin/login', [AdminController::class, 'login'])
        ->middleware('throttle:5,1')
        ->name('api.admin.login');
    Route::get('/admin/me', [AdminController::class, 'me'])->name('api.admin.me');
    Route::post('/admin/logout', [AdminController::class, 'logout'])
        ->middleware('admin.session')
        ->name('api.admin.logout');

    Route::get('/trainings', [TrainingController::class, 'index'])->name('api.trainings.index');
    Route::get('/trainings/{slug}', [TrainingController::class, 'show'])->name('api.trainings.show');
    Route::post('/registrations', [RegistrationController::class, 'storePublic'])
        ->middleware('throttle:10,1')
        ->name('api.registrations.store');
    Route::middleware('admin.session')->group(function () {
        Route::post('/trainings', [TrainingController::class, 'store'])->name('api.trainings.store');
        Route::put('/trainings/{id}', [TrainingController::class, 'update'])->name('api.trainings.update');
        Route::delete('/trainings/{id}', [TrainingController::class, 'destroy'])->name('api.trainings.destroy');
        Route::get('/admin/registrations', [AdminController::class, 'registrations'])->name('api.admin.registrations.index');
        Route::post('/admin/registrations', [AdminController::class, 'storeRegistration'])->name('api.admin.registrations.store');
        Route::put('/admin/registrations/{id}/status', [AdminController::class, 'updateRegistrationStatus'])
            ->name('api.admin.registrations.status');
        Route::delete('/admin/registrations/{id}', [AdminController::class, 'deleteRegistration'])
            ->name('api.admin.registrations.destroy');
    });
});
