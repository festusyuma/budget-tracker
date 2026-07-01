#!/usr/bin/env node
const cdk = require('aws-cdk-lib');
const {
  ImageAppContainer,
  NextAppRouterCode,
} = require('@fy-stack/app-construct');
const { STSClient, GetCallerIdentityCommand } = require('@aws-sdk/client-sts');
const { type } = require('arktype');

const env = {
  account: process.env.CDK_DEFAULT_ACCOUNT,
  region: process.env.CDK_DEFAULT_REGION,
};

const params = type({ ENVIRONMENT: 'string' })(process.env);

if (params instanceof type.errors) throw params;

const environment = params.ENVIRONMENT;
const appName = 'budget-tracker';

class ApiAppStack extends cdk.Stack {
  constructor(scope, id, props) {
    super(scope, id, props);

    new ImageAppContainer(this, 'App', {
      output: './apps/backend',
      version: '1.0.1082',
      cmd: ['node', 'main.js'],
      container: {
        file: 'docker-files/api.Dockerfile',
      },
    });
  }
}

class WebAppStack extends cdk.Stack {
  constructor(scope, id, props) {
    super(scope, id, props);

    new NextAppRouterCode(this, 'App', {
      output: './apps/customer-web',
      version: '0.0.22',
      cmd: 'node apps/customer-web/server.js',
    });
  }
}

(async () => {
  const sts = new STSClient();
  const res = await sts.send(new GetCallerIdentityCommand());
  if (!res.Arn) throw new Error('caller not found');

  const app = new cdk.App();
  const stackName = `${appName}-${environment}`;

  new ApiAppStack(app, 'api', {
    env,
    stackName: `${stackName}-api`,
    ownerArn: res.Arn,
  });

  new WebAppStack(app, 'web', {
    env,
    stackName: `${stackName}-web`,
    ownerArn: res.Arn,
  });
})();
