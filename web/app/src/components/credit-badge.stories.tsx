import preview from "#.storybook/preview";

import { CreditBadge } from "./credit-badge";

const meta = preview.meta({
  title: "Events/CreditBadge",
  component: CreditBadge,
  tags: ["autodocs", "proposed"],
});

export default meta;

export const Default = meta.story({
  args: { credit: { hours: 2, sro: false } },
});

/** SRO means a UGA student organization hosts it. */
export const StudentOrganization = meta.story({
  args: { credit: { hours: 1.5, sro: true } },
});

export const NoCredit = meta.story({ args: { credit: null } });
