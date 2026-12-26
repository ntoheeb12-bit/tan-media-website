import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./src/sanity/schema";

export default defineConfig({
  name: "tan-media",
  title: "Tan Media",
  basePath: "/studio",
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "missing",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  schema: { types: schemaTypes },
  plugins: [structureTool({
    structure: (S) => S.list().title("Content").items([
      S.listItem().title("Site settings").child(S.document().schemaType("settings").documentId("settings")),
      ...S.documentTypeListItems().filter((i) => i.getId() !== "settings"),
    ]),
  })],
});
