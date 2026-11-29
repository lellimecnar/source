// App-level test setup. The shared preset loads jest-dom optionally from the
// config package, where it is not installed; load it from this app instead.
import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

afterEach(() => {
	cleanup();
});
