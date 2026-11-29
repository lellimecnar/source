'use client';

import { type FormEvent, useState } from 'react';

import { Button } from '@lellimecnar/ui/button';
import { Input } from '@lellimecnar/ui/input';
import { Label } from '@lellimecnar/ui/label';

export function Notes(): JSX.Element {
	const [draft, setDraft] = useState('');
	const [notes, setNotes] = useState<string[]>([]);
	const [saved, setSaved] = useState(false);

	const onSubmit = (event: FormEvent<HTMLFormElement>): void => {
		event.preventDefault();
		const text = draft.trim();
		if (!text) return;
		setNotes((current) => [...current, text]);
		setDraft('');
		setSaved(true);
	};

	return (
		<div className="flex flex-col gap-4">
			<form className="flex flex-col gap-2" onSubmit={onSubmit}>
				<Label htmlFor="dryrun-note">Note</Label>
				<Input
					id="dryrun-note"
					value={draft}
					onChange={(event) => {
						setDraft(event.target.value);
						setSaved(false);
					}}
				/>
				<Button type="submit" className="self-start">
					Save
				</Button>
				<p role="status" className="text-sm">
					{saved ? 'Saved' : ''}
				</p>
			</form>
			<ul className="list-disc pl-6">
				{notes.map((note, index) => (
					// eslint-disable-next-line react/no-array-index-key -- append-only list without ids
					<li key={index}>{note}</li>
				))}
			</ul>
		</div>
	);
}
