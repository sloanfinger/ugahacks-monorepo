import { Children, cloneElement, isValidElement, type MouseEvent, type ReactElement } from "react";

// Stands in for the Next 11 Link component. Next gave the child an href when it
// was an <a> or passHref was set, and navigated on click.
type Props = { href: string; passHref?: boolean; children: ReactElement };

export default function Link({ href, passHref, children }: Props): ReactElement {
  const child = Children.only(children);
  if (!isValidElement<Record<string, unknown>>(child)) return child;
  const isAnchor = child.type === "a";
  const onClick = (event: MouseEvent) => {
    (child.props.onClick as ((e: MouseEvent) => void) | undefined)?.(event);
    if (isAnchor || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    window.location.assign(href);
  };
  return cloneElement(child, { ...(isAnchor || passHref ? { href } : {}), onClick });
}
