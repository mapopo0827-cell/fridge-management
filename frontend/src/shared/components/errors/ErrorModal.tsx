'use client';

import { useCallback, useEffect, useRef } from 'react';
import { CircleAlert, X } from 'lucide-react';
import { Button, Typography } from '@/shared/components';
import { useErrorModal } from '@/shared/stores/errorModalStore';

export const ErrorModal = () => {
	const { isOpen, title, messages, close } = useErrorModal();
	const dialogRef = useRef<HTMLDivElement>(null);

	const handleKeyDown = useCallback(
		(e: KeyboardEvent) => {
			if (e.key === 'Escape') {
				close();
			}
		},
		[close],
	);

	useEffect(() => {
		if (!isOpen) return;
		document.addEventListener('keydown', handleKeyDown);
		dialogRef.current?.focus();
		return () => document.removeEventListener('keydown', handleKeyDown);
	}, [isOpen, handleKeyDown]);

	if (!isOpen) {
		return null;
	}

	return (
		<div
			className="fixed inset-0 z-70 flex items-center justify-center bg-black/30 backdrop-blur-[2px] p-4"
			onClick={close}
			role="presentation"
		>
			<div
				ref={dialogRef}
				role="dialog"
				aria-modal="true"
				aria-labelledby="error-modal-title"
				tabIndex={-1}
				className="w-full max-w-md rounded-2xl bg-white shadow-xl outline-none"
				onClick={(e) => e.stopPropagation()}
			>
				{/* ヘッダ */}
				<div className="flex items-start justify-between px-7 pt-7 pb-0">
					<div className="flex items-start gap-4">
						<div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-500">
							<CircleAlert size={20} strokeWidth={1.75} />
						</div>
						<div>
							<Typography variant="label" unstableClassName="text-[17px]" id="error-modal-title">
								{title}
							</Typography>
							<Typography variant="caption" intent="muted" unstableClassName="mt-1">
								以下の内容を確認してください
							</Typography>
						</div>
					</div>
					<button
						type="button"
						onClick={close}
						aria-label="エラーモーダルを閉じる"
						className="-mt-1 -mr-1 rounded-lg p-2 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
					>
						<X size={18} />
					</button>
				</div>

				{/* メッセージ */}
				<div className="max-h-64 overflow-y-auto px-7 py-5">
					<div className="rounded-xl border border-gray-200 bg-gray-50/70">
						<ul className="divide-y divide-gray-200/60">
							{messages.map((message, index) => (
								<li
									key={`${message}-${index}`}
									className="flex items-start gap-2.5 px-4 py-3 text-[15px] leading-relaxed text-gray-700"
								>
									<span className="mt-2 block h-1.5 w-1.5 shrink-0 rounded-full bg-red-400" />
									{message}
								</li>
							))}
						</ul>
					</div>
				</div>

				{/* フッタ */}
				<div className="flex justify-end border-t border-gray-100 px-7 py-4">
					<Button type="button" onClick={close} variant="solid" intent="primary" size="sm">
						閉じる
					</Button>
				</div>
			</div>
		</div>
	);
};
