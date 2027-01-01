import type { QueryState } from '../types/query-state'
import Spinner from './Spinner'

interface QueryStatusProps {
  query: QueryState<unknown[]>
  /** What is being loaded, e.g. "results" */
  subject: string
  emptyMessage: string
}

/** The loading, error and empty messages for a list. Renders nothing once there are items to show. */
const QueryStatus = ({ query, subject, emptyMessage }: QueryStatusProps) => {
  if (query.loading) {
    return <Spinner label={`Loading ${subject}...`} />
  }

  if (query.error) {
    return (
      <div role="alert" className="rounded-lg bg-white p-5 text-ink">
        <p className="font-semibold">Unable to load {subject}</p>
        <p>{query.error.message}</p>
      </div>
    )
  }

  return query.data.length === 0 ? <p className="py-3">{emptyMessage}</p> : null
}

export default QueryStatus
