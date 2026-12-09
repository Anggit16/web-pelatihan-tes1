<?php

namespace App\Http\Controllers\Api;

use Illuminate\Database\QueryException;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class TrainingApiController
{
    public function index(): JsonResponse
    {
        $trainings = DB::table('trainings')
            ->orderByDesc('created_at')
            ->get()
            ->map(fn (object $row) => $this->toArray($row))
            ->values();

        return response()->json(['data' => $trainings]);
    }

    public function show(string $slug): JsonResponse
    {
        $training = DB::table('trainings')->where('slug', $slug)->first();

        if (! $training) {
            return response()->json(['message' => 'Program pelatihan tidak ditemukan.'], 404);
        }

        return response()->json(['data' => $this->toArray($training)]);
    }

    public function store(Request $request): JsonResponse
    {
        $payload = $this->validatedPayload($request);
        $now = now();
        $id = (string) Str::uuid();

        try {
            DB::table('trainings')->insert([
                'id' => $id,
                ...$this->toColumns($payload),
                'created_at' => $now,
                'updated_at' => $now,
            ]);
        } catch (QueryException $exception) {
            if ($this->isDuplicateKey($exception)) {
                return response()->json(['message' => 'Slug pelatihan sudah digunakan. Ubah judul kartu lalu simpan kembali.'], 422);
            }

            throw $exception;
        }

        $training = DB::table('trainings')->where('id', $id)->first();

        return response()->json(['data' => $this->toArray($training)], 201);
    }

    public function update(Request $request, string $id): JsonResponse
    {
        if (! DB::table('trainings')->where('id', $id)->exists()) {
            return response()->json(['message' => 'Program pelatihan tidak ditemukan.'], 404);
        }

        $payload = $this->validatedPayload($request, $id);

        try {
            DB::table('trainings')->where('id', $id)->update([
                ...$this->toColumns($payload),
                'updated_at' => now(),
            ]);
        } catch (QueryException $exception) {
            if ($this->isDuplicateKey($exception)) {
                return response()->json(['message' => 'Slug pelatihan sudah digunakan. Ubah judul kartu lalu simpan kembali.'], 422);
            }

            throw $exception;
        }

        $training = DB::table('trainings')->where('id', $id)->first();

        return response()->json(['data' => $this->toArray($training)]);
    }

    public function destroy(string $id): JsonResponse
    {
        $deleted = DB::table('trainings')->where('id', $id)->delete();

        if ($deleted === 0) {
            return response()->json(['message' => 'Program pelatihan tidak ditemukan.'], 404);
        }

        return response()->json(['message' => 'Program pelatihan berhasil dihapus.']);
    }

    private function validatedPayload(Request $request, ?string $currentId = null): array
    {
        return $request->validate([
            'slug' => [
                'required', 'string', 'max:191',
                Rule::unique('trainings', 'slug')->ignore($currentId, 'id'),
            ],
            'title' => ['required', 'string', 'min:5', 'max:255'],
            'shortTitle' => ['required', 'string', 'min:3', 'max:191'],
            'type' => ['required', Rule::in(['sertifikasi', 'non-sertifikasi'])],
            'typeLabel' => ['required', 'string', 'max:100'],
            'category' => ['required', 'string', 'max:191'],
            'certification' => ['required', 'string', 'max:191'],
            'method' => ['required', 'string', 'max:100'],
            'location' => ['required', 'string', 'max:191'],
            'dateRange' => ['required', 'string', 'max:191'],
            'duration' => ['required', 'string', 'max:100'],
            'price' => ['required', 'string', 'max:100'],
            'quota' => ['required', 'string', 'max:100'],
            'image' => ['required', 'string', 'max:1000'],
            'summary' => ['required', 'string', 'min:15'],
            'description' => ['required', 'array', 'min:1'],
            'description.*' => ['required', 'string'],
            'modules' => ['present', 'array'],
            'modules.*.title' => ['required', 'string', 'max:191'],
            'modules.*.duration' => ['required', 'string', 'max:100'],
            'modules.*.topics' => ['present', 'array'],
            'modules.*.topics.*' => ['required', 'string'],
            'requirements' => ['present', 'array'],
            'requirements.*' => ['required', 'string'],
            'facilities' => ['present', 'array'],
            'facilities.*' => ['required', 'string'],
            'trainingMethods' => ['present', 'array'],
            'trainingMethods.*.title' => ['required', 'string', 'max:191'],
            'trainingMethods.*.detail' => ['required', 'string'],
            'schedules' => ['present', 'array'],
            'schedules.*.batch' => ['required', 'string', 'max:191'],
            'schedules.*.date' => ['required', 'string', 'max:191'],
            'schedules.*.location' => ['required', 'string', 'max:191'],
            'schedules.*.method' => ['required', 'string', 'max:100'],
            'schedules.*.status' => ['required', 'string', 'max:100'],
        ]);
    }

    private function toColumns(array $payload): array
    {
        return [
            'slug' => $payload['slug'],
            'title' => $payload['title'],
            'short_title' => $payload['shortTitle'],
            'type' => $payload['type'],
            'type_label' => $payload['typeLabel'],
            'category' => $payload['category'],
            'certification' => $payload['certification'],
            'method' => $payload['method'],
            'location' => $payload['location'],
            'date_range' => $payload['dateRange'],
            'duration' => $payload['duration'],
            'price' => $payload['price'],
            'quota' => $payload['quota'],
            'image' => $payload['image'],
            'summary' => $payload['summary'],
            'description' => $this->encode($payload['description']),
            'modules' => $this->encode($payload['modules']),
            'requirements' => $this->encode($payload['requirements']),
            'facilities' => $this->encode($payload['facilities']),
            'training_methods' => $this->encode($payload['trainingMethods']),
            'schedules' => $this->encode($payload['schedules']),
        ];
    }

    private function toArray(object $row): array
    {
        return [
            'id' => $row->id,
            'slug' => $row->slug,
            'title' => $row->title,
            'shortTitle' => $row->short_title,
            'type' => $row->type,
            'typeLabel' => $row->type_label,
            'category' => $row->category,
            'certification' => $row->certification,
            'method' => $row->method,
            'location' => $row->location,
            'dateRange' => $row->date_range,
            'duration' => $row->duration,
            'price' => $row->price,
            'quota' => $row->quota,
            'image' => $row->image,
            'summary' => $row->summary,
            'description' => $this->decode($row->description),
            'modules' => $this->decode($row->modules),
            'requirements' => $this->decode($row->requirements),
            'facilities' => $this->decode($row->facilities),
            'trainingMethods' => $this->decode($row->training_methods),
            'schedules' => $this->decode($row->schedules),
        ];
    }

    private function encode(array $value): string
    {
        return json_encode($value, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
    }

    private function decode(?string $value): array
    {
        $decoded = json_decode($value ?? '[]', true);

        return is_array($decoded) ? $decoded : [];
    }

    private function isDuplicateKey(QueryException $exception): bool
    {
        return in_array((string) ($exception->errorInfo[1] ?? ''), ['1062', '19'], true);
    }
}
