import { Fragment } from "react";
import { SmartLink } from "@/components/ui/smart-link";
import type { Mentor } from "@/data/mentors";
import type { Locale } from "@/i18n/config";
import { mentorBio } from "@/lib/mentors";

/**
 * Био ментора. Если у ментора есть Website, название компании внутри текста — ссылка на него (EN и RU), оформленная как другие
 * ссылки внутри абзаца: на desktop — `text-link`, ниже — подчёркнутая. Название должно быть написано так же, как в поле Company.
 */
export function MentorBio({ mentor, lang, newTabLabel }: { mentor: Mentor; lang: Locale; newTabLabel: string }) {
  const { company, website } = mentor;
  const bio = mentorBio(mentor, lang);
  if (!company || !website) return bio;
  return bio.split(company).map((part, i) => (
    <Fragment key={i}>
      {i > 0 ? (
        <SmartLink href={website} newTabLabel={newTabLabel} className="underline xl:no-underline xl:text-link">
          {company}
        </SmartLink>
      ) : null}
      {part}
    </Fragment>
  ));
}
