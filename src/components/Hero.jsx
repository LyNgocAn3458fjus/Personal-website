import { motion } from "framer-motion";
import { ReactTyped } from "react-typed";
import profile from "../imgs/profile2.png";

export default function Hero() {
  return (
    <section
      id="hero"
      className="
        min-h-screen flex items-center
        bg-gradient-to-br
        from-gray-100 via-white to-gray-100
        dark:from-black dark:via-gray-900 dark:to-black
      "
    >
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 px-4">

        {/* LEFT – TEXT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* TITLE */}
          <h1 className="text-5xl font-extrabold mb-4
            text-black dark:text-white">
            Hi, I'm <span className="text-red-500">An</span>
          </h1>

          {/* ROLE */}
          <h2 className="
            text-2xl font-semibold
            bg-gradient-to-r from-red-500 to-orange-400
            bg-clip-text text-transparent
            mb-6
          ">
            Full-Stack Developer
          </h2>

          {/* TYPED TEXT */}
          <ReactTyped
            strings={[
              "I build modern web experiences.",
              "I care about UI & performance.",
              "I love clean and scalable code."
            ]}
            typeSpeed={40}
            backSpeed={30}
            loop
            className="text-gray-600 dark:text-white/70"
          />
        </motion.div>

        {/* RIGHT – AVATAR */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center relative"
        >
          {/* GLOW */}
          <div
            className="
              absolute inset-0 rounded-full
              bg-red-500/30 blur-3xl
              animate-pulse
            "
          />

          {/* IMAGE */}
          <img
            src={profile}
            alt="Profile"
            className="
              relative w-72 h-72 rounded-full
              border border-black/10
              dark:border-white/10
            "
          />
        </motion.div>

      </div>
    </section>
  );
}
