import Image from "next/image";
import type { TSkillData } from "@/portfolio/utils/types";

type SkillCategoryProps = {
  label: string;
  skills: readonly TSkillData[];
  className?: string;
};

function SkillTag({ src, name }: TSkillData) {
  return (
    <span className="inline-flex items-center gap-2 rounded-[4px] border border-border-control bg-surface-subtle/80 px-2.5 py-1.5 text-xs font-mono text-foreground">
      <Image
        src={src}
        alt=""
        width={16}
        height={16}
        className="size-4 object-contain"
      />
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
