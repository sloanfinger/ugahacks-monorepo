import { CheckIcon, CircleIcon } from "lucide-react";

export type Requirement = { name: string; note: string; done: boolean };

/** The EL requirements besides involvement hours. */
export function RequirementList({
  requirements,
}: {
  requirements: readonly Requirement[];
}) {
  return (
    <ul className="divide-y">
      {requirements.map(({ name, note, done }) => {
        const Mark = done ? CheckIcon : CircleIcon;
        return (
          <li
            key={name}
            className="flex items-center gap-3 py-5 first:pt-0 last:pb-0"
          >
            <Mark
              aria-hidden="true"
              className={
                done
                  ? "size-5 shrink-0"
                  : "size-5 shrink-0 text-muted-foreground"
              }
            />
            <div>
              <p className="font-medium">
                {name}
                <span className="sr-only">
                  {done ? ", complete" : ", not complete"}
                </span>
              </p>
              <p className="text-ui text-muted-foreground">{note}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
