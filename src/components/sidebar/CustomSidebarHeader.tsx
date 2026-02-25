import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

import Image from "next/image";
import Link from "next/link";

const CustomSidebarHeader = () => {
  return (
    <SidebarHeader className="p-4 items-center">
      <SidebarMenu>
        <SidebarMenuItem>
          <Link
            href={"/"}
            className="flex gap-4 items-center justify-start w-full"
          >
            <Image
              src={"/logo.png"}
              height={32}
              width={32}
              alt="ShadcnChat"
              className="rounded-md"
            />
            <p className={"font-playwrite tracking-wide"}>ShadcnChat.</p>
          </Link>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarHeader>
  );
};

export default CustomSidebarHeader;
