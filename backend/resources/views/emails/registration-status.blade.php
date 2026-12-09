<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Informasi Pendaftaran Pelatihan</title>
</head>
<body style="margin:0;background:#f4f7fb;color:#1e293b;font-family:Arial,sans-serif;line-height:1.6">
    <main style="max-width:600px;margin:32px auto;padding:32px;background:#ffffff;border:1px solid #e2e8f0;border-radius:16px">
        <p style="margin:0;color:#15549a;font-size:13px;font-weight:700;letter-spacing:.06em;text-transform:uppercase">Fresh Consultant</p>
        <h1 style="margin:16px 0 8px;font-size:22px;color:#1e293b">
            @if ($status === 'Diterima')
                Pendaftaran pelatihan diterima
            @else
                Informasi status pendaftaran pelatihan
            @endif
        </h1>
        <p style="margin:0 0 20px">Yth. {{ $registration['applicantName'] }},</p>
        @if ($status === 'Diterima')
            <p>Pengajuan pendaftaran Anda telah diterima. Tim Fresh Consultant akan menghubungi Anda untuk informasi jadwal dan tindak lanjut.</p>
        @else
            <p>Mohon maaf, pengajuan pendaftaran Anda belum dapat kami terima. Silakan hubungi tim Fresh Consultant apabila Anda memerlukan informasi lebih lanjut.</p>
        @endif
        <section style="margin-top:24px;padding:16px;background:#f4f7fb;border:1px solid #e2e8f0;border-radius:12px">
            <p style="margin:0 0 8px"><strong>Program:</strong> {{ $registration['trainingTitle'] }}</p>
            <p style="margin:0 0 8px"><strong>Perusahaan:</strong> {{ $registration['companyName'] }}</p>
            <p style="margin:0 0 8px"><strong>Jumlah peserta:</strong> {{ $registration['participants'] }} orang</p>
            <p style="margin:0"><strong>Status:</strong> {{ $status }}</p>
        </section>
        <p style="margin:24px 0 0">Hormat kami,<br><strong>Fresh Consultant</strong></p>
    </main>
</body>
</html>
