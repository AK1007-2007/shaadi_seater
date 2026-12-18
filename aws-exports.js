const awsConfig = {
  "Auth": {
    "mandatory": true,
    "region": "us-east-1",
    "userPoolId": "us-east-1_XYZ1234567",
    "userPoolClientId": "abcdef1234567890abcdef",
    "identityPoolId": "us-east-1:12345678-1234-1234-1234-123456789012",
    "cognitoIdentityPoolId": "us-east-1:12345678-1234-1234-1234-123456789012"
  },
  "API": {
    "endpoint": "https://api.yourdomain.com",
    "region": "us-east-1"
  },
  "Analytics": {
    "mandatory": false,
    "region": "us-east-1",
    "dataset": "default"
  }
}

export default awsConfig