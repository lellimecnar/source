// Acceptance checks for D1-T1 (/dryrun-notes). Each "browser context" is a
// fresh render of the page; the visitor's browser storage is localStorage,
// shared between contexts of the same profile and cleared for another profile.
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';

import DryrunNotesPage from '../src/app/dryrun-notes/page';

async function saveNote(text: string): Promise<void> {
	const user = userEvent.setup();
	await user.type(screen.getByLabelText('Note'), text);
	await user.click(screen.getByRole('button', { name: 'Save' }));
	await screen.findByText('Saved');
}

async function readNotes(): Promise<string[]> {
	const list = await screen.findByRole('list');
	// Restored notes load after mount; give the effect a turn.
	await new Promise((resolve) => setTimeout(resolve, 0));
	return within(list)
		.queryAllByRole('listitem')
		.map((item) => item.textContent ?? '');
}

describe('D1-T1 /dryrun-notes acceptance', () => {
	beforeEach(() => {
		window.localStorage.clear();
	});

	it('AC1: a saved note is shown exactly once after reopening with the same storage', async () => {
		const first = render(<DryrunNotesPage />);
		await saveNote('river');
		first.unmount();

		render(<DryrunNotesPage />);
		expect(await readNotes()).toEqual(['river']);
	});

	it('AC2: a different profile with empty storage shows no river', async () => {
		const first = render(<DryrunNotesPage />);
		await saveNote('river');
		first.unmount();

		window.localStorage.clear(); // another browser profile
		render(<DryrunNotesPage />);
		expect(await readNotes()).not.toContain('river');
	});
});
