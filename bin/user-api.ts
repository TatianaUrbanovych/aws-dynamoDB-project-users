#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib/core'
import { UserApiStack } from '../lib/user-api-stack'
import { DynamoDBStack } from '../lib/dynamoDB-stack'

const app = new cdk.App()

const dynamoDBStack = new DynamoDBStack(app, 'DynamoDBStack', {})
const usersApiStack = new UserApiStack(app, 'UserApiStack', { dynamoDBStack })
usersApiStack.addDependency(dynamoDBStack)
