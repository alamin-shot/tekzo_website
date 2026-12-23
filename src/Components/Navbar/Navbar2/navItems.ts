import { isList, rec } from "@/lib/json";

/** Only the fields the menus draw: this list is sent inside every page's HTML. */
export const navItems = (list: unknown, picture: "logo" | "primary_logo"): unknown =>
  isList(list)
    ? list.map((entry) => {
        const item = rec(entry);
        return { id: item?.id, name: item?.name, slug: item?.slug, [picture]: item?.[picture] };
      })
    : list;
