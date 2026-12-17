import { usePageMeta } from "../hooks/usePageMeta";
import EmptyState, { EmptyStateAction } from "../components/EmptyState";

export default function NotFoundPage() {
  usePageMeta("Page Not Found");
  return (
    <div className="container-x py-28 lg:py-36">
      <EmptyState
        title="This page wandered off"
        message="The link may be old or the page moved. Let's get you back to the glow."
        action={<EmptyStateAction to="/">Back to Home</EmptyStateAction>}
      />
    </div>
  );
}
