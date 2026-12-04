// src/lib/queries/menu.ts
import { fetchGraphQL } from "@/lib/graphql-client";
import { wpPath } from "@/lib/wpLink";
import type { MenuItemRaw, NavItem } from "@/types/header";

const DEFAULT_MENU_SLUG = "main-menu";

const MENU_QUERY = `
  query WpMenu($id: ID!, $idType: MenuNodeIdTypeEnum!) {
    menu(id: $id, idType: $idType) {
      menuItems(first: 100) { nodes { id label uri parentId } }
    }
  }
`;

// WP returns a flat list with parentId; the dropdown UI needs a tree
function buildTree(items: MenuItemRaw[]): NavItem[] {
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

// Nav Menu ACF fields return the menu ID; null until "Show in GraphQL" is on for that field
export async function getMenuId(group: string, field: string): Promise<string | null> {
  try {
    const data = await fetchGraphQL<{ headerFooterAcfHeadless: Record<string, Record<string, string | number | null> | null> | null }>(
      `query MenuId { headerFooterAcfHeadless { ${group} { ${field} } } }`,
    );
    const id = data.headerFooterAcfHeadless?.[group]?.[field];
    return id ? String(id) : null;
  } catch {
    return null;
  }
}

// no id yet => the default WP menu, so the menu is never empty while ACF is being set up
export async function getMenu(id: string | null): Promise<NavItem[]> {
  const variables = id ? { id, idType: "DATABASE_ID" } : { id: DEFAULT_MENU_SLUG, idType: "SLUG" };
  try {
    const data = await fetchGraphQL<{ menu: { menuItems: { nodes: MenuItemRaw[] } } | null }>(MENU_QUERY, variables);
    return buildTree(data.menu?.menuItems.nodes ?? []);
  } catch {
    return [];
  }
}
