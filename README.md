# Bodmin Darts League

The website for the Bodmin Darts League: https://bodmindarts.co.uk

React, TypeScript, Vite and React Bootstrap, hosted on Firebase. Results and league tables are PDFs in shared Google Drive folders; the site lists whatever is in them, so updating the site means adding a file to the right folder.

## Getting started

Create a `.env` file with a Google API key that can use the Drive API:

```
VITE_GOOGLE_API_KEY=your-key
```

```sh
npm install
npm run dev     # http://localhost:8080
```

| Command | What it does |
| --- | --- |
| `npm test` | Run the unit tests once |
| `npm run test:watch` | Re-run tests as you edit |
| `npm run lint` | Check code style |
| `npm run build` | Type-check and build to `dist` |

Tests use a fake Google Drive and never call the real one.

Merging to `master` deploys the live site.

## Documents

### Add or change a folder

Folders are listed in `src/config/documents.ts`, each with its Drive folder ID, file type and sort order. The Drive folder must be shared so that anyone with the link can view it.

```ts
cupResults: {
  folderId: 'your-folder-id',
  mimeType: PDF,
  orderBy: 'name desc',
},
```

Then, in a page:

```tsx
const { data, loading, error } = useDocuments(documentFolders.cupResults)
```

Archived tables are grouped by the text before ` - ` in the file name, for example `Winter 2025 - Division One.pdf`.

### Use something other than Google Drive

Pages only use the `DocumentSource` interface in `src/services/documents/types.ts`. Write another source with the same two functions, `list` and `getViewUrl`, and export it from `src/services/documents/index.ts`. The folder IDs in the config will need to suit the new source.
