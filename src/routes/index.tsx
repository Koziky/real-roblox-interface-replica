import { createFileRoute } from "@tanstack/react-router";
import { RealWorkspace } from "@/components/real-workspace";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } =>
    typeof search["tab"] === "string" ? { tab: search["tab"] } : {},
  head: () => ({
    meta: [
      { title: "Real — Workspace" },
      {
        name: "description",
        content:
          "A carefully recreated Real workspace with a script editor and fluid interactions. Interface demo only.",
      },
      { property: "og:title", content: "Real — Workspace" },
      {
        property: "og:description",
        content: "A clean, animated desktop scripting workspace. Interface demo only.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RealWorkspace,
});
