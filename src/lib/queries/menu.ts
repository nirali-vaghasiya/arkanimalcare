// src/lib/queries/menu.ts
import { wpPath } from "@/lib/wpLink";
import type { MenuItemRaw, NavItem } from "@/types/header";

// WP returns a flat list with parentId; the dropdown UI needs a tree
export function buildTree(items: MenuItemRaw[]): NavItem[] {
  const nodes = new Map<string, NavItem>(
    items.map((i) => [i.id, { id: i.id, label: i.label, href: wpPath(i.uri, "/"), children: [] }]),
  );
  const roots: NavItem[] = [];
  for (const item of items) {
    const node = nodes.get(item.id)!;
    const parent = item.parentId ? nodes.get(item.parentId) : null;
    (parent ? parent.children : roots).push(node);
  }
  return roots;
}
