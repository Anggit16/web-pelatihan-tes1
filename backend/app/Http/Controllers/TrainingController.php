<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Api\TrainingApiController;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class TrainingController extends Controller
{
    public function __construct(private readonly TrainingApiController $apiController)
    {
    }

    public function index(): JsonResponse
    {
        return $this->apiController->index();
    }

    public function show(string $slug): JsonResponse
    {
        return $this->apiController->show($slug);
    }

    public function store(Request $request): JsonResponse
    {
        return $this->apiController->store($request);
    }

    public function update(Request $request, string $id): JsonResponse
    {
        return $this->apiController->update($request, $id);
    }

    public function destroy(string $id): JsonResponse
    {
        return $this->apiController->destroy($id);
    }
}
