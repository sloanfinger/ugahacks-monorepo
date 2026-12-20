import { QrCodeIcon } from "lucide-react";
import preview from "#.storybook/preview";

import { CheckInPass } from "./check-in-pass";

const meta = preview.meta({
  title: "MyByte/CheckInPass",
  component: CheckInPass,
  tags: ["autodocs", "proposed"],
  decorators: [
    (Story) => (
      <div className="max-w-90">
        <Story />
      </div>
    ),
  ],
});

export default meta;

/** The icon stands in for the real QR code. It doesn't scan. */
export const Default = meta.story({
  args: {
    code: "MB 2048",
    children: (
      <QrCodeIcon
        role="img"
        aria-label="QR code for pass MB 2048"
        className="size-41"
      />
    ),
  },
});
