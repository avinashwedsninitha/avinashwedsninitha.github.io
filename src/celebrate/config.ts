// The light design lives in /celebrate/, so photo paths go up one level.
import { wedding as base, weddingTe as baseTe, withAssets } from '../shared/wedding'
export type { Person, WeddingEvent, Wedding } from '../shared/wedding'

export const wedding = withAssets(base, '../')
export const weddingTe = withAssets(baseTe, '../')
