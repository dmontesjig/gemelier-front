import type { IconName } from "../icons";

export type menuItem = {
  key: string;
  label: string;
  icon: IconName;
  routeName: string;
};

export type menuItemList = menuItem[];
