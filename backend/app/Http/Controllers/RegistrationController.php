<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Api\RegistrationApiController;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class RegistrationController extends Controller
{
    public function __construct(private readonly RegistrationApiController $apiController) {}

    public function storePublic(Request $request): JsonResponse
    {
        return $this->apiController->storePublic($request);
    }
}
