export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-16 py-24 bg-white dark:bg-zinc-900"
    >
      <div className="max-w-6xl mx-auto px-4">

        {/* TITLE */}
        <h2 className="text-3xl font-bold mb-10">
          About <span className="text-red-500">Me</span>
        </h2>

        {/* CONTENT */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* LEFT – DESCRIPTION */}
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            I’m An, a Full-stack developer who has recently graduated. I have a
            strong passion for software development and am always eager to learn
            and challenge myself. During my internship at a company, I gained
            valuable knowledge and skills — from team collaboration to optimizing
            product performance.
            <br /><br />
            Besides coding, I’m also passionate about UI/UX, as I believe that a
            great product should not only function well but also look beautiful
            and be user-friendly — simply because I love aesthetics. My goal is
            to become a well-rounded developer with the ability to lead and
            mentor the next generation of programmers.
          </p>

          {/* RIGHT – INFO */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

            <InfoItem label="Full Name" value="Ly Ngoc An" />
            <InfoItem label="Age" value="29" />
            <InfoItem label="Location" value="Ho Chi Minh City" />
            <InfoItem label="Favorite" value="Photographer, Designer" />
            <InfoItem label="Study" value="Huflit" />
            <InfoItem label="State" value="Single" />

          </div>
        </div>
      </div>
    </section>
  );
}

/* SMALL COMPONENT – CLEAN & REUSABLE */
function InfoItem({ label, value }) {
  return (
    <div className="border border-black/10 dark:border-white/10 rounded-lg p-4">
      <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
      <p className="font-semibold mt-1">{value}</p>
    </div>
  );
}
