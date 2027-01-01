import type { DocumentFile } from '../services/documents'
import { groupBySeason, parseTableName } from '../utils/documents'
import DocumentList from './DocumentList'

interface SeasonListProps {
  files: DocumentFile[]
  /** Open every season, rather than only the newest */
  expandAll?: boolean
}

/** Tables grouped into seasons that open and close, newest first. */
const SeasonList = ({ files, expandAll = false }: SeasonListProps) => (
  <div className="border-t border-ink/25">
    {groupBySeason(files).map(([season, tables], index) => (
      // The key includes expandAll so that changing it resets what is open
      <details key={`${season}-${expandAll}`} open={expandAll || index === 0} className="group/season border-b border-ink/25">
        <summary className="flex min-h-16 cursor-pointer list-none items-center gap-4 py-3 [&::-webkit-details-marker]:hidden">
          <h2 className="mr-auto text-2xl">{season}</h2>
          <span className="text-sm whitespace-nowrap">{tables.length} {tables.length === 1 ? 'table' : 'tables'}</span>
          <svg
            viewBox="0 0 20 20"
            aria-hidden="true"
            className="size-5 shrink-0 fill-none stroke-heather stroke-2 transition-transform group-open/season:rotate-180"
          >
            <path d="m4 7 6 6 6-6" />
          </svg>
        </summary>

        <div className="pb-6 pl-4 *:*:last:border-b-0 sm:pl-8">
          <DocumentList files={tables} getName={(file) => parseTableName(file).name} />
        </div>
      </details>
    ))}
  </div>
)

export default SeasonList
