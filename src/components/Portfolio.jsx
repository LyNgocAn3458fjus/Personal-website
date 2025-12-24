import { motion } from "framer-motion";

import ecommerceImg from "../imgs/ecommer.jpg";
import blogImg from "../imgs/work.jpg";
import todoImg from "../imgs/TODO.jpg";


const projects = [
   {
    title: "E-commerce Platform",
    tech: "React • Node • MySQL",
    image: ecommerceImg,
  },
  {
    title: "Blog Website",
    tech: "HTML • CSS • JS",
    image: blogImg,
  },
  {
    title: "Todo App",
    tech: "React • Firebase",
    image: todoImg,
  },
];


export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="
        scroll-mt-16 py-28
        bg-gray-100
        dark:bg-black
      "
    >
      <div className="max-w-6xl mx-auto px-4">

        {/* TITLE */}
        <h2 className="text-4xl font-bold mb-12 text-center
          text-black dark:text-white">
          Selected Projects
        </h2>

        {/* GRID */}
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="
                relative group rounded-2xl overflow-hidden
                bg-white shadow-lg
                dark:bg-neutral-900 dark:shadow-none
              "
            >
              {/* IMAGE */}
              <img
                src={p.image}
                alt={p.title}
                className="
                  w-full h-64 object-cover
                  transition duration-500
                  group-hover:scale-110
                "
              />

              {/* OVERLAY */}
              <div
                className="
                  absolute inset-0
                  bg-black/70 opacity-0
                  group-hover:opacity-100
                  transition duration-500
                  flex flex-col justify-end p-6
                "
              >
                <h3 className="text-xl font-semibold text-white">
                  {p.title}
                </h3>

                <p className="text-white/60 text-sm mt-1">
                  {p.tech}
                </p>

                <button
                  className="
                    mt-4 self-start px-4 py-2
                    border border-red-500 text-red-500
                    rounded-lg
                    hover:bg-red-500 hover:text-white
                    transition
                  "
                >
                  View Project
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
