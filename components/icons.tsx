import type { SVGProps } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  ExternalLink,
  FileText,
  FolderKanban,
  Home,
  Layers,
  Lock,
  Mail,
  Maximize2,
  Menu,
  MessageSquare,
  Moon,
  Send,
  Sun,
  Tag,
  X,
  type LucideProps,
} from "lucide-react";

type IconProps = LucideProps;

export function ArrowRightIcon({ className = "size-4", ...props }: IconProps) {
  return <ArrowRight aria-hidden="true" className={className} {...props} />;
}

export function ArrowDownIcon({ className = "size-4", ...props }: IconProps) {
  return <ArrowDown aria-hidden="true" className={className} {...props} />;
}

export function ArrowUpRightIcon({
  className = "size-4",
  ...props
}: IconProps) {
  return <ArrowUpRight aria-hidden="true" className={className} {...props} />;
}

export function BadgeCheckIcon({
  className = "size-4",
  ...props
}: IconProps) {
  return <BadgeCheck aria-hidden="true" className={className} {...props} />;
}

export function ChevronDownIcon({ className = "size-4", ...props }: IconProps) {
  return <ChevronDown aria-hidden="true" className={className} {...props} />;
}

export function ChevronLeftIcon({ className = "size-4", ...props }: IconProps) {
  return <ChevronLeft aria-hidden="true" className={className} {...props} />;
}

export function ChevronRightIcon({
  className = "size-4",
  ...props
}: IconProps) {
  return <ChevronRight aria-hidden="true" className={className} {...props} />;
}

export function CloseIcon({ className = "size-4", ...props }: IconProps) {
  return <X aria-hidden="true" className={className} {...props} />;
}

export function CodeIcon({ className = "size-4", ...props }: IconProps) {
  return <Code2 aria-hidden="true" className={className} {...props} />;
}

export function ExpandIcon({ className = "size-4", ...props }: IconProps) {
  return <Maximize2 aria-hidden="true" className={className} {...props} />;
}

export function ExternalLinkIcon({
  className = "size-4",
  ...props
}: IconProps) {
  return <ExternalLink aria-hidden="true" className={className} {...props} />;
}

export function HomeIcon({ className = "size-4", ...props }: IconProps) {
  return <Home aria-hidden="true" className={className} {...props} />;
}

export function FolderIcon({ className = "size-4", ...props }: IconProps) {
  return <FolderKanban aria-hidden="true" className={className} {...props} />;
}

export function BriefcaseIcon({ className = "size-4", ...props }: IconProps) {
  return <Briefcase aria-hidden="true" className={className} {...props} />;
}

export function LayersIcon({ className = "size-4", ...props }: IconProps) {
  return <Layers aria-hidden="true" className={className} {...props} />;
}

export function LockIcon({ className = "size-4", ...props }: IconProps) {
  return <Lock aria-hidden="true" className={className} {...props} />;
}

export function MailIcon({ className = "size-4", ...props }: IconProps) {
  return <Mail aria-hidden="true" className={className} {...props} />;
}

export function FileIcon({ className = "size-4", ...props }: IconProps) {
  return <FileText aria-hidden="true" className={className} {...props} />;
}

export function MenuIcon({ className = "size-4", ...props }: IconProps) {
  return <Menu aria-hidden="true" className={className} {...props} />;
}

export function MessageSquareIcon({
  className = "size-4",
  ...props
}: IconProps) {
  return <MessageSquare aria-hidden="true" className={className} {...props} />;
}

export function SendIcon({ className = "size-4", ...props }: IconProps) {
  return <Send aria-hidden="true" className={className} {...props} />;
}

export function SunIcon({ className = "size-4", ...props }: IconProps) {
  return <Sun aria-hidden="true" className={className} {...props} />;
}

export function MoonIcon({ className = "size-4", ...props }: IconProps) {
  return <Moon aria-hidden="true" className={className} {...props} />;
}

export function CopyIcon({ className = "size-4", ...props }: IconProps) {
  return <Copy aria-hidden="true" className={className} {...props} />;
}

export function CheckIcon({ className = "size-4", ...props }: IconProps) {
  return <Check aria-hidden="true" className={className} {...props} />;
}

export function TagIcon({ className = "size-4", ...props }: IconProps) {
  return <Tag aria-hidden="true" className={className} {...props} />;
}

export function LinkedInIcon({
  className = "size-4",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}
