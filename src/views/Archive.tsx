import { BaseLayout, QueryStatus, SeasonList } from "../components";
import { documentFolders } from "../config/documents";
import { useDocuments } from "../hooks/useDocuments";

export default function Archive() {
  const archive = useDocuments(documentFolders.archivedTables);

  return (
    <BaseLayout
      title="Archive"
      heading="Past seasons"
      intro="League tables from previous seasons."
    >
      <div className="band py-12">
        <QueryStatus query={archive} subject="past seasons" emptyMessage="No past seasons are currently available." />
        {archive.data.length > 0 && <SeasonList files={archive.data} />}
      </div>
    </BaseLayout>
  );
}
