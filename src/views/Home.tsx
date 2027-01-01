import { BaseLayout, ButtonLink, DocumentList, QueryStatus, TableCards } from '../components'
import { documentFolders } from '../config/documents'
import { useDocuments } from '../hooks/useDocuments'

const Home = () => {
  const tables = useDocuments(documentFolders.activeTables)
  const results = useDocuments(documentFolders.results)

  return (
    <BaseLayout
      large
      title="Home"
      heading="Welcome to the Bodmin Darts League"
      intro="Fixtures, results, league tables and everything you need to keep up with darts in Bodmin."
      actions={
        <>
          <ButtonLink to="/tables">View league tables</ButtonLink>
          <ButtonLink to="/results" variant="light">View results</ButtonLink>
        </>
      }
    >
      <section className="band bg-night pt-3 pb-13 text-white">
        <h2 className="mb-5 text-[clamp(1.75rem,4vw,2.5rem)]">League tables</h2>
        <QueryStatus query={tables} subject="tables" emptyMessage="No league tables are currently available." />
        <TableCards files={tables.data} />
      </section>

      <section className="band grid gap-x-14 gap-y-5 py-14 md:grid-cols-[1fr_2fr]">
        <div>
          <h2 className="text-[clamp(1.75rem,4vw,2.5rem)]">Results and fixtures</h2>
          <p className="mt-3">Find upcoming fixtures and see the results from previous matches.</p>
        </div>
        <div>
          <QueryStatus query={results} subject="results" emptyMessage="No results are currently available." />
          <DocumentList files={results.data} dateLabel="Added" />
        </div>
      </section>

      <div className="band grid gap-14 bg-mist py-14 md:grid-cols-2">
        <section>
          <h2 className="text-[clamp(1.75rem,4vw,2.5rem)]">About the league</h2>
          <p className="mt-3 mb-5">
            The Bodmin Darts League brings together local teams and players
            for competitive darts throughout the season.
          </p>
          <ButtonLink to="/about" variant="light">Meet the committee</ButtonLink>
        </section>

        <section>
          <h2 className="text-[clamp(1.75rem,4vw,2.5rem)]">League rules</h2>
          <p className="mt-3 mb-5">
            View the current rules and regulations for the Bodmin Darts League.
          </p>
          <ButtonLink to="/about#rules">View rules</ButtonLink>
        </section>
      </div>
    </BaseLayout>
  )
}

export default Home
