import Image from "next/image";
import type { TSkillData } from "@/portfolio/utils/types";
import { ExpressIcon } from "@/portfolio/components/icons";

type SkillCategoryProps = {
  label: string;
  skills: readonly TSkillData[];
  className?: string;
};

function SkillTag({ src, name }: TSkillData) {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-[4px] border border-border-control bg-surface-subtle/80 px-2.5 py-1.5 text-xs font-mono text-foreground">
      {src ? (
        <Image
          src={src}
          alt=""
          width={16}
          height={16}
          className="size-4 shrink-0 object-contain"
        />
      ) : (
        <ExpressIcon className="size-4 shrink-0 text-muted" />
      )}
      <span>{name}</span>
    </span>
  );
}

export default function SkillCategory({
  label,
  skills,
  className,
}: SkillCategoryProps) {
  return (
    <div className={className}>
      <h4 className="text-xs font-mono font-semibold text-foreground pb-2 border-b border-border">
        {label}
      </h4>
      <div className="flex flex-wrap gap-2 mt-4">
        {skills.map((skill) => (
          <SkillTag key={skill.name} src={skill.src} name={skill.name} />
        ))}
      </div>
    </div>
  );
}
