import Link from "next/link";
import Image from "next/image";
import NavLink from "./navlink";
const Navbar = () => {
  return (
    <div className="fixed top-0 w-full bg-white shadow-sm z-20">
      <div className="max-w-screen mx-auto flex flex-wrap items-center justify-around">
        <Link href="/" className="text-lg font-bold py-4">
          <Image
            src="/logo.png"
            alt="Logo"
            width={120}
            height={40}
            priority
            className="object-contain"
          />
        </Link>
        <NavLink />
      </div>
    </div>
  );
};

export default Navbar;
