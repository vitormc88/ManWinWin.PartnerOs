import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/contexts/AuthContext";
import { useExplorerAccess } from '@/hooks/useExplorerAccess';
import { useMyPermissions } from "@/hooks/useUsers";
import { useAcademyAnalyticsPerms } from "@/hooks/useAcademyAnalytics";
import { useSalesCapability } from "@/hooks/useSalesCapability";
import { LogOut, UserCog } from "lucide-react";
import {
  LayoutDashboard,
  Users,
  Building2,
  BarChart3,
  BookOpen,
  GraduationCap,
  MessageSquare,
  Megaphone,
  Bell,
  Settings,
  RefreshCcw,
  ChevronLeft,
  Kanban,
  ShieldCheck,
  DollarSign,
  Award,
  Shield,
  Zap,
  Inbox,
  CheckSquare,
  Target,
  Globe2,
  FileText,
  Trophy,
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { BrandMark } from "@/components/BrandMark";
import { useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import { getRouteModule, hasModuleAccess } from "@/lib/module-access";

type NavItem = {
  title: string;
  url: string;
  icon: typeof LayoutDashboard;
  children?: Array<{ title: string; url: string; icon: typeof LayoutDashboard }>;
};

const mainNav: NavItem[] = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Tasks", url: "/tasks", icon: CheckSquare },
  { title: "Partner Management", url: "/partners", icon: Users },
  { title: "Clients & Licenses", url: "/clients", icon: Building2 },
  { title: "Renewals", url: "/renewals", icon: RefreshCcw },
  { title: "Analytics", url: "/analytics", icon: BarChart3 },
];

const salesNav = [
  { title: "Prospecting", url: "/prospecting", icon: Target },
  { title: "Pipeline", url: "/pipeline", icon: Kanban },
  { title: "Incoming Leads", url: "/incoming-leads", icon: Inbox },
  { title: "Deal Registrations", url: "/deal-registrations", icon: ShieldCheck },
  { title: "Commissions", url: "/commissions", icon: DollarSign },
];

// Direct Sales module. Visibility comes from the server-resolved Sales capability.
const directSalesNav: NavItem[] = [
  { title: "Overview", url: "/sales/overview", icon: LayoutDashboard },
  { title: "Pipeline", url: "/sales/pipeline", icon: Kanban },
  { title: "Proposals", url: "/sales/proposals", icon: FileText },
  { title: "Closed Won", url: "/sales/closed-won", icon: Trophy },
  { title: "Performance", url: "/sales/performance", icon: BarChart3 },
];

const partnerOpsNav = [
  {
    title: "Partner Academy",
    url: "/academy",
    icon: GraduationCap,
    children: [{ title: "Learning Analytics", url: "/academy/analytics", icon: BarChart3 }],
  },
  { title: "Certifications", url: "/certifications", icon: Award },
  { title: "Tiers (Demo)", url: "/tiers", icon: Shield },
  { title: "Performance (Demo)", url: "/performance", icon: Zap },
];

const resourcesNav = [
  { title: "Customer Explorer", url: "/customer-explorer", icon: Globe2 },
  { title: "Knowledge Base", url: "/knowledge", icon: BookOpen },
  { title: "Training", url: "/training", icon: GraduationCap },
];

const communityNav = [
  { title: "Community", url: "/community", icon: MessageSquare },
  { title: "Announcements", url: "/announcements", icon: Megaphone },
  { title: "Notifications", url: "/notifications", icon: Bell },
];

export function AppSidebar() {
  const [navigationSearch, setNavigationSearch] = useState("");
  const { profile, roles, signOut } = useAuth();
  const explorerAccess = useExplorerAccess();
  const { data: myPerms } = useMyPermissions();
  const { data: academyAnalyticsPerms } = useAcademyAnalyticsPerms();
  const { state, toggleSidebar, setOpenMobile, isMobile } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();
  useEffect(()=>setNavigationSearch(''),[location.pathname,collapsed]);
  const isAdmin = roles.includes("hq_admin");
  const isPartnerUser = profile?.is_hq !== true;

  const salesCap = useSalesCapability();
  const canSee = (url: string) => {
    if (url.startsWith("/sales/")) return salesCap.hasAccess;
    if(url === '/customer-explorer')return profile?.is_active === true && !explorerAccess.isError && explorerAccess.data?.read===true;
    if (url === "/academy/analytics") {
      return isAdmin || academyAnalyticsPerms?.academy_analytics_view === true;
    }
    if (isAdmin) return true;
    const moduleKey = getRouteModule(url)?.moduleKey;
    if (!moduleKey || !myPerms || myPerms.length === 0) return false;
    return hasModuleAccess(myPerms, moduleKey, { isPartnerUser });
  };

  const isActive = (path: string) =>
    path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  // Auto-close mobile sidebar after navigation
  useEffect(() => {
    if (isMobile) setOpenMobile(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, isMobile]);

  const renderGroup = (label: string, items: NavItem[]) => {
    const query = navigationSearch.trim().toLowerCase();
    const matches = (item: NavItem) => !query || item.title.toLowerCase().includes(query);
    const visible = items.filter(item => canSee(item.url) && (matches(item) || item.children?.some(child => canSee(child.url) && matches(child))));
    if (visible.length === 0) return null;
    return (
      <SidebarGroup>
        {!collapsed && (
          <SidebarGroupLabel className="text-sidebar-muted uppercase text-[11px] tracking-wider font-medium px-3">
            {label}
          </SidebarGroupLabel>
        )}
        <SidebarGroupContent>
          <SidebarMenu>
            {visible.map((item) => {
              const childItems = (item.children ?? []).filter((child) => canSee(child.url) && (matches(item) || matches(child)));
              return (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={isActive(item.url)}>
                    <NavLink
                      to={item.url}
                      aria-label={item.title}
                      end={item.url === "/" || childItems.length > 0}
                      className="flex items-center gap-3 px-3 py-2 rounded-md text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
                      activeClassName="bg-sidebar-accent text-sidebar-primary font-medium"
                    >
                      <item.icon className="h-[18px] w-[18px] shrink-0" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                  {!collapsed &&
                    childItems.map((child) => (
                      <SidebarMenuButton key={child.url} asChild isActive={isActive(child.url)}>
                        <NavLink
                          to={child.url}
                          className="ml-6 flex items-center gap-2 px-3 py-1.5 rounded-md text-[13px] text-sidebar-muted hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
                          activeClassName="bg-sidebar-accent text-sidebar-primary font-medium"
                        >
                          <child.icon className="h-4 w-4 shrink-0" />
                          <span>{child.title}</span>
                        </NavLink>
                      </SidebarMenuButton>
                    ))}
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    );
  };

  return (
    <Sidebar collapsible="icon" className="border-r-0">
      <SidebarHeader className="px-3 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-[11px]">
            <BrandMark reverse className="h-8 w-8" />
            {!collapsed && (
              <div className="flex flex-col gap-[3px]">
                <span className="text-[15px] font-semibold text-white leading-none tracking-tight">
                  PartnerOS
                </span>
                <span className="text-[10px] font-normal text-[#AEB7C0] leading-none">
                  by ManWinWin
                </span>
              </div>
            )}
          </div>
          {!collapsed && (
            <button
              aria-label="Collapse navigation"
              onClick={toggleSidebar}
              className="text-sidebar-muted hover:text-sidebar-foreground transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent className="min-h-0 flex-1 px-1.5">
        {!collapsed && <div className="px-3 pt-1 pb-2"><Input aria-label="Find a module" placeholder="Find a module…" value={navigationSearch} onChange={e => setNavigationSearch(e.target.value)} className="h-9 bg-sidebar-accent text-sidebar-foreground placeholder:text-sidebar-muted border-sidebar-border" />{navigationSearch && <button className="mt-1 text-xs text-sidebar-foreground underline" onClick={() => setNavigationSearch('')}>Clear navigation search</button>}<p className="text-xs text-sidebar-muted mt-1">Filters menu items you can access.</p></div>}
        {renderGroup("Main", mainNav)}
        {renderGroup("Sales", directSalesNav)}
        {renderGroup("Sales CRM", salesNav)}
        {renderGroup("Partner Ops", partnerOpsNav)}
        {renderGroup("Resources", resourcesNav)}
        {renderGroup("Engage", communityNav)}
      </SidebarContent>

      <SidebarFooter className="relative border-t border-sidebar-border bg-sidebar px-3 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <SidebarMenu>
          {isAdmin && (
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isActive("/users")}>
                <NavLink
                  to="/users"
                  className="flex items-center gap-3 px-3 py-2 rounded-md text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
                  activeClassName="bg-sidebar-accent text-sidebar-primary font-medium"
                >
                  <UserCog className="h-[18px] w-[18px] shrink-0" />
                  {!collapsed && <span>User Management</span>}
                </NavLink>
              </SidebarMenuButton>
            </SidebarMenuItem>
          )}
          {canSee("/settings") && (
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isActive("/settings")}>
                <NavLink
                  to="/settings"
                  className="flex items-center gap-3 px-3 py-2 rounded-md text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
                  activeClassName="bg-sidebar-accent text-sidebar-primary font-medium"
                >
                  <Settings className="h-[18px] w-[18px] shrink-0" />
                  {!collapsed && <span>Settings</span>}
                </NavLink>
              </SidebarMenuButton>
            </SidebarMenuItem>
          )}
        </SidebarMenu>
        {!collapsed && (
          <div className="mt-2 flex items-center gap-2.5 px-3 py-2 rounded-md bg-sidebar-accent">
            <div className="h-7 w-7 rounded-full bg-primary flex items-center justify-center text-[11px] font-semibold text-primary-foreground shrink-0">
              {(profile?.full_name || "U").slice(0, 2).toUpperCase()}
            </div>
            <div className="flex flex-col min-w-0 flex-1">
              <span className="text-xs font-medium text-sidebar-accent-foreground truncate">
                {profile?.full_name || "User"}
              </span>
              <span className="text-[11px] text-sidebar-muted truncate">
                {roles[0]?.replace("_", " ") || "No role"}
              </span>
            </div>
            <button onClick={signOut} className="text-sidebar-muted hover:text-sidebar-foreground transition-colors shrink-0" title="Sign out">
              <LogOut className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
