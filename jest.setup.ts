/**
 * Jest setup file for Shaadi Seating Solver
 */

// Mock Next.js module imports
const mockNextNavigate = jest.fn()
const mockNextRouter = {
  replace: mockNextNavigate,
  push: mockNextNavigate,
  back: mockNextNavigate,
}

jest.mock('next/navigation', () => ({
  useNavigate: () => mockNextNavigate,
  useRouter: () => ({ ...mockNextRouter, ...useRouter() }),
}))

// Mock next-auth
jest.mock('next-auth/react', () => ({
  useSession: () => ({ data: { session: null }, status: 'unknown' }),
  useAuth: () => ({ session: null }),
}))

// Mock Recharts
jest.mock('recharts', () => ({
  BarChart: ({ children }) => <div>{children}</div>),
  Bar: ({ dataKey, name, fill }) => <div dataKey={dataKey} name={name} style={{ fill }} />),
  XAxis: () => <div />),
  YAxis: () => <div />),
  Tooltip: () => <div />),
  ResponsiveContainer: ({ children }) => <div>{children}</div>),
}))

// Mock Three.js
jest.mock('three', () => {
  const actual = jest.requireActual('three')
  return {
    ...actual,
    Vector3: actual.Vector3,
    Vector2: actual.Vector2,
    Color: actual.Color,
    CubeGeometry: actual.BoxGeometry,
    SphereGeometry: actual.SphereGeometry,
    TorusGeometry: actual.TorusGeometry,
    CylinderGeometry: actual.CylinderGeometry,
    PlaneGeometry: actual.PlaneGeometry,
    MeshStandardMaterial: actual.MeshStandardMaterial,
    MeshBasicMaterial: actual.MeshBasicMaterial,
    Group: actual.Group,
    Scene: actual.Scene,
    PerspectiveCamera: actual.PerspectiveCamera,
    WebGLRenderer: actual.WebGLRenderer,
    Fog: actual.Fog,
    ColorManagement: actual.ColorManagement,
  }
})

// Mock Framer Motion
jest.mock('framer-motion', () => ({
  useMotionValue: () => ({}),
  useAnimation: () => ({}),
  animate: () => Promise.resolve(),
  variants: {} ,
}))

// Mock DynamoDB DocumentClient
jest.mock('aws-sdk/clients/dynamodbdocumentclient', () => ({
  DynamoDBDocumentClient: function() {
    return {
      send: jest.fn().mockResolvedValue({ Item: null }),
      query: jest.fn().mockResolvedValue({ Items: [] }),
      put: jest.fn().mockResolvedValue({}),
      update: jest.fn().mockResolvedValue({}),
      delete: jest.fn().mockResolvedValue({}),
    }
  },
}))

// Mock AWS SDK
jest.mock('aws-sdk', () => {
  const actual = require('aws-sdk')
  return {
    ...actual,
    CognitoIdentityServiceProvider: actual.CognitoIdentityServiceProvider,
    CognitoIdentity: actual.CognitoIdentity,
    Lambda: actual.Lambda,
    StepFunctions: actual.StepFunctions,
    SNS: actual.SNS,
    S3: actual.S3,
    DynamoDB: actual.DynamoDB,
  }
}))

// Mock formidable for CSV parsing
jest.mock('formidable', () => {
  return {
    parse: jest.fn().mockResolvedValue({
      fields: {},
      files: { file: { name: 'test.csv', path: '/tmp/test.csv' } },
    }),
  }
}))