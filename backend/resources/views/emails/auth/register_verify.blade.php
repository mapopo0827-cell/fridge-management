@extends('emails.layouts.app')

@section('title', 'メールアドレス認証')

@section('content')
<p>以下のリンクからメール認証を完了してください。</p>

<p style="margin:20px 0;">
    <a href="{{ $verifyUrl }}"
        style="display:inline-block;padding:12px 20px;background:#4f46e5;color:#fff;text-decoration:none;border-radius:6px;">
        メール認証を完了する
    </a>
</p>

<p>このリンクは{{ $ttl }}分で有効期限切れになります。</p>
@endsection