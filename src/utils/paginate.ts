/** One page of items. Page numbers start at 1, and anything out of range gives the nearest real page. */
export function paginate<T>(items: T[], requestedPage: number, pageSize: number) {
  const pageCount = Math.max(1, Math.ceil(items.length / pageSize))
  const page = Math.min(Math.max(1, Math.trunc(requestedPage) || 1), pageCount)

  return { page, pageCount, items: items.slice((page - 1) * pageSize, page * pageSize) }
}
