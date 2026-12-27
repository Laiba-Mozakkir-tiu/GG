import { createFileRoute } from "@tanstack/react-router";
import { RoleGate } from "@/components/gg/session";
import { TeacherDashboard } from "@/components/teacher/TeacherDashboard";

export const Route = createFileRoute("/teacher")({
  head: () => ({
    meta: [
      { title: "Teacher Dashboard — GG • Grow Good" },
      { name: "description", content: "Plan today's Value Ed lesson, run it on the Smartboard and send the wrap-up to parents." },
      { property: "og:title", content: "Teacher Dashboard — GG • Grow Good" },
      { property: "og:description", content: "Plan today's Value Ed lesson, run it on the Smartboard and send the wrap-up to parents." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <RoleGate role="teacher">
      <TeacherDashboard />
    </RoleGate>
  );
}
