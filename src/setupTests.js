// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';

// jsdom (the fake browser used by tests) cannot scroll, but React Router's
// <ScrollRestoration /> calls window.scrollTo on every page.
window.scrollTo = () => {};
