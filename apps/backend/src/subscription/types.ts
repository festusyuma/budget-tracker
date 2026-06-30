import { BackendApp } from '../schema/app';

export const subscription = BackendApp.C.subscriptions;

export const createSubscription = subscription.R.default.POST;
export type createSubscription = typeof createSubscription._schema;

export const updateSubscription = subscription.R.default.PATCH;
export type updateSubscription = typeof updateSubscription._schema;

export const getSubscriptions = subscription.R.default.GET;
export type getSubscriptions = typeof getSubscriptions._schema;

export const deleteSubscription = subscription.R.$subscription_id.DELETE;
export type deleteSubscription = typeof deleteSubscription._schema;
