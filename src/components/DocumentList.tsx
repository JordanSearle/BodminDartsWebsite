import { documentSource } from '../services/documents'
import type { DocumentFile } from '../services/documents'
import { formatDate, getDisplayName } from '../utils/documents'

interface DocumentListProps {
  files: DocumentFile[]
  getName?: (file: DocumentFile) => string
  /** Text before the date, e.g. "Updated". Leave out to hide the date. */
  dateLabel?: string
}

const DocumentList = ({ files, getName = getDisplayName, dateLabel }: DocumentListProps) => (
  <ul>
    {files.map((file) => (
      <li key={file.id} className="border-b border-ink/25">
        <a
          href={documentSource.getViewUrl(file)}
          target="_blank"
          rel="noopener noreferrer"
          className="group grid min-h-15 grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-2.5"
        >
          <span>
            <span className="block font-semibold first-letter:uppercase">{getName(file)}</span>
            {dateLabel && (
              <span className="block text-sm">{dateLabel} {formatDate(file.createdTime)}</span>
            )}
          </span>
          <span className="font-semibold text-heather underline underline-offset-3 group-hover:decoration-2">
            Open PDF
          </span>
        </a>
      </li>
    ))}
  </ul>
)

export default DocumentList
