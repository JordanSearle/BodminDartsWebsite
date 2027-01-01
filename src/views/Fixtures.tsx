import { BaseLayout, DocumentList, QueryStatus } from "../components";
import { documentFolders } from "../config/documents";
import { useDocuments } from "../hooks/useDocuments";

export default function Fixtures() {
  const results = useDocuments(documentFolders.results);

  return (
    <BaseLayout
      title="Results"
      heading="Results and fixtures"
      intro="View the latest results and fixtures from the league."
    >
      <div className="band py-12">
        <QueryStatus query={results} subject="results" emptyMessage="No results are currently available." />
        <DocumentList files={results.data} dateLabel="Added" />
      </div>
    </BaseLayout>
  );
}
