import React from 'react';
import { Link } from 'react-router-dom';
import { siteInfo } from '../data/siteData';

export default function PrivacyPage() {
  const sections = [
    {
      title: 'مقدمة',
      content: `مرحباً بك في ${siteInfo.name}. نحن نحترم خصوصيتك وملتزمون بحماية بياناتك الشخصية. ستعلمك سياسة الخصوصية هذه بكيفية العناية ببياناتك الشخصية عند زيارة موقعنا وتخبرك عن حقوق الخصوصية الخاصة بك.`
    },
    {
      title: 'المعلومات التي نجمعها',
      items: [
        { label: 'بيانات الهوية', desc: 'تشمل الاسم الأول، الاسم الأخير، اسم المستخدم أو معرف مشابه.' },
        { label: 'بيانات الاتصال', desc: 'تشمل عنوان البريد الإلكتروني.' },
        { label: 'البيانات التقنية', desc: 'تشمل عنوان IP، نوع المتصفح، المنطقة الزمنية، ونظام التشغيل.' },
        { label: 'بيانات الاستخدام', desc: 'تشمل معلومات حول كيفية استخدامك لموقعنا وخدماتنا.' }
      ]
    },
    {
      title: 'كيف نستخدم معلوماتك',
      items: [
        'لتقديم خدمتنا والحفاظ عليها',
        'لإخطارك بالتغييرات في خدمتنا',
        'لتقديم دعم العملاء',
        'لجمع تحليلات أو معلومات قيمة لتحسين خدمتنا',
        'لمراقبة استخدام خدمتنا',
        'لاكتشاف ومنع ومعالجة المشاكل التقنية'
      ]
    },
    {
      title: 'ملفات تعريف الارتباط',
      content:
        'نستخدم ملفات تعريف الارتباط وتقنيات التتبع المشابهة لتتبع النشاط على موقعنا. يمكنك توجيه متصفحك لرفض جميع ملفات تعريف الارتباط أو للإشارة عند إرسال ملف تعريف ارتباط. ومع ذلك، إذا لم تقبل ملفات تعريف الارتباط، فقد لا تتمكن من استخدام بعض أجزاء موقعنا.'
    },
    {
      title: 'أمان البيانات',
      content:
        'لقد وضعنا تدابير أمنية مناسبة لمنع فقدان بياناتك الشخصية أو استخدامها أو الوصول إليها بشكل غير مصرح به عن طريق الخطأ. نحن نحد الوصول إلى بياناتك الشخصية لأولئك الذين لديهم حاجة عملية للمعرفة.'
    },
    {
      title: 'حقوقك',
      items: [
        'طلب الوصول إلى بياناتك الشخصية',
        'طلب تصحيح بياناتك الشخصية',
        'طلب مسح بياناتك الشخصية',
        'الاعتراض على معالجة بياناتك الشخصية',
        'طلب تقييد معالجة بياناتك الشخصية',
        'الحق في سحب الموافقة'
      ]
    }
  ];

  return (
    <div className="bg-[#0a0a0a]">
      <header className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[#0a0a0a]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(38,38,38,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(38,38,38,0.5)_1px,transparent_1px)] bg-[size:60px_60px]" />
        <div className="absolute inset-0 opacity-30 pointer-events-none">
          <div className="absolute top-20 right-20 w-72 h-72 bg-orange-500/20 rounded-full blur-[100px]" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <nav className="flex items-center justify-center gap-2 text-sm mb-8">
            <Link to="/" className="text-neutral-400 hover:text-white transition-colors">
              الرئيسية
            </Link>
            <svg className="w-4 h-4 text-neutral-600 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-orange-500 font-medium">سياسة الخصوصية</span>
          </nav>

          <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-500/10 backdrop-blur-sm rounded-2xl border border-orange-500/30 mb-6">
            <svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            سياسة الخصوصية
          </h1>
          <p className="text-neutral-400 text-lg">آخر تحديث: 15 يناير 2026</p>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-orange-500/10 border border-orange-500/20 rounded-2xl p-6 mb-12">
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-orange-500 mb-1">خصوصيتك تهمنا</h3>
              <p className="text-orange-300/80 text-sm">
                نحن ملتزمون بحماية خصوصيتك وضمان أمان معلوماتك الشخصية. توضح هذه السياسة كيف نجمع ونستخدم ونحمي بياناتك.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-12">
          {sections.map((section, idx) => (
            <div key={idx} className="bg-[#111111] rounded-2xl p-8 border border-[#262626]">
              <div className="flex items-center gap-4 mb-6">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-orange-500/10 text-orange-500 text-sm font-bold border border-orange-500/20">
                  {idx + 1}
                </span>
                <h2 className="text-xl font-bold text-white">{section.title}</h2>
              </div>

              {section.content && (
                <p className="text-neutral-400 leading-relaxed text-sm mb-4">
                  {section.content}
                </p>
              )}

              {section.items && (
                <ul className="space-y-3">
                  {section.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start gap-3 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2 flex-shrink-0" />
                      {typeof item === 'string' ? (
                        <span className="text-neutral-400">{item}</span>
                      ) : (
                        <div>
                          <strong className="text-white ml-2">{item.label}:</strong>
                          <span className="text-neutral-400">{item.desc}</span>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 text-center border-t border-[#262626] pt-12">
          <p className="text-neutral-400 text-sm mb-4">هل لديك أسئلة حول سياسة الخصوصية الخاصة بنا؟</p>
          <a
            href={`mailto:${siteInfo.email}`}
            className="btn-primary inline-flex items-center gap-2 text-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span>تواصل معنا</span>
          </a>
        </div>
      </div>
    </div>
  );
}
