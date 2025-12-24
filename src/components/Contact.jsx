import { motion } from "framer-motion";
import { Mail, MapPin, Github, Instagram } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="
        scroll-mt-16 py-32
        bg-gradient-to-b
        from-gray-100 to-white
        dark:from-black dark:to-neutral-900
      "
    >
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-16">

        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-4xl font-bold mb-6">
            Let’s work <span className="text-red-500">together</span>
          </h2>

          <p className="text-gray-600 dark:text-white/60 mb-10">
            Have a project in mind or just want to say hello?  
            I’m always open to new opportunities.
          </p>

          <div className="space-y-5">
            <ContactItem icon={<Mail />} text="lyngocan2222@gmail.com" />
            <ContactItem icon={<MapPin />} text="Ho Chi Minh City, Vietnam" />
            <ContactItem icon={<Github />} text="https://github.com/LyNgocAn3458fjus" />
            <ContactItem icon={<Instagram />} text="@lngoc.an" />
          </div>
        </motion.div>

        {/* RIGHT – FORM */}
        <motion.form
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="
            p-8 rounded-2xl
            bg-white shadow-lg
            dark:bg-white/5 dark:backdrop-blur-xl
          "
        >
          <Input placeholder="Your name" />
          <Input placeholder="Email address" />

          <textarea
            rows="4"
            placeholder="Your message"
            className="
              w-full mt-6 p-4 rounded-xl outline-none
              bg-gray-100 text-black
              focus:ring-2 focus:ring-red-500
              dark:bg-black/40 dark:text-white
            "
          />

          <button
            className="
              mt-8 w-full py-3 rounded-xl
              bg-red-500 text-white font-semibold
              hover:bg-red-600 transition
            "
          >
            Send Message
          </button>
        </motion.form>
      </div>
    </section>
  );
}

function ContactItem({ icon, text }) {
  return (
    <div className="flex items-center gap-4 text-gray-700 dark:text-white/80">
      <span className="text-red-500">{icon}</span>
      <span>{text}</span>
    </div>
  );
}

function Input({ placeholder }) {
  return (
    <input
      placeholder={placeholder}
      className="
        w-full p-4 mt-6 rounded-xl outline-none
        bg-gray-100 text-black
        focus:ring-2 focus:ring-red-500
        dark:bg-black/40 dark:text-white
      "
    />
  );
}
