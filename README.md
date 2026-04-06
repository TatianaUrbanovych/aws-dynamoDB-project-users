# User API

A simple AWS CDK TypeScript project that deploys a serverless user management API backed by DynamoDB.

## Project Overview

This project provisions:

- An AWS Lambda function implemented in `src/lambda/handler.ts`
- An Amazon API Gateway HTTP API with REST-style routes
- An Amazon DynamoDB table named `UsersTable`

The API supports basic user CRUD operations:

- `GET /users` — list all users
- `POST /users` — create a new user
- `GET /users/{id}` — fetch a user by ID
- `PUT /users/{id}` — update a user by ID
- `DELETE /users/{id}` — delete a user by ID

## Architecture

- `lib/dynamoDB-stack.ts` creates the DynamoDB table.
- `lib/user-api-stack.ts` creates the Lambda function and HTTP API routes.
- `bin/user-api.ts` wires the stacks together and declares deployment order.
- `src/lambda/handler.ts` implements request routing and DynamoDB operations.

## Requirements

- Node.js 18+ (or compatible runtime)
- npm
- AWS CDK v2
- AWS credentials configured in your shell or environment

## Setup

Install dependencies:

```bash
npm install
```

Compile TypeScript:

```bash
npm run build
```

Run tests:

```bash
npm run test
```

## Deploy

Deploy the application with CDK:

```bash
npx cdk deploy
```

If you want to see changes before deployment:

```bash
npx cdk diff
```

Generate the CloudFormation template:

```bash
npx cdk synth
```

## Local Development

Watch and rebuild TypeScript on file changes:

```bash
npm run watch
```

## API Usage

After deployment, CDK outputs the HTTP API URL.

Example requests:

Create a user:

```bash
curl -X POST "$API_URL/users" \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe","email":"jane.doe@example.com"}'
```

Get all users:

```bash
curl "$API_URL/users"
```

Get a user by ID:

```bash
curl "$API_URL/users/<id>"
```

Update a user:

```bash
curl -X PUT "$API_URL/users/<id>" \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe","email":"jane.new@example.com"}'
```

Delete a user:

```bash
curl -X DELETE "$API_URL/users/<id>"
```

## Notes

- The Lambda handler uses a single function for all HTTP routes.
- DynamoDB table access is granted with read/write permissions.
- The current `GET /users/{id}` implementation returns a simple message when a user is found.
- The DynamoDB table is configured with `PAY_PER_REQUEST` billing and a `DESTROY` removal policy for easy cleanup.

## License

This project is provided as-is. Modify it as needed for your application.
