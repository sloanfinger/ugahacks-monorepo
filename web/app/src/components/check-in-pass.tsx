import type { ReactNode } from "react";
import { Card, CardContent, CardTitle } from "~/components/ui/card";

/**
 * The student's pass for event check-in. `children` is the QR code, drawn in
 * black. The white box around it lets scanners read it on the dark page.
 */
export function CheckInPass({
  code,
  children,
}: {
  /** The same code in print, for when a scanner fails. */
  code: string;
  children: ReactNode;
}) {
  return (
    <Card className="justify-center">
      <CardContent>
        <div className="grid justify-items-center gap-4 text-center">
          <CardTitle>Check-in pass</CardTitle>
          <div className="rounded-md bg-qr p-2 text-qr-foreground">
            {children}
          </div>
          <p className="font-mono text-ui font-semibold tracking-widest">
            {code}
          </p>
          <p className="text-muted-foreground">Show this code at check-in.</p>
        </div>
      </CardContent>
    </Card>
  );
}
