// MarketData: the Completed column shows the most recently completed requests
// first. The column post.status_changed_at holds the time of the last status
// change; rows from before it existed hold their last-edit time.

export function statusChangeFields(current: string, next: string | undefined, now = new Date()): { statusChangedAt?: Date } {
  return next !== undefined && next !== current ? { statusChangedAt: now } : {}
}

export function roadmapColumnSort(status: string): 'statusChanged' | 'createdAt' {
  return status === 'done' ? 'statusChanged' : 'createdAt'
}
