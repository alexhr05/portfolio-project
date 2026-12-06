// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';
import { TextEncoder, TextDecoder } from 'util';

// React Router v7 uses TextEncoder/TextDecoder. Every real browser has them,
// but the older jsdom in Create React App's Jest doesn't, so borrow Node's.
Object.assign(global, { TextEncoder, TextDecoder });

// jsdom (the fake browser used by tests) cannot scroll, but React Router's
// <ScrollRestoration /> calls window.scrollTo on every page.
window.scrollTo = () => {};
