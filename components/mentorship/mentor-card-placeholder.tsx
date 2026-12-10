import Image from "next/image";

/**
 * Карточка-заглушка для нечётного числа менторов (Figma: card-mentor option=placeholder, desktop `2074:17182`). Только desktop, где
 * две колонки (mobile / tablet-варианты из Figma не используются). Высота — по соседней карточке ряда (не меньше 472),
 * рисунок смещён, как в макете. Декоративная.
 */
export function MentorCardPlaceholder() {
  return (
    <div aria-hidden="true" className="flex min-h-118 w-full items-center justify-center overflow-hidden bg-bg-card-dark">
      <Image
        src="/images/mentorship/mentor-placeholder-route.svg"
        alt=""
        width={434}
        height={402}
        className="h-auto w-full max-w-108.5 -translate-x-1.5 -translate-y-11"
      />
    </div>
  );
}
