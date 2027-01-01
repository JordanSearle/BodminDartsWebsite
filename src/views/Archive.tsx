import { BaseLayout, DocumentList, QueryStatus } from "../components";
import { documentFolders } from "../config/documents";
import { useDocuments } from "../hooks/useDocuments";
import { groupBySeason, parseTableName } from "../utils/documents";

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

        <div className="grid gap-x-14 gap-y-10 md:grid-cols-2">
          {groupBySeason(archive.data).map(([season, files]) => (
            <section key={season} aria-label={season}>
              <h2 className="mb-2 text-[28px]">{season}</h2>
              <DocumentList files={files} getName={(file) => parseTableName(file).name} />
            </section>
          ))}
        </div>
      </div>
    </BaseLayout>
  );
}
