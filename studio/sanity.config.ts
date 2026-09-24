import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { orderableDocumentListDeskItem } from "@sanity/orderable-document-list";
import { DocumentsIcon } from "@sanity/icons/Documents";
import { ImagesIcon } from "@sanity/icons/Images";
import { UsersIcon } from "@sanity/icons/Users";
import { schemaTypes } from "./schemaTypes";

// Page Photos is one fixed document: editors open it and swap photos, but can't create,
// duplicate, or delete it.
const singletonTypes = new Set(["pagePhotos"]);
const singletonActions = new Set(["publish", "discardChanges", "restore"]);

export default defineConfig({
  name: "default",
  title: "All's Well",
  projectId: "a7fjaogb",
  dataset: "production",
  plugins: [
    structureTool({
      // Two drag-to-reorder lists (the order here is the order on the site), then the page photos.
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
            S.divider(),
            S.listItem()
              .title("Page Photos")
              .id("pagePhotos")
              .icon(ImagesIcon)
              .child(S.document().schemaType("pagePhotos").documentId("pagePhotos")),
          ]),
    }),
  ],
  schema: {
    types: schemaTypes,
    templates: (templates) => templates.filter(({ schemaType }) => !singletonTypes.has(schemaType)),
  },
  document: {
    actions: (actions, { schemaType }) =>
      singletonTypes.has(schemaType)
        ? actions.filter(({ action }) => action && singletonActions.has(action))
        : actions,
  },
});
