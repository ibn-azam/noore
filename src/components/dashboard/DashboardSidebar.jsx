"use client";

import { authClient, useSession } from "@/lib/auth-client";
import {
  LayoutSideContent,
  House,
  ShoppingBag,
  Tags,
  ChartColumn,
  ArrowRightFromSquare,
  BriefcaseFill,
  Gear,
  ShoppingCart,
  Persons,
  Briefcase,
  CirclePlus,
  Heart,
  PersonFill,
} from "@gravity-ui/icons";
import { Avatar, Button, Drawer } from "@heroui/react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export function DashboardSidebar() {
  const { data: session, isPending } = useSession();
  const user = session?.user;
  const pathname = usePathname();
  const router = useRouter();

  const adminNav = [
    {
      icon: House,
      href: "/dashboard/admin",
      label: "Overview",
    },
    {
      icon: Briefcase,
      href: "/dashboard/admin/products",
      label: "Products",
    },
    {
      icon: CirclePlus,
      href: "/dashboard/admin/add-products",
      label: "Add Products",
    },
    {
      icon: Tags,
      href: "/dashboard/admin/categories",
      label: "Categories",
    },
    {
      icon: ShoppingBag,
      href: "/dashboard/admin/orders",
      label: "Orders",
    },
    {
      icon: Persons,
      href: "/dashboard/admin/users",
      label: "Users",
    },
    {
      icon: ChartColumn,
      href: "/dashboard/admin/analytics",
      label: "Analytics",
    },
    {
      icon: Gear,
      href: "/dashboard/admin/settings",
      label: "Settings",
    },
  ];

  const userNav = [
    {
      icon: House,
      href: "/dashboard/user",
      label: "Overview",
    },
    {
      icon: ShoppingBag,
      href: "/dashboard/user/orders",
      label: "My Orders",
    },
    {
      icon: Heart,
      href: "/dashboard/user/wishlist",
      label: "Wishlist",
    },
    {
      icon: PersonFill,
      href: "/dashboard/user/profile",
      label: "Profile",
    },
  ];

  const navItems =
    user?.role === "admin" ? adminNav : user?.role === "user" ? userNav : [];

  const activePath = navItems
    .map((item) => item.href)
    .filter(
      (itemPath) =>
        pathname === itemPath ||
        (itemPath !== "/dashboard/admin" &&
          pathname.startsWith(itemPath + "/")),
    )
    .sort((a, b) => b.length - a.length)[0];

  const handleSignOut = async () => {
    await authClient.signOut();
    router.push("/login");
    router.refresh();
  };

  const navContent = (
    <nav className="flex flex-col gap-1">
      {navItems.map((item) => {
        const isActive = item.href === activePath;

        return (
          <Link
            href={item.href}
            key={item.href}
            className={`group flex h-11 items-center gap-3 rounded-full px-4 text-sm font-medium transition-all duration-300 ${
              isActive
                ? "bg-[#25221F] text-white shadow-md shadow-[#25221F]/20"
                : "text-[#77716A] hover:bg-white hover:text-[#25221F] hover:shadow-sm"
            }`}
          >
            <item.icon
              className={`size-5 shrink-0 transition-colors ${
                isActive
                  ? "text-[#C9A66B]"
                  : "text-[#A49D93] group-hover:text-[#B08D57]"
              }`}
            />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );

  const userInfo = (
    <div className="my-5 flex items-center gap-3 border-b border-[#E8E1D6] pb-5">
      <Avatar size="md">
        <Avatar.Image src={user?.image || ""} alt={user?.name || "Account"} />
        <Avatar.Fallback className="bg-gradient-to-br from-[#B08D57] to-[#8D7045] text-white font-semibold shadow-md shadow-[#B08D57]/30">
          {user?.name?.slice(0, 2).toUpperCase() || "AC"}
        </Avatar.Fallback>
      </Avatar>

      <div className="min-w-0 flex-1">
        <h4 className="truncate text-sm font-semibold text-[#25221F]">
          {isPending ? "Loading..." : user?.name || "Account"}
        </h4>
        <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B08D57]">
          {user?.role || "Account"}
        </p>
      </div>
    </div>
  );

  const bottomLinks = (
    <div className="flex flex-col gap-1 border-t border-[#E8E1D6] pt-4">
      <button
        type="button"
        onClick={handleSignOut}
        className="flex h-11 items-center gap-3 rounded-full px-4 text-sm font-medium text-red-600 transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-50 hover:shadow-sm"
      >
        <ArrowRightFromSquare className="size-5" />
        Sign Out
      </button>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-[#E8E1D6] bg-[linear-gradient(180deg,#FDFBF7_0%,#F8F5EF_100%)] p-5 shadow-[10px_0_40px_rgba(37,34,31,0.04)] lg:flex">
        <div className="flex min-h-0 flex-1 flex-col">
          {/* Brand */}
          <Link href="/" className="inline-flex items-center gap-2 py-2">
            <span className="flex size-9 items-center justify-center rounded-full bg-gradient-to-br from-[#B08D57] to-[#8D7045] font-heading text-xl text-white shadow-md shadow-[#B08D57]/30">
              N
            </span>

            <div>
              <h2 className="font-heading text-2xl font-semibold tracking-wide text-[#25221F]">
                NOORE
              </h2>
              <p className="text-[9px] font-medium uppercase tracking-[0.25em] text-[#B08D57]">
                Perfume House
              </p>
            </div>
          </Link>

          {userInfo}

          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#A49D93]">
            {user?.role === "admin" ? "Management" : "Menu"}
          </p>

          <div className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {navContent}
          </div>
        </div>

        {bottomLinks}
      </aside>

      {/* Mobile Top Bar + Sidebar Drawer */}
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-[#E8E1D6] bg-[#FDFBF7]/95 px-4 py-3 backdrop-blur lg:hidden">
        <Link href="/" className="inline-flex items-center gap-2">
          <span className="flex size-9 items-center justify-center rounded-full bg-gradient-to-br from-[#B08D57] to-[#8D7045] font-heading text-xl text-white shadow-md shadow-[#B08D57]/30">
            N
          </span>
          <span className="font-heading text-xl font-semibold tracking-wide text-[#25221F]">
            NOORE
          </span>
        </Link>

        <Drawer>
          <Button
            isIconOnly
            aria-label="Open dashboard navigation"
            className="rounded-full bg-[#25221F] text-[#C9A66B] shadow-lg shadow-[#25221F]/20"
            variant="secondary"
          >
            <LayoutSideContent className="size-5" />
          </Button>

          <Drawer.Backdrop>
            <Drawer.Content placement="left" className="bg-[#FDFBF7]">
              <Drawer.Dialog>
                <Drawer.CloseTrigger />

                <Drawer.Header>
                  <Drawer.Heading>
                    <Link href="/" className="flex items-center gap-2">
                      <span className="flex size-9 items-center justify-center rounded-full bg-gradient-to-br from-[#B08D57] to-[#8D7045] font-heading text-xl text-white shadow-md shadow-[#B08D57]/30">
                        N
                      </span>

                      <span className="font-heading text-2xl font-semibold tracking-wide text-[#25221F]">
                        NOORE
                      </span>
                    </Link>
                  </Drawer.Heading>
                </Drawer.Header>

                <Drawer.Body className="flex flex-col">
                  {userInfo}

                  <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#A49D93]">
                    {user?.role === "admin" ? "Management" : "Menu"}
                  </p>

                  {navContent}

                  <div className="mt-auto pt-6">{bottomLinks}</div>
                </Drawer.Body>
              </Drawer.Dialog>
            </Drawer.Content>
          </Drawer.Backdrop>
        </Drawer>
      </div>
    </>
  );
}
