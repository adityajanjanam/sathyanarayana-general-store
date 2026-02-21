// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom/vitest';

if (!globalThis.window.matchMedia) {
	globalThis.window.matchMedia = (query) => ({
		matches: false,
		media: query,
		onchange: null,
		addListener: () => {},
		removeListener: () => {},
		addEventListener: () => {},
		removeEventListener: () => {},
		dispatchEvent: () => false,
	});
}

if (!globalThis.IntersectionObserver) {
	class IntersectionObserverMock {
		observe() {}
		unobserve() {}
		disconnect() {}
		takeRecords() { return []; }
	}

	globalThis.IntersectionObserver = IntersectionObserverMock;
	globalThis.window.IntersectionObserver = IntersectionObserverMock;
}
