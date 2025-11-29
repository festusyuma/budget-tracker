import {
  AttributeValue,
  DynamoDBClient,
  PutItemCommand,
  QueryCommand,
  ReturnValue,
  UpdateItemCommand,
} from '@aws-sdk/client-dynamodb';
import {
  CacheStore as BaseCacheStore,
  CacheStoreSetOptions,
} from '@nestjs/common/cache';

import type { CacheModuleProps } from './types';

export class CacheStore extends DynamoDBClient implements BaseCacheStore {
  constructor(private readonly options: CacheModuleProps) {
    super();
  }

  async set<T>(key: string, value: T, ttl: number): Promise<void>;
  async set<T>(
    key: string,
    value: T,
    options: CacheStoreSetOptions<T>
  ): Promise<void>;
  async set<T>(
    key: string,
    value: T,
    options?: CacheStoreSetOptions<T> | number
  ): Promise<void> {
    const Item: Record<string, AttributeValue> = {
      key: { S: key },
      value: { S: JSON.stringify(value) },
    };

    let ttl: number | undefined;
    if (typeof options === 'number') {
      ttl = options;
    } else if (options?.ttl) {
      if (typeof options.ttl === 'number') {
        ttl = options.ttl;
      } else ttl = options.ttl(value);
    }

    if (ttl) {
      Item.expired = { N: (Date.now() + ttl).toString() };
    }

    await this.send(
      new PutItemCommand({
        TableName: this.options.tableName,
        Item,
      })
    );
  }

  async get<T>(key: string): Promise<T | undefined> {
    const res = await this.send(
      new QueryCommand({
        TableName: this.options.tableName,
        KeyConditionExpression: '#kn0 = :kv0',
        FilterExpression: 'attribute_not_exists(#n0) OR #n0 > :v0',
        ExpressionAttributeNames: { '#kn0': 'key', '#n0': 'expired' },
        ExpressionAttributeValues: {
          ':kv0': { S: key },
          ':v0': { N: Date.now().toString() },
        },
      })
    );

    const item = res.Items?.[0]?.value?.S;
    if (!item) return;

    return JSON.parse(item);
  }

  async del?(key: string): Promise<void> {
    new UpdateItemCommand({
      TableName: this.options.tableName,
      Key: { key: { S: key } },
      UpdateExpression: 'SET expired = :expired',
      ExpressionAttributeValues: {
        ':expired': { N: Date.now().toString() },
      },
      ReturnValues: ReturnValue.NONE,
    });
  }
}
