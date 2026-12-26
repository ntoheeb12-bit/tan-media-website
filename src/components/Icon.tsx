import { ArrowRight, BookOpen, Calendar, Compass, Database, Filter, Gauge, Inbox, Mail, Megaphone, MessageCircle, Monitor, MousePointerClick, PenTool, Plug, RefreshCw, Send, ShoppingBag, Smartphone, Sparkles, Tag, Users, Video, Wallet, Workflow, Wrench, Check, Code, Bot, Search, type LucideIcon } from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  arrow: ArrowRight, book: BookOpen, calendar: Calendar, compass: Compass, database: Database, filter: Filter, gauge: Gauge, inbox: Inbox, mail: Mail,
  megaphone: Megaphone, message: MessageCircle, monitor: Monitor, pointer: MousePointerClick, pen: PenTool, plug: Plug, refresh: RefreshCw, send: Send,
  bag: ShoppingBag, phone: Smartphone, sparkles: Sparkles, tag: Tag, users: Users, video: Video, wallet: Wallet, workflow: Workflow, wrench: Wrench,
  check: Check, code: Code, bot: Bot, search: Search,
};
export default function Icon({ name, size = 22 }: { name: string; size?: number }) {
  const I = ICONS[name] || Sparkles;
  return <I size={size} strokeWidth={1.75} aria-hidden="true" />;
}
