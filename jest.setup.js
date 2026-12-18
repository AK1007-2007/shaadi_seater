/**
 * Jest setup file for Shaadi Seating Solver
 * Minimal setup - only mock what's absolutely necessary
 */

// Suppress console.error during tests for cleaner output
const originalConsoleError = console.error
console.error = (...args) => {
  if (/Jest|Mock|setup/.test(args.join(''))) return
  originalConsoleError.apply(console, args)
}

// Mock module resolution for Python service paths
jest.resolveMockModule = function(name) {
  return function() {
    return { __esModule: true, default: {} }
  }
}