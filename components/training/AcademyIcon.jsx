import {
  Award,
  BookOpen,
  Briefcase,
  ClipboardCheck,
  Clock3,
  CreditCard,
  FolderKanban,
  MessageCircle,
  Mic,
  MonitorPlay,
  Network,
  PlayCircle,
  Sparkles,
  UserRound,
  Users,
  Wrench,
} from "lucide-react";

const ICONS = {
  Award,
  BookOpen,
  Briefcase,
  ClipboardCheck,
  Clock3,
  CreditCard,
  FolderKanban,
  MessageCircle,
  Mic,
  MonitorPlay,
  Network,
  PlayCircle,
  Sparkles,
  UserRound,
  Users,
  Wrench,
};

export default function AcademyIcon({ name, size = 18 }) {
  const Icon = ICONS[name] || Sparkles;
  return <Icon size={size} aria-hidden="true" />;
}
