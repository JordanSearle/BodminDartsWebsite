import { useSearchParams } from "react-router";
import { BaseLayout, Pagination, QueryStatus, SeasonList } from "../components";
import { documentFolders } from "../config/documents";
import { useDocuments } from "../hooks/useDocuments";
import { groupBySeason } from "../utils/documents";
import { paginate } from "../utils/paginate";

const SEASONS_PER_PAGE = 10;

export default function Archive() {
  const archive = useDocuments(documentFolders.archivedTables);
  const [searchParams] = useSearchParams();

  const { items: seasons, page, pageCount } = paginate(
    groupBySeason(archive.data),
    Number(searchParams.get("page")),
    SEASONS_PER_PAGE,
  );

  return (
    <BaseLayout
      title="Archive"
      heading="Past seasons"
      intro="League tables from previous seasons."
    >
      <div id="seasons" className="band py-12">
        <QueryStatus query={archive} subject="past seasons" emptyMessage="No past seasons are currently available." />
        {seasons.length > 0 && <SeasonList seasons={seasons} />}
        <Pagination label="Archive pages" page={page} pageCount={pageCount} targetId="seasons" />
      </div>
    </BaseLayout>
  );
}
