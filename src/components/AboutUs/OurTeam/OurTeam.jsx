

import { FaTwitter, FaGithub, FaLinkedinIn } from "react-icons/fa";

const socials = [
  { icon: <FaTwitter />, hover: "hover:bg-orange-500", label: "Twitter" },
  { icon: <FaGithub />, hover: "hover:bg-neutral-700", label: "GitHub" },
  { icon: <FaLinkedinIn />, hover: "hover:bg-blue-600", label: "LinkedIn" },
];

export default function OurTeam({ posts }) {
  console.log(posts)
  
  const authors = Array.from(
    new Map(posts.map((post) => [post.author.name, post.author])).values()
  ); 

  return (
    <section className="py-20 bg-[#0a0a0a]">
  
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
            <div className="section-label inline-flex items-center gap-2 mb-8  rounded-full" >
      <span className="relative flex h-2 w-2" >

<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75" ></span>
<span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500" ></span>

      </span>
      <span className="text-sm font-medium text-neutral-300 "> فريقنا  </span>
    
    </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">تعرف على كتابنا</h2>
          <p className="text-lg text-neutral-400  mx-auto">
            فريقنا من المصورين والكتاب ذوي الخبرة شغوفون بمشاركة معرفتهم مع المجتمع.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {authors.map((author) => (
            <div
              key={author.name}
              className="group bg-[#161616] rounded-2xl p-6 text-center border border-[#262626] hover:border-orange-500/30 transition-all duration-300"
            >
              <div className="relative inline-block mb-4">
                <img
                  src={author.avatar}
                  alt={author.name}
                  className="w-24 h-24 rounded-full object-cover ring-4 ring-[#262626] group-hover:ring-orange-500/30 transition-all"
                />
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-orange-500 rounded-full border-2 border-[#161616] flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" />
                  </svg>
                </div>
              </div>

              <h3 className="font-bold text-white text-lg">{author.name}</h3>
              <p className="text-orange-500 text-sm font-medium mb-4">{author.role}</p>

              <div className="flex justify-center gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href="#"
                    aria-label={s.label}
                    className={`w-9 h-9 bg-[#262626] rounded-lg flex items-center justify-center text-neutral-500 ${s.hover} hover:text-white transition-colors`}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}