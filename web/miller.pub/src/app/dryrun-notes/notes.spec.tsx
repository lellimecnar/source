import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { Notes } from './notes';

describe('Notes', () => {
	beforeEach(() => {
		window.localStorage.clear();
	});

	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it('shows a saved note in the list and says Saved', async () => {
		const user = userEvent.setup();
		render(<Notes />);

		await user.type(screen.getByLabelText('Note'), 'river');
		await user.click(screen.getByRole('button', { name: 'Save' }));

		const items = screen.getAllByRole('listitem');
		expect(items).toHaveLength(1);
		expect(items[0]).toHaveTextContent('river');
		expect(screen.getByRole('status')).toHaveTextContent('Saved');
	});

	it('does not save an empty note', async () => {
		const user = userEvent.setup();
		render(<Notes />);

		await user.click(screen.getByRole('button', { name: 'Save' }));

		expect(screen.queryAllByRole('listitem')).toHaveLength(0);
	});

	it('does not say Saved when the browser refuses to store the note', async () => {
		// happy-dom's Storage is a Proxy that vi.spyOn cannot restore cleanly,
		// so stand in a whole storage that refuses writes.
		vi.stubGlobal('localStorage', {
			getItem: () => null,
			setItem: () => {
				throw new DOMException('Quota exceeded', 'QuotaExceededError');
			},
		});
		const user = userEvent.setup();
		render(<Notes />);

		await user.type(screen.getByLabelText('Note'), 'river');
		await user.click(screen.getByRole('button', { name: 'Save' }));

		expect(screen.getByRole('status')).toHaveTextContent(
			'Not saved: this browser did not store the note.',
		);
		expect(screen.queryAllByRole('listitem')).toHaveLength(0);
		expect(screen.getByLabelText('Note')).toHaveValue('river');
	});

	it('ignores stored data that is not a list of notes', async () => {
		window.localStorage.setItem('dryrun-notes', '{"not":"a list"}');
		render(<Notes />);

		expect(await screen.findByRole('list')).toBeEmptyDOMElement();
	});
});
