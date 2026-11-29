'use client';

import { type FormEvent, useEffect, useState } from 'react';

import { Button } from '@lellimecnar/ui/button';
import { Input } from '@lellimecnar/ui/input';
import { Label } from '@lellimecnar/ui/label';

// Notes live in the visitor's own browser storage (localStorage), so they
// survive a reload in the same profile and are absent in any other profile.
const STORAGE_KEY = 'dryrun-notes';

function readStoredNotes(): string[] {
	try {
		const parsed: unknown = JSON.parse(
			window.localStorage.getItem(STORAGE_KEY) ?? '[]',
		);
		return Array.isArray(parsed)
			? parsed.filter((note): note is string => typeof note === 'string')
			: [];
	} catch {
		// Storage unavailable (blocked, private mode) or unreadable data.
		return [];
	}
}

/** Returns true only when the browser accepted the write. */
function writeStoredNotes(notes: string[]): boolean {
	try {
		window.localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
		return true;
	} catch {
		return false;
	}
}

type SaveState = 'idle' | 'saved' | 'failed';

const STATUS_TEXT: Record<SaveState, string> = {
	idle: '',
	saved: 'Saved',
	failed: 'Not saved: this browser did not store the note.',
};

// Scoped contrast fix (WCAG 2.2 SC 1.4.11): the shared primitives' default
// ring-ring / border-input tokens fall below 3:1 against the page, so the Note
// border and both focus rings use the foreground colour in each theme.
const FOCUS_RING = 'focus-visible:ring-foreground';

export function Notes(): JSX.Element {
	const [draft, setDraft] = useState('');
	const [notes, setNotes] = useState<string[]>([]);
	const [saveState, setSaveState] = useState<SaveState>('idle');

	useEffect(() => {
		setNotes(readStoredNotes());
	}, []);

	const onSubmit = (event: FormEvent<HTMLFormElement>): void => {
		event.preventDefault();
		const text = draft.trim();
		if (!text) return;
		const next = [...readStoredNotes(), text];
		if (!writeStoredNotes(next)) {
			setSaveState('failed');
			return;
		}
		setNotes(next);
		setDraft('');
		setSaveState('saved');
	};

	return (
		<div className="flex min-w-0 flex-col gap-4">
			<form className="flex flex-col gap-2" onSubmit={onSubmit}>
				<Label htmlFor="dryrun-note">Note</Label>
				<Input
					id="dryrun-note"
					className={`border-foreground ${FOCUS_RING}`}
					value={draft}
					onChange={(event) => {
						setDraft(event.target.value);
						setSaveState('idle');
					}}
				/>
				<Button type="submit" className={`self-start ${FOCUS_RING}`}>
					Save
				</Button>
				<p role="status" className="text-sm">
					{STATUS_TEXT[saveState]}
				</p>
			</form>
			<ul className="list-disc pl-6 [overflow-wrap:anywhere]">
				{notes.map((note, index) => (
					// eslint-disable-next-line react/no-array-index-key -- append-only list without ids
					<li key={index}>{note}</li>
				))}
			</ul>
		</div>
	);
}
