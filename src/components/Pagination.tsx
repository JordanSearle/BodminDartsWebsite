import type { ReactNode } from 'react'
import { Link } from 'react-router'

interface PaginationProps {
  /** Describes what is being paged, for screen readers */
  label: string
  page: number
  pageCount: number
  /** ID of the element to scroll to when the page changes */
  targetId: string
}

const PageLink = ({ page, targetId, children }: { page: number; targetId: string; children: ReactNode }) => (
  <Link
    to={{ search: page === 1 ? '' : `?page=${page}`, hash: targetId }}
    className="inline-flex min-h-12 items-center rounded-full bg-heather px-5.5 font-semibold text-white transition-colors hover:bg-night"
  >
    {children}
  </Link>
)

/** Previous and next links that keep the page number in the URL. Hidden when there is only one page. */
const Pagination = ({ label, page, pageCount, targetId }: PaginationProps) => {
  if (pageCount <= 1) return null

  return (
    <nav aria-label={label} className="mt-8 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
      <div>{page > 1 && <PageLink page={page - 1} targetId={targetId}>Previous</PageLink>}</div>
      <p>Page {page} of {pageCount}</p>
      <div className="text-right">{page < pageCount && <PageLink page={page + 1} targetId={targetId}>Next</PageLink>}</div>
    </nav>
  )
}

export default Pagination
