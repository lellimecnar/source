import { Notes } from './notes';

export const metadata = { title: 'Dry-run notes', robots: { index: false } };

export default function DryrunNotesPage(): JSX.Element {
	return (
		<main className="container mx-auto max-w-xl py-8">
			<h1 className="mb-4 text-2xl font-semibold">Notes</h1>
			<Notes />
		</main>
	);
}
