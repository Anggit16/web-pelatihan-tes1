<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class RegistrationStatusMail extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(
        public readonly array $registration,
        public readonly string $status,
    ) {}

    public function envelope(): Envelope
    {
        $subject = $this->status === 'Diterima'
            ? 'Pendaftaran Pelatihan Anda Diterima'
            : 'Informasi Status Pendaftaran Pelatihan';

        return new Envelope(subject: $subject);
    }

    public function content(): Content
    {
        return new Content(view: 'emails.registration-status');
    }
}
