import { SmartLink } from "@/components/ui/smart-link";
import type { Mentor } from "@/data/mentors";

/**
 * «Position @ Company»: должность — обычным, «@ Company» — body-bold-accent (Figma: card-mentor `1010:1323`, mentor-profile `1145:12181`).
 * Если у ментора есть Website, «@ Company» — ссылка на него (подчёркивание только на hover). Любое из полей может быть пустым.
 */
export function MentorRole({ mentor, newTabLabel }: { mentor: Mentor; newTabLabel: string }) {
  const { position, company, website } = mentor;
  const text = position && company ? `@ ${company}` : company;
  return (
    <>
      {position}
      {position && company ? " " : null}
      {text ? (
        website ? (
          <SmartLink href={website} newTabLabel={newTabLabel} className="text-body-bold-accent underline-offset-4 hover:underline focus-visible:underline">
            {text}
          </SmartLink>
        ) : (
          <span className="text-body-bold-accent">{text}</span>
        )
      ) : null}
    </>
  );
}
