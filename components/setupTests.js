require('@testing-library/jest-dom');

// Mock DOM environment for testing
const mockElement = {
  textContent: '',
  setAttribute: jest.fn(),
  getAttribute: jest.fn(),
  contains: jest.fn().mockReturnValue(false)
};

const mockHead = {
  contains: jest.fn().mockReturnValue(false),
  appendChild: jest.fn(),
  removeChild: jest.fn()
};

// Set up document mock
Object.defineProperty(global, 'document', {
  writable: true,
  value: {
    createElement: jest.fn().mockReturnValue(mockElement),
    head: mockHead,
    body: mockElement
  }
});