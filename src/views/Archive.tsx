import { useState } from "react";
import { BaseLayout, QueryStatus, SeasonList } from "../components";
import { documentFolders } from "../config/documents";
import { useDocuments } from "../hooks/useDocuments";
import { searchFiles } from "../utils/documents";

export default function Archive() {
  const archive = useDocuments(documentFolders.archivedTables);
  const [search, setSearch] = useState("");

  const isSearching = search.trim() !== "";
  const matches = searchFiles(archive.data, search);

  return (
    <BaseLayout
      title="Archive"
      heading="Past seasons"
      intro="League tables from previous seasons."
    >
      <div className="band py-12">
        <QueryStatus query={archive} subject="past seasons" emptyMessage="No past seasons are currently available." />

        {archive.data.length > 0 && (
          <>
            <div className="mb-8 max-w-md">
              <label htmlFor="archive-search" className="mb-1.5 block font-semibold">
                Find a season or division
              </label>
              <input
                id="archive-search"
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                autoComplete="off"
                className="min-h-12 w-full rounded-lg border border-ink/60 bg-white px-4"
              />
              <p role="status" className="mt-1.5 min-h-7 text-sm">
                {isSearching && (matches.length === 0
                  ? "No tables found. Try a year or a division."
                  : `${matches.length} ${matches.length === 1 ? "table" : "tables"} found`)}
              </p>
            </div>

            {matches.length > 0 && <SeasonList files={matches} expandAll={isSearching} />}
          </>
        )}
      </div>
    </BaseLayout>
  );
}
