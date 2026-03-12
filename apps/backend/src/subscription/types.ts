import { BackendApp } from '../schema/app';

export const subscription = BackendApp.C.subscriptions;

export const createSubscription = subscription.R.post_default;
export type createSubscription = typeof createSubscription._schema;

export const updateSubscription = subscription.R.patch_default;
export type updateSubscription = typeof updateSubscription._schema;

export const getSubscriptions = subscription.R.get_default;
export type getSubscriptions = typeof getSubscriptions._schema;

export const deleteSubscription = subscription.R.delete_$subscription_id;
export type deleteSubscription = typeof deleteSubscription._schema;
