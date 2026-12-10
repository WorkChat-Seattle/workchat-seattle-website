import Image from "next/image";

/**
 * Карточка-заглушка в списке менторов (Figma: card-mentor option=placeholder: desktop `2074:17182`, mobile `2074:17187`,
 * tablet `2074:17192`). Где стоит — решает MentorList. Рисунок один на все размеры: ширина 350 / 440 / 434, на desktop смещён,
 * как в макете. Высота: mobile 631, tablet 406, desktop — по соседней карточке ряда (не меньше 472). Декоративная.
 */
export function MentorCardPlaceholder() {
  return (
    <div aria-hidden="true" className="flex h-157.75 w-full items-center justify-center overflow-hidden bg-bg-card-dark md:h-101.5 xl:h-auto xl:min-h-118">
      <Image
        src="/images/mentorship/mentor-placeholder-route.svg"
        alt=""
        width={434}
        height={402}
        className="h-auto w-full max-w-87.5 md:max-w-110 xl:max-w-108.5 xl:-translate-x-1.5 xl:-translate-y-11"
      />
    </div>
  );
}
