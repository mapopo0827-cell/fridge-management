@extends('emails.layouts.app')

@section('title', 'パスワードリセット')

@section('content')
<p>以下のリンクからパスワードリセットを完了してください。</p>

<p style="margin:20px 0;">
    <a href="{{ $resetUrl }}"
        style="display:inline-block;padding:12px 20px;background:#4f46e5;color:#fff;text-decoration:none;border-radius:6px;">
        パスワードを再設定する
    </a>
</p>

<p>このリンクは{{ $ttl }}分で有効期限切れになります。</p>
@endsection