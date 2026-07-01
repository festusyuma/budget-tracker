#!/usr/bin/env node
const cdk = require('aws-cdk-lib');
const dynamo = require('aws-cdk-lib/aws-dynamodb');
const { FullStackConstruct } = require('@fy-stack/fullstack-construct');
const { AppType, AppGrant } = require('@fy-stack/types');
const { STSClient, GetCallerIdentityCommand } = require('@aws-sdk/client-sts');
const { type } = require('arktype');

const env = {
  account: process.env.CDK_DEFAULT_ACCOUNT,
  region: process.env.CDK_DEFAULT_REGION,
};

const params = type({
  ENVIRONMENT: 'string',
  WEB_VERSION: 'string = "latest"',
  API_VERSION: 'string = "latest"',
})(process.env);

if (params instanceof type.errors) throw params;

const environment = params.ENVIRONMENT;
const appName = 'budget-tracker';

class AppStack extends cdk.Stack {
  constructor(scope, id, props) {
    super(scope, id, props);

    const isProduction = environment === 'true';
    const cacheOption = { cacheFrom: undefined, cacheTo: undefined };

    if (process.env.GITHUB_ACTIONS === 'true') {
      const cachePayload = { type: 'gha', params: { mode: 'max' } };

      cacheOption.cacheTo = cachePayload;
      cacheOption.cacheFrom = [cachePayload];
      cacheOption.outputs = ['type=docker'];
    }

    const cacheTable = new dynamo.Table(this, 'CacheTable', {
      partitionKey: {
        name: 'key',
        type: dynamo.AttributeType.STRING,
      },
      timeToLiveAttribute: 'expired',
    });

    const app = new FullStackConstruct(this, 'App', {
      environment,
      name: appName,
      ownerArn: props.ownerArn,
      auth: {},
      storage: { retainOnDelete: isProduction, logTable: true },
      lambda: {
        web: {
          type: AppType.NEXT_APP_ROUTER,
          reference: `${props.stackName}-web`,
          version: params.WEB_VERSION,
        },
        api: {
          type: AppType.IMAGE_APP,
          reference: `${props.stackName}-api`,
          version: params.API_VERSION,
          attachment: { secret: true },
          grants: [
            AppGrant.EVENT,
            AppGrant.SECRET,
            AppGrant.STORAGE,
            AppGrant.AUTH,
          ],
        },
      },
      api: {
        routes: {
          '/*': { $resource: 'web' },
          '/api': { $resource: 'api' },
        },
      },
      secret: {
        CACHE_TABLE_NAME: cacheTable.tableName,
        DATABASE_URL: process.env.DATABASE_URL,
        GEMINI_KEY: process.env.GEMINI_KEY,
      },
      outputs: true,
    });

    const apiApp = app.lambda.apps.api;
    if (apiApp) cacheTable.grantFullAccess(apiApp.function);
  }
}

(async () => {
  const sts = new STSClient();
  const res = await sts.send(new GetCallerIdentityCommand());
  if (!res.Arn) throw new Error('caller not found');

  const app = new cdk.App();
  const stackName = `${appName}-${environment}`;

  new AppStack(app, 'infra', {
    env,
    stackName,
    ownerArn: res.Arn,
  });
})();
