import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { orderableDocumentListDeskItem } from "@sanity/orderable-document-list";
import { DocumentsIcon } from "@sanity/icons/Documents";
import { DocumentTextIcon } from "@sanity/icons/DocumentText";
import { ImagesIcon } from "@sanity/icons/Images";
import { UsersIcon } from "@sanity/icons/Users";
import { schemaTypes } from "./schemaTypes";

// Page Photos and Site Text are fixed documents: editors open them and change what's there,
// but can't create, duplicate, or delete them.
const singletonTypes = new Set(["pagePhotos", "siteCopy"]);
const singletonActions = new Set(["publish", "discardChanges", "restore"]);

export default defineConfig({
  name: "default",
  title: "All's Well",
  projectId: "a7fjaogb",
  dataset: "production",
  plugins: [
    structureTool({
      // Two drag-to-reorder lists (the order here is the order on the site), then the singletons.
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
            S.listItem()
              .title("Site Text")
              .id("siteCopy")
              .icon(DocumentTextIcon)
              .child(S.document().schemaType("siteCopy").documentId("siteCopy")),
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
