import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { Notes } from './notes';

describe('Notes', () => {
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
});
