import { Link } from "react-router-dom";

const XIcon = () => (
  <svg className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);

const sections = [
  {
    title: "الموافقة على الشروط",
    paragraphs: [
      "بالوصول أو استخدام عدسة، فإنك توافق على الالتزام بشروط الخدمة هذه وجميع القوانين واللوائح المعمول بها. إذا لم توافق على أي من هذه الشروط، فأنت ممنوع من استخدام هذا الموقع أو الوصول إليه.",
    ],
  },
  {
    title: "رخصة الاستخدام",
    paragraphs: [
      
      "يُمنح إذن بعرض نسخة واحدة من المواد على موقع عدسة للاستخدام الشخصي غير التجاري فقط. هذا ترخيص وليس نقلاً للملكية.",
    ],
    listIntro: "بموجب هذا الترخيص لا يجوز لك:",
    list: [
      "تعديل أو نسخ المواد",
      "استخدام المواد لأي غرض تجاري أو للعرض العام",
      "محاولة فك أو عكس هندسة أي برنامج على الموقع",
      "إزالة أي حقوق نشر أو علامات ملكية من المواد",
      "نقل المواد إلى شخص آخر أو نسخها على أي خادم آخر",
    ],
  },
  {
    title: "إخلاء المسؤولية",
    paragraphs: [
      "المواد الموجودة على موقع عدسة مقدمة على أساس \"كما هي\". عدسة لا يقدم أي ضمانات، صريحة أو ضمنية، ويخلي مسؤوليته من جميع الضمانات الأخرى.",
    ],
  },
  {
    title: "القيود",
    paragraphs: [
      "في أي حال من الأحوال، لن يكون عدسة أو مورديه مسؤولين عن أي أضرار ناتجة عن استخدام أو عدم القدرة على استخدام المواد على الموقع.",
    ],
  },
  {
    title: "محتوى المستخدم",
    paragraphs: [
  
      "قد يتيح لك الموقع نشر تعليقات أو محتوى آخر. أنت مسؤول عن أي محتوى تنشره.",
    ],
    listIntro: "يجب ألا يكون محتواك:",
    list: [
      "غير قانوني أو مسيء أو تشهيري",
      "منتهكاً لحقوق الملكية الفكرية للآخرين",
      "يحتوي على برمجيات ضارة أو فيروسات",
      "إعلانات أو رسائل غير مرغوب فيها",
    ],
  },
  {
    title: "التعديلات",
    paragraphs: [
      "قد يراجع عدسة شروط الخدمة هذه في أي وقت دون إشعار. باستخدام هذا الموقع، فإنك توافق على الالتزام بالنسخة الحالية من شروط الخدمة.",
    ],
  },
];

function SectionTitle({ number, children }) {
  return (
    <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
      <span className="flex items-center justify-center w-8 h-8 bg-gradient-to-br from-orange-500 to-yellow-500 text-white text-sm font-bold rounded-lg">
        {number}
      </span>
      {children}
    </h2>
  );
}

export default function Terms() {
  return (
    <div className="bg-[#0a0a0a]">
      {/* Header */}
      <header className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[#0a0a0a]"></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(38,38,38,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(38,38,38,0.5)_1px,transparent_1px)] bg-[size:60px_60px]"></div>
        <div className="absolute inset-0 opacity-30">
          <div className="absolute bottom-20 left-20 w-72 h-72 bg-yellow-500/20 rounded-full blur-[100px]"></div>
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <nav className="flex items-center justify-center gap-2 text-sm mb-8">
            <Link to="/" className="text-neutral-400 hover:text-white transition-colors">
              الرئيسية
            </Link>
            <svg className="w-4 h-4 text-neutral-600 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-orange-500 font-medium">شروط الخدمة</span>
          </nav>

          <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-500/10 backdrop-blur-sm rounded-2xl border border-orange-500/30 mb-6">
            <svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">شروط الخدمة</h1>
          <p className="text-neutral-400 text-lg">آخر تحديث: 15 يناير 2026</p>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* الصندوق الأصفر */}
        <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-2xl p-6 mb-12">
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <svg className="w-6 h-6 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-yellow-500 mb-1">إشعار مهم</h3>
              <p className="text-yellow-300/80 text-sm">
                يرجى قراءة شروط الخدمة هذه بعناية قبل استخدام موقعنا. بالوصول أو استخدام عدسة، فإنك توافق على الالتزام بهذه الشروط.
              </p>
            </div>
          </div>
        </div>

        {/* الأقسام */}
        <div className="space-y-12">
          {sections.map((section, index) => (
            <section key={section.title} className="group">
              <SectionTitle number={index + 1}>{section.title}</SectionTitle>
              <div className="pr-11">
                {section.paragraphs.map((text) => (
                  <p key={text} className="text-neutral-400 leading-relaxed mb-4">
                    {text}
                  </p>
                ))}

                {section.list && (
                  <>
                    <p className="text-neutral-300 font-medium mb-3">{section.listIntro}</p>
                    <ul className="space-y-2">
                      {section.list.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-neutral-400">
                          <XIcon />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </section>
          ))}

          {/* معلومات الاتصال */}
          <section className="group">
            <SectionTitle number={sections.length + 1}>معلومات الاتصال</SectionTitle>
            <div className="pr-11">
              <p className="text-neutral-400 leading-relaxed mb-4">
                إذا كان لديك أي أسئلة حول شروط الخدمة هذه، يرجى التواصل معنا:
              </p>
              <a
                href="mailto:hello@adasah.com"
                className="inline-flex items-center gap-2 text-orange-500 hover:text-orange-400 font-medium"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                hello@adasah.com
              </a>
            </div>
          </section>
        </div>

        {/* الفوتر */}
        <div className="mt-16 pt-8 border-t border-[#262626]">
          <p className="text-neutral-500 text-sm text-center">
            باستخدام موقعنا، فإنك توافق على شروط الخدمة هذه. انظر أيضاً{" "}
            <Link to="/privacy" className="text-orange-500 hover:text-orange-400 font-medium">
              سياسة الخصوصية
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}