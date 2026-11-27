const values = [
  {
    icon: "fa-bullseye",
    title: "الجودة أولاً",
    text: "محتوى مدروس ومكتوب بخبرة",
    gradient: "from-orange-500 to-yellow-500",
  },
  {
    icon: "fa-bolt",
    title: "تركيز عملي",
    text: "أمثلة واقعية يمكنك تطبيقها اليوم",
    gradient: "from-orange-600 to-orange-400",
  },
  {
    icon: "fa-handshake",
    title: "المجتمع",
    text: "تعلم مع آلاف المصورين",
    gradient: "from-orange-500 to-yellow-500",
  },
  {
    icon: "fa-arrows-rotate",
    title: "دائماً محدث",
    text: "أحدث الاتجاهات وأفضل الممارسات",
    gradient: "from-orange-600 to-orange-400",
  },
];


export default function Rate() {
  return (
    <section className="py-20 bg-[#111111] border-y border-[#262626]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 flex items-center justify-center gap-3">
            <span className="w-1.5 h-8 bg-gradient-to-b from-orange-500 to-yellow-500 rounded-full"></span>
            قيمنا
            <span className="w-1.5 h-8 bg-gradient-to-b from-yellow-500 to-orange-500 rounded-full"></span>
          </h2>
          <p className="text-lg text-neutral-400 max-w-2xl mx-auto">
            المبادئ التي توجه كل ما نقوم بإنشائه
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((item) => (
            <div
              key={item.title}
              className="group p-6 bg-[#161616] rounded-2xl border border-[#262626] hover:border-orange-500/30 transition-all duration-300 text-center relative overflow-hidden"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
              ></div>
              <div className="relative">
                <i className={`fa-solid ${item.icon} text-4xl text-orange-500 mb-4 block`}></i>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-orange-500 transition-colors">
                  {item.title}
                </h3>
                <p className="text-neutral-400 text-sm">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}