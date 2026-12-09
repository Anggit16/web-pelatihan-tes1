<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Api\AdminApiController;
use App\Http\Controllers\Api\RegistrationApiController;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    public function __construct(
        private readonly AdminApiController $apiController,
        private readonly RegistrationApiController $registrationApiController,
    ) {}

    public function login(Request $request): JsonResponse
    {
        return $this->apiController->login($request);
    }

    public function me(Request $request): JsonResponse
    {
        return $this->apiController->me($request);
    }

    public function logout(Request $request): JsonResponse
    {
        return $this->apiController->logout($request);
    }

    public function registrations(): JsonResponse
    {
        return $this->registrationApiController->index();
    }

    public function storeRegistration(Request $request): JsonResponse
    {
        return $this->registrationApiController->storeManual($request);
    }

    public function updateRegistrationStatus(Request $request, string $id): JsonResponse
    {
        return $this->registrationApiController->updateStatus($request, $id);
    }

    public function deleteRegistration(string $id): JsonResponse
    {
        return $this->registrationApiController->destroy($id);
    }
}
