import { BackendApp } from '../schema/app';

export const cycle = BackendApp.C.cycle;

export const createCycle = cycle.R.default.POST;
export type createCycle = typeof createCycle._schema;

export const getCycles = cycle.R.default.GET;
export type getCycles = typeof getCycles._schema;

export const getCurrentCycle = cycle.R.current.GET;
export type getCurrentCycle = typeof getCurrentCycle._schema;

export const getCycle = cycle.R.$cycle_id.GET;
export type getCycle = typeof getCycle._schema;

export const endCycle = cycle.R.$cycle_id.end.PUT;
export type endCycle = typeof endCycle._schema;
