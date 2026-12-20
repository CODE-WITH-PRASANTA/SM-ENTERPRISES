import {
  LayoutDashboard,
  Package,
  Layers,
  ShoppingCart,
  Settings,
} from "lucide-react";

export const menuSections = [
  {
    label: "MAIN MENU",
    items: [
      { title: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
      { title: "Products", path: "/admin/products", icon: Package },
      { title: "Categories", path: "/admin/categories", icon: Layers },
      { title: "Orders", path: "/admin/orders", icon: ShoppingCart },
    ],
  },
  {
    label: "GENERAL",
    items: [{ title: "Settings", path: "/admin/settings", icon: Settings }],
  },
];

export const flatRoutes = menuSections.flatMap((section) =>
  section.items.map((item) => ({ ...item, parent: null }))
);

export const findRoute = (pathname = "") =>
  flatRoutes.find(
    (r) => pathname === r.path || pathname.startsWith(r.path + "/")
  ) || null;

export const prettify = (pathname = "") => {
  const last = pathname.split("/").filter(Boolean).pop() || "Dashboard";
  return last
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
};