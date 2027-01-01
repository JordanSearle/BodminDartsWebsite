import { BaseLayout, ButtonLink, DocumentList, QueryStatus } from "../components";
import { documentFolders } from "../config/documents";
import { useDocuments } from "../hooks/useDocuments";

export default function Tables() {
  const tables = useDocuments(documentFolders.activeTables);

  return (
    <BaseLayout
      title="Tables"
      heading="League tables"
      intro="View the latest league tables for the current season."
    >
      <div className="band py-12">
        <QueryStatus query={tables} subject="tables" emptyMessage="No league tables are currently available." />
        <DocumentList files={tables.data} dateLabel="Updated" />

        <div className="mt-10">
          <ButtonLink to="/archive">View past seasons</ButtonLink>
        </div>
      </div>
    </BaseLayout>
  );
}
