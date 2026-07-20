import { navLinks } from "./navLink";
import Link from "next/link";

export default function Navigation(){
return(
 <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
    {navLinks.map((link) => (
        <Link
        key={link.href}
        href={link.href}
       className="hover:text-gray-600 transition-colors text-black"
        >
            {link.label}
        </Link>
    ))}
    </nav>
)
}