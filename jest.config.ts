/** @type {import('jest').Config} */
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  rootDir: '.',
  moduleNameMapper: {
    '^@/components/(.*)$': './components/$1',
    '^@/lib/(.*)$': './lib/$1',
    '^@/app/(.*)$': './app/$1',
    '^@/python-service/(.*)$': './python-service/$1',
  },
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  collectCoverageFrom: [
    'components/**/*.{ts,tsx}',
    'lib/**/*.{ts,tsx}',
    'app/api/**/*.{ts,tsx}',
    '!node_modules',
    '!**/*.d.ts',
  ],
  testMatch: [
    '<rootDir>/**/*.test.{ts,tsx}',
    '<rootDir>/**/*.spec.{ts,tsx}',
  ],
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json'],
}