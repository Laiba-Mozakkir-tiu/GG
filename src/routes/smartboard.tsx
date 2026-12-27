import { createFileRoute } from "@tanstack/react-router";
import { RoleGate } from "@/components/gg/session";
import { Smartboard } from "@/components/smartboard/Smartboard";

export const Route = createFileRoute("/smartboard")({
  head: () => ({
    meta: [
      { title: "Classroom Smartboard — GG • Grow Good" },
      { name: "description", content: "The class storybook: mood check-in, GG's move, floor play timer and the Class Squad Board." },
      { property: "og:title", content: "Classroom Smartboard — GG • Grow Good" },
      { property: "og:description", content: "The class storybook: mood check-in, GG's move, floor play timer and the Class Squad Board." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <RoleGate role="smartboard">
      <Smartboard />
    </RoleGate>
  );
}
