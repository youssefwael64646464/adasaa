
import { Link } from "react-router-dom";

const CheckIcon = () => (
  <svg className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
    />
  </svg>
);

const sections = [
  {
    title: "مقدمة",
    text: "مرحباً بك في عدسة. نحن نحترم خصوصيتك وملتزمون بحماية بياناتك الشخصية. ستعلمك سياسة الخصوصية هذه بكيفية العناية ببياناتك الشخصية عند زيارة موقعنا وتخبرك عن حقوق الخصوصية الخاصة بك.",
  },
  {
    title: "المعلومات التي نجمعها",

    list: [
      "الاسم وعنوان البريد الإلكتروني عند الاشتراك في النشرة",
      "بيانات الاستخدام مثل الصفحات التي تزورها",
      "معلومات الجهاز ونوع المتصفح",
      "عنوان IP والموقع التقريبي",
    ],
  },
  {
    title: "كيف نستخدم معلوماتك",
    list: [
      "لتقديم خدمتنا والحفاظ عليها",
      "لإخطارك بالتغييرات في خدمتنا",
      "لتقديم دعم العملاء",
      "لجمع تحليلات أو معلومة قيمة لتحسين خدمتنا",
      "لمراقبة استخدام خدمتنا",
      "لاكتشاف ومعالجة المشاكل التقنية",
    ],
  },
  {
    title: "ملفات تعريف الارتباط",
    text: "نستخدم ملفات تعريف الارتباط وتقنيات التتبع المشابهة لتتبع النشاط على موقعنا. يمكنك توجيه متصفحك لرفض جميع ملفات تعريف الارتباط أو للإشارة عند إرسال ملف تعريف ارتباط. ومع ذلك، إذا لم تقبل ملفات تعريف الارتباط، فقد لا تتمكن من استخدام بعض أجزاء موقعنا.",
  },
  {
    title: "أمان البيانات",
    text: "لقد وضعنا تدابير أمنية مناسبة لمنع فقدان بياناتك الشخصية أو استخدامها أو الوصول إليها بشكل غير مصرح به عن طريق الخطأ. نحن نحد الوصول إلى بياناتك الشخصية لأولئك الذين لديهم حاجة عمل للمعرفة.",
  },
  {
    title: "حقوقك",
    list: [
      "طلب الوصول إلى بياناتك الشخصية",
      "طلب تصحيح بياناتك الشخصية",
      "طلب مسح بياناتك الشخصية",
      "الاعتراض على معالجة بياناتك الشخصية",
      "طلب تقييد معالجة بياناتك الشخصية",
      "الحق في سحب الموافقة",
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

export default function Privacy() {
  return (
    <div className="bg-[#0a0a0a]">
      {/* Header */}
      <header className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[#0a0a0a]"></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(38,38,38,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(38,38,38,0.5)_1px,transparent_1px)] bg-[size:60px_60px]"></div>
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 right-20 w-72 h-72 bg-orange-500/20 rounded-full blur-[100px]"></div>
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <nav className="flex items-center justify-center gap-2 text-sm mb-8">
            <Link to="/" className="text-neutral-400 hover:text-white transition-colors">
              الرئيسية
            </Link>
            <svg className="w-4 h-4 text-neutral-600 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-orange-500 font-medium">سياسة الخصوصية</span>
          </nav>

          <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-500/10 backdrop-blur-sm rounded-2xl border border-orange-500/30 mb-6">
            <svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">سياسة الخصوصية</h1>
          <p className="text-neutral-400 text-lg">آخر تحديث: 15 يناير 2026</p>
        </div>
      </header>

  
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
    
        <div className="bg-orange-500/10 border border-orange-500/20 rounded-2xl p-6 mb-12">
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-orange-500 mb-1">خصوصيتك تهمنا</h3>
              <p className="text-orange-300/80 text-sm">
                نحن ملتزمون بحماية معلوماتك الشخصية والشفافية بشأن ما نجمعه.
              </p>
            </div>
          </div>
        </div>

  
        <div className="space-y-12">
          {sections.map((section, index) => (
            <section key={section.title} className="group">
              <SectionTitle number={index + 1}>{section.title}</SectionTitle>
              <div className="pr-11">
                {section.text && (
                  <p className="text-neutral-400 leading-relaxed">{section.text}</p>
                )}
                {section.list && (
                  <ul className="space-y-3">
                    {section.list.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-neutral-400">
                        <CheckIcon />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}

  
          <section className="group">
            <SectionTitle number={sections.length + 1}>تواصل معنا</SectionTitle>
            <div className="pr-11">
              <p className="text-neutral-400 leading-relaxed mb-4">
                إذا كان لديك أي أسئلة حول سياسة الخصوصية هذه، يرجى التواصل معنا:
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

    
        <div className="mt-16 pt-8 border-t border-[#262626]">
          <p className="text-neutral-500 text-sm text-center">
            باستخدام موقعنا، فإنك توافق على سياسة الخصوصية هذه. انظر أيضاً{" "}
            <Link to={"/terms"} className="text-orange-500 hover:text-orange-400 font-medium">
              شروط الخدمة
            </Link>
          
          </p>
        </div>
      </div>
    </div>
  );
}