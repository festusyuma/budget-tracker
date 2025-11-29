import { BackendApp } from '../schema/app';

export const subscription = BackendApp.C.SUBSCRIPTIONS;

export const createSubscription = subscription.R.$post_DEFAULT;
export type createSubscription = typeof createSubscription._schema;

export const updateSubscription = subscription.R.$patch_DEFAULT;
export type updateSubscription = typeof updateSubscription._schema;

export const getSubscriptions = subscription.R.$get_DEFAULT;
export type getSubscriptions = typeof getSubscriptions._schema;

export const deleteSubscription = subscription.R['$delete_:SUBSCRIPTION_ID'];
export type deleteSubscription = typeof deleteSubscription._schema;
