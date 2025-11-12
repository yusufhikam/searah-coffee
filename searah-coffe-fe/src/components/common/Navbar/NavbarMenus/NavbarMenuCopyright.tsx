import { cn } from "@/lib/utils";

const NavbarMenuCopyright = ({ isOpen }: { isOpen: boolean }) => {
  return (
    <div
      className={cn(
        "font-vcNudgeNormal flex w-full flex-col justify-between gap-2 border-t px-5 py-2 transition-opacity duration-300 sm:flex-row sm:items-center",
        isOpen ? "opacity-100" : "opacity-0",
      )}
    >
      <h2 className="order-last sm:order-first">
        © 2025 Searah Coffe. All Rights Reserved
      </h2>
      <h2>Cilandak, Jakarta Selatan, Indonesia.</h2>
    </div>
  );
};

export default NavbarMenuCopyright;
