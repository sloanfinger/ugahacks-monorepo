import { GraduationCapIcon } from "lucide-react";
import { Badge } from "~/components/ui/badge";
import type { Credit } from "~/lib/partner-event";

/** How much EL credit an event gives. SRO hours also fill the student organization requirement. */
export function CreditBadge({ credit }: { credit: Credit | null }) {
  if (!credit) return <Badge variant="secondary">No EL credit</Badge>;
  return (
    <Badge variant="success">
      <GraduationCapIcon aria-hidden="true" />
      {credit.hours} h EL{credit.sro && " · SRO"}
    </Badge>
  );
}
