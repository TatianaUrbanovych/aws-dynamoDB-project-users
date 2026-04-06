import * as cdk from 'aws-cdk-lib'
import { NodejsFunction } from 'aws-cdk-lib/aws-lambda-nodejs'
import { Runtime } from 'aws-cdk-lib/aws-lambda'
import { Construct } from 'constructs'
import path from 'path'
import * as apigateway from 'aws-cdk-lib/aws-apigatewayv2'
import * as apigateway_integrations from 'aws-cdk-lib/aws-apigatewayv2-integrations'
// import * as sqs from 'aws-cdk-lib/aws-sqs';
import { DynamoDBStack } from './dynamoDB-stack'

interface UserApiStackProps extends cdk.StackProps {
  dynamoDBStack: DynamoDBStack
}

export class UserApiStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: UserApiStackProps) {
    super(scope, id, props)

    // Create a single Lambda function for all operations
    const userHandler = new NodejsFunction(this, 'UserHandler', {
      runtime: Runtime.NODEJS_22_X,
      entry: path.join(__dirname, '../src/lambda/handler.ts'),
      handler: 'handler',
      functionName: `${this.stackName}-user-handler`,
      environment: {
        TABLE_NAME: props?.dynamoDBStack.usersTable.tableName || '',
      },
      currentVersionOptions: {
        removalPolicy: cdk.RemovalPolicy.DESTROY,
      },
    })

    props?.dynamoDBStack.usersTable.grantReadWriteData(userHandler)

    const httpApi = new apigateway.HttpApi(this, 'UserApi', {
      apiName: 'User API',
      description: 'User Management API',
      corsPreflight: {
        allowOrigins: ['*'],
        allowMethods: [apigateway.CorsHttpMethod.ANY],
        allowHeaders: ['*'],
      },
    })

    // Define routes configuration
    const routes = [
      {
        path: '/users',
        method: apigateway.HttpMethod.GET,
        name: 'GetAllUsers',
      },
      {
        path: '/users',
        method: apigateway.HttpMethod.POST,
        name: 'CreateUser',
      },
      {
        path: '/users/{id}',
        method: apigateway.HttpMethod.GET,
        name: 'GetUser',
      },
      {
        path: '/users/{id}',
        method: apigateway.HttpMethod.PUT,
        name: 'UpdateUser',
      },
      {
        path: '/users/{id}',
        method: apigateway.HttpMethod.DELETE,
        name: 'DeleteUser',
      },
    ]

    // Add all routes
    routes.forEach(({ path, method, name }) => {
      httpApi.addRoutes({
        path,
        methods: [method],
        integration: new apigateway_integrations.HttpLambdaIntegration(
          `${name}Integration`,
          userHandler,
        ),
      })
    })

    // Output the API URL
    new cdk.CfnOutput(this, 'HttpApiUrl', {
      value: httpApi.url ?? '',
      description: 'HTTP API URL',
    })
  }
}
