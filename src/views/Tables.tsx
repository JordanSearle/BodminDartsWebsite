import { Alert } from "react-bootstrap";
import { Accordion, BaseLayout, Spinner } from "../components";
import { documentFolders } from "../config/documents";
import { useDocuments } from "../hooks/useDocuments";
import { documentSource } from "../services/documents";
import type { DocumentFile } from "../services/documents";
import { formatDate, getDisplayName, groupBySeason } from "../utils/documents";

type TableItemProps = {
  table: DocumentFile
  showUpdated?: boolean
}

const TableItem = ({ table, showUpdated = true }: TableItemProps) => {
  return (
  <div
    className="list-group-item d-flex align-items-center justify-content-between"
  >
    <div>
      <div className="fw-semibold text-capitalize">
        {getDisplayName(table)}
      </div>

      {
        showUpdated && (
          <div className="text-muted small">
            Updated{" "}
            {formatDate(table.createdTime)}
          </div>
        )
      }
    </div>

    <a
      href={documentSource.getViewUrl(table)}
      target="_blank"
      rel="noopener noreferrer"
      className="btn btn-primary"
    >
      View Table
    </a>
  </div>
  )
}


export default function Tables () {
  const {
    data: activeTables,
    loading: isLoadingActive,
    error: activeError,
  } = useDocuments(documentFolders.activeTables);

  const {
    data: archivedTables,
    loading: isLoadingArchive,
    error: archiveError,
  } = useDocuments(documentFolders.archivedTables);

  const loading = isLoadingActive || isLoadingArchive
  const error = activeError || archiveError

  return (
    <BaseLayout title="Tables">
      <div className="py-4">
        <div className="mb-4">
          <h1>League Tables</h1>
          <p className="text-muted mb-0">
            View the latest league tables for each season.
          </p>
        </div>

        {loading && (
          <div className="d-flex justify-content-center py-5">
            <Spinner animation="border" role="status">
              <span className="visually-hidden">
                Loading tables...
              </span>
            </Spinner>
          </div>
        )}

        {error && (
          <Alert variant="danger">
            <Alert.Heading>Unable to load tables</Alert.Heading>
            <p className="mb-0">{error.message}</p>
          </Alert>
        )}

        {!loading && !error && activeTables.length === 0 && (
          <Alert variant="info">
            No league tables are currently available.
          </Alert>
        )}


        <div className="d-flex flex-column gap-4">
          <div className="list-group">
            {activeTables.map((table) => (
              <TableItem key={table.id} table={table} />
            ))}
          </div>

          {!loading && !error && archivedTables.length > 0 && (
            <Accordion defaultActiveKey={'archive'}>
                <Accordion.Item eventKey={'archive'} key={'archive'}>
                  <Accordion.Header>
                    Archive
                  </Accordion.Header>

                  <Accordion.Body>
                    <div className="d-flex flex-column gap-2">
                      {
                        Object.entries(groupBySeason(archivedTables)).map(([season, tables]) => {
                          return (
                            <div className="list-group" key={season}>
                              {tables.map((table) => (
                                <TableItem key={table.id} table={table} showUpdated={false} />
                              ))}
                            </div>
                          )
                        })
                      }
                    </div>
                  </Accordion.Body>
                </Accordion.Item>
            </Accordion>
          )}
        </div>
      </div>
    </BaseLayout>
  )
}

