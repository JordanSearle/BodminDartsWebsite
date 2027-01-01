import { documentSource } from '../services/documents'
import type { DocumentFile } from '../services/documents'
import { formatDate, parseTableName } from '../utils/documents'

/** The current league tables, for use on a dark background. */
const TableCards = ({ files }: { files: DocumentFile[] }) => (
  <ul className="grid gap-8 md:grid-cols-3">
    {files.map((file) => {
      const { season, name } = parseTableName(file)

      return (
        <li key={file.id} className="border-t-2 border-gorse">
          <a
            href={documentSource.getViewUrl(file)}
            target="_blank"
            rel="noopener noreferrer"
            className="group block pt-3"
          >
            <span className="block font-display text-2xl leading-tight first-letter:uppercase">{name}</span>
            {season && <span className="block">{season}</span>}
            <span className="block">Updated {formatDate(file.modifiedTime)}</span>
            <span className="inline-flex min-h-11 items-center font-semibold text-gorse underline underline-offset-3 group-hover:decoration-2">
              View table
            </span>
          </a>
        </li>
      )
    })}
  </ul>
)

export default TableCards
