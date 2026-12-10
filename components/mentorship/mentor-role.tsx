import { SmartLink } from "@/components/ui/smart-link";
import type { Mentor } from "@/data/mentors";

/**
 * «Position @ Company»: должность — обычным, «@ Company» — body-bold-accent (Figma: card-mentor `1010:1323`, mentor-profile `1145:12181`).
 * Если у ментора есть Website, название компании (без «@») — ссылка на него, с анимацией текстовых ссылок (`text-link`).
 * Любое из полей может быть пустым.
 */
export function MentorRole({ mentor, newTabLabel }: { mentor: Mentor; newTabLabel: string }) {
  const { position, company, website } = mentor;
  return (
    <>
      {position}
      {position && company ? " " : null}
      {company ? (
        <span className="text-body-bold-accent">
          {position ? "@ " : null}
          {website ? (
            <SmartLink href={website} newTabLabel={newTabLabel} className="text-link font-bold!">
              {company}
            </SmartLink>
          ) : (
            company
          )}
        </span>
      ) : null}
    </>
  );
}
