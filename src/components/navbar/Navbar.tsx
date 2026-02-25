import Link from "next/link";
import NavbarModeToggle from "./NavbarModeToggle";
import NavbarEllipsis from "./NavbarEllipsis";
import NavbarSidebarController from "./NavbarSidebarController";

const Navbar = () => {
  return (
    <nav className="w-full flex justify-between items-center border-b border-gray-400 pb-4 sticky top-0 bg-background z-10 p-4 -mt-4">
      <NavbarSidebarController />
      <Link href={"/"} className="flex items-center gap-4">
        <p className="font-playwrite text-xl tracking-wide hidden sm:block">
          ShadcnChat.
        </p>
      </Link>
      <div className="flex items-center gap-2">
        <div className="hidden sm:block">
          <NavbarModeToggle />
        </div>
        <NavbarEllipsis />
      </div>
    </nav>
  );
};

export default Navbar;
