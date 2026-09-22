import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { orderableDocumentListDeskItem } from "@sanity/orderable-document-list";
import { DocumentsIcon } from "@sanity/icons/Documents";
import { UsersIcon } from "@sanity/icons/Users";
import { schemaTypes } from "./schemaTypes";

export default defineConfig({
  name: "default",
  title: "All's Well",
  projectId: "a7fjaogb",
  dataset: "production",
  plugins: [
    structureTool({
      // Only two lists, each drag-to-reorder. The order here is the order on the site.
      structure: (S, context) =>
        S.list()
          .title("Content")
          .items([
            orderableDocumentListDeskItem({
              type: "interview",
              title: "Interviews",
              icon: DocumentsIcon,
              S,
              context,
            }),
            orderableDocumentListDeskItem({
              type: "eboardMember",
              title: "E-Board",
              icon: UsersIcon,
              S,
              context,
            }),
          ]),
    }),
  ],
  schema: { types: schemaTypes },
});
