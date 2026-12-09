<?php

namespace App\Http\Controllers\Api;

use App\Mail\RegistrationStatusMail;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Throwable;

class RegistrationApiController
{
    public function index(): JsonResponse
    {
        $registrations = DB::table('registrations')
            ->orderByDesc('created_at')
            ->get()
            ->map(fn (object $row) => $this->toArray($row))
            ->values();

        return response()->json(['data' => $registrations]);
    }

    public function storePublic(Request $request): JsonResponse
    {
        $payload = $this->validatedPayload($request);
        $payload['source'] = $request->validate([
            'source' => ['required', Rule::in(['Detail Pelatihan', 'Wizard In-House'])],
        ])['source'];

        return $this->insertRegistration($payload, 'Menunggu');
    }

    public function storeManual(Request $request): JsonResponse
    {
        return $this->insertRegistration($this->validatedPayload($request), 'Menunggu', 'Input Admin');
    }

    public function updateStatus(Request $request, string $id): JsonResponse
    {
        $validated = $request->validate([
            'status' => ['required', Rule::in(['Menunggu', 'Diterima', 'Ditolak'])],
        ]);
        $registration = DB::table('registrations')->where('id', $id)->first();

        if (! $registration) {
            return response()->json(['message' => 'Data pendaftaran tidak ditemukan.'], 404);
        }

        $status = $validated['status'];
        if ($registration->status !== $status) {
            DB::table('registrations')->where('id', $id)->update([
                'status' => $status,
                'status_email_sent_at' => null,
                'updated_at' => now(),
            ]);
            $registration = DB::table('registrations')->where('id', $id)->first();
        }

        $emailSent = null;
        $emailMessage = null;
        if (in_array($status, ['Diterima', 'Ditolak'], true) && $registration->status_email_sent_at === null) {
            try {
                Mail::to($registration->email)->send(
                    new RegistrationStatusMail($this->toArray($registration), $status)
                );
                DB::table('registrations')->where('id', $id)->update([
                    'status_email_sent_at' => now(),
                    'updated_at' => now(),
                ]);
                $emailSent = true;
                $emailMessage = 'Email pemberitahuan status berhasil dikirim.';
                $registration = DB::table('registrations')->where('id', $id)->first();
            } catch (Throwable $exception) {
                Log::error('Gagal mengirim email status pendaftaran.', [
                    'registration_id' => $id,
                    'recipient' => $registration->email,
                    'exception' => $exception->getMessage(),
                ]);
                $emailSent = false;
                $emailMessage = 'Status tersimpan, tetapi email gagal dikirim. Periksa konfigurasi SMTP dan kirim ulang.';
            }
        }

        return response()->json([
            'data' => $this->toArray($registration),
            'email_sent' => $emailSent,
            'email_message' => $emailMessage,
        ]);
    }

    public function destroy(string $id): JsonResponse
    {
        $deleted = DB::table('registrations')->where('id', $id)->delete();

        if ($deleted === 0) {
            return response()->json(['message' => 'Data pendaftaran tidak ditemukan.'], 404);
        }

        return response()->json(['message' => 'Data pendaftaran berhasil dihapus.']);
    }

    private function insertRegistration(array $payload, string $status, ?string $source = null): JsonResponse
    {
        $now = now();
        $id = (string) Str::uuid();

        DB::table('registrations')->insert([
            'id' => $id,
            'source' => $source ?? $payload['source'],
            'training_title' => $payload['trainingTitle'],
            'applicant_name' => $payload['applicantName'],
            'pic_position' => $payload['picPosition'] ?? null,
            'company_name' => $payload['companyName'],
            'email' => strtolower($payload['email']),
            'phone' => $payload['phone'],
            'participants' => (int) $payload['participants'],
            'method' => $payload['method'],
            'city_location' => $payload['cityLocation'],
            'preferred_date' => $payload['preferredDate'] ?? null,
            'notes' => $payload['notes'] ?? null,
            'status' => $status,
            'status_email_sent_at' => null,
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        $registration = DB::table('registrations')->where('id', $id)->first();

        return response()->json(['data' => $this->toArray($registration)], 201);
    }

    private function validatedPayload(Request $request): array
    {
        return $request->validate([
            'trainingTitle' => ['required', 'string', 'min:3', 'max:255'],
            'applicantName' => ['required', 'string', 'min:3', 'max:191'],
            'picPosition' => ['nullable', 'string', 'max:191'],
            'companyName' => ['required', 'string', 'min:2', 'max:191'],
            'email' => ['required', 'email', 'max:254'],
            'phone' => ['required', 'string', 'min:10', 'max:40'],
            'participants' => ['required', 'integer', 'min:1', 'max:65535'],
            'method' => ['required', 'string', 'max:100'],
            'cityLocation' => ['required', 'string', 'min:2', 'max:191'],
            'preferredDate' => ['nullable', 'string', 'max:191'],
            'notes' => ['nullable', 'string', 'max:5000'],
            'source' => ['sometimes', 'string', 'max:100'],
        ]);
    }

    private function toArray(object $row): array
    {
        return [
            'id' => $row->id,
            'source' => $row->source,
            'trainingTitle' => $row->training_title,
            'applicantName' => $row->applicant_name,
            'picPosition' => $row->pic_position,
            'companyName' => $row->company_name,
            'email' => $row->email,
            'phone' => $row->phone,
            'participants' => (int) $row->participants,
            'method' => $row->method,
            'cityLocation' => $row->city_location,
            'preferredDate' => $row->preferred_date,
            'notes' => $row->notes,
            'status' => $row->status,
            'statusEmailSentAt' => $row->status_email_sent_at,
            'createdAt' => $row->created_at,
        ];
    }
}
