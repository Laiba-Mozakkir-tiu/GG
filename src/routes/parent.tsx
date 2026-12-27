import { createFileRoute } from "@tanstack/react-router";
import { RoleGate } from "@/components/gg/session";
import { ParentDashboard } from "@/components/parent/ParentDashboard";

export const Route = createFileRoute("/parent")({
  head: () => ({
    meta: [
      { title: "Home Update — GG • Grow Good" },
      { name: "description", content: "Today's class summary, your private note and a five-minute screen-free Weekend Family Quest." },
      { property: "og:title", content: "Home Update — GG • Grow Good" },
      { property: "og:description", content: "Today's class summary, your private note and a five-minute screen-free Weekend Family Quest." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <RoleGate role="parent">
      <ParentDashboard />
    </RoleGate>
  );
}
