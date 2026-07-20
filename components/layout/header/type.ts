import { Dispatch, SetStateAction } from "react";

export interface HeaderActionsProps {
  openCart: boolean;
  setOpenCart: Dispatch<SetStateAction<boolean>>;
  openMenu: boolean;
  setOpenMenu: Dispatch<SetStateAction<boolean>>;
}

export interface MobileMenuProps {
  openMenu: boolean;
  setOpenMenu: Dispatch<SetStateAction<boolean>>;
}

export interface CartDrawerProps {
  openCart: boolean;
  setOpenCart: Dispatch<SetStateAction<boolean>>;
}