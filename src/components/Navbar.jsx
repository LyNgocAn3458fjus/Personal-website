import { Sun, Moon } from "lucide-react";
import useTheme from "../hooks/useTheme";
import { motion } from "framer-motion";
import { useState } from "react";

export default function Navbar() {
  const menu = ["home", "about", "portfolio", "skills", "contact"];
  const { dark, setDark } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white dark:bg-black text-black dark:text-white">
      <div className="max-w-6xl mx-auto h-16 px-4 flex items-center justify-between">

        {/* LOGO */}
        <a href="#navbar" className="text-xl font-bold">
          AN<span className="text-red-500">.</span>
        </a>

        {/* MENU */}
        <motion.div
          initial={false}
          animate={{
            opacity: open || window.innerWidth >= 1024 ? 1 : 0,
            y: open ? 0 : -10
          }}
          className={`
            flex gap-8 items-center
            lg:static lg:flex-row
            absolute left-0 top-16 w-full lg:w-auto
            flex-col lg:bg-transparent
            bg-white dark:bg-black
            transition-all
            ${open ? "block" : "hidden"} lg:flex
          `}
        >
          {menu.map(item => (
            <a
              key={item}
              href={`#${item}`}
              onClick={() => setOpen(false)}
              className="py-4 lg:py-0 hover:text-red-500"
            >
              {item}
            </a>
          ))}
        </motion.div>

        {/* ACTIONS */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setDark(!dark)}
            className="p-2 rounded-full hover:bg-black/10 dark:hover:bg-white/10"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden text-xl"
          >
            ☰
          </button>
        </div>
      </div>
    </nav>
  );
}
