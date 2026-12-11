import React from 'react';
import { Link } from 'react-router-dom';
import { siteInfo } from '../data/siteData';

export default function TermsPage() {
  const sections = [
    {
      title: 'الموافقة على الشروط',
      content: `بالوصول أو استخدام ${siteInfo.name}، فإنك توافق على الالتزام بشروط الخدمة هذه وجميع القوانين واللوائح المعمول بها. إذا لم توافق على أي من هذه الشروط، فأنت ممنوع من استخدام هذا الموقع أو الوصول إليه.`
    },
    {
      title: 'رخصة الاستخدام',
      content: `يُمنح الإذن للوصول المؤقت إلى المواد على موقع ${siteInfo.name} للعرض الشخصي غير التجاري فقط. هذا منح ترخيص وليس نقل ملكية.`,
      itemsLabel: 'بموجب هذا الترخيص لا يجوز لك:',
      items: [
        'تعديل أو نسخ المواد',
        'استخدام المواد لأي غرض تجاري أو للعرض العام',
        'محاولة فك أو عكس هندسة أي برنامج على الموقع',
        'إزالة أي حقوق نشر أو علامات ملكية من المواد',
        'نقل المواد إلى شخص آخر أو نسخها على أي خادم آخر'
      ]
    },
    {
      title: 'إخلاء المسؤولية',
      content: `المواد الموجودة على موقع ${siteInfo.name} مقدمة على أساس "كما هي". ${siteInfo.name} لا يقدم أي ضمانات، صريحة أو ضمنية، ويخلي مسؤوليته من جميع الضمانات الأخرى.`
    },
    {
      title: 'القيود',
      content: `في أي حال من الأحوال، لن يكون ${siteInfo.name} أو مورديه مسؤولين عن أي أضرار ناتجة عن استخدام أو عدم القدرة على استخدام المواد على الموقع.`
    },
    {
      title: 'محتوى المستخدم',
      content:
        'إذا نشرت محتوى على موقعنا (مثل التعليقات)، فإنك تمنحنا ترخيصاً غير حصري وعالمي ومجاني لاستخدام هذا المحتوى وإعادة إنتاجه وتعديله وتوزيعه.',
      itemsLabel: 'يجب ألا يكون محتواك:',
      items: [
        'أن يكون تشهيرياً أو فاحشاً أو مسيئاً',
        'انتهاك حقوق الملكية الفكرية للآخرين',
        'احتواء فيروسات أو أكواد ضارة',
        'انتهاك أي قوانين أو لوائح معمول بها',
        'الإعلان عن منتجات أو خدمات غير مصرح بها'
      ]
    },
    {
      title: 'التعديلات',
      content: `قد يراجع ${siteInfo.name} شروط الخدمة هذه في أي وقت دون إشعار. باستخدام هذا الموقع، فإنك توافق على الالتزام بالنسخة الحالية من شروط الخدمة.`
    }
  ];

  return (
    <div className="bg-[#0a0a0a]">
      <header className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[#0a0a0a]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(38,38,38,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(38,38,38,0.5)_1px,transparent_1px)] bg-[size:60px_60px]" />
        <div className="absolute inset-0 opacity-30 pointer-events-none">
          <div className="absolute bottom-20 left-20 w-72 h-72 bg-yellow-500/20 rounded-full blur-[100px]" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <nav className="flex items-center justify-center gap-2 text-sm mb-8">
            <Link to="/" className="text-neutral-400 hover:text-white transition-colors">
              الرئيسية
            </Link>
            <svg className="w-4 h-4 text-neutral-600 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-orange-500 font-medium">شروط الخدمة</span>
          </nav>

          <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-500/10 backdrop-blur-sm rounded-2xl border border-orange-500/30 mb-6">
            <svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            شروط الخدمة
          </h1>
          <p className="text-neutral-400 text-lg">آخر تحديث: 15 يناير 2026</p>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-2xl p-6 mb-12">
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <svg className="w-6 h-6 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-yellow-500 mb-1">إشعار مهم</h3>
              <p className="text-yellow-300/80 text-sm">
                يرجى قراءة شروط الخدمة هذه بعناية قبل استخدام موقعنا. بالوصول أو استخدام {siteInfo.name}، فإنك توافق على الالتزام بهذه الشروط.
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
                <div>
                  {section.itemsLabel && (
                    <p className="text-neutral-300 text-sm font-medium mb-3">
                      {section.itemsLabel}
                    </p>
                  )}
                  <ul className="space-y-3">
                    {section.items.map((item, itemIdx) => (
                      <li key={itemIdx} className="flex items-start gap-3 text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2 flex-shrink-0" />
                        <span className="text-neutral-400">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 text-center border-t border-[#262626] pt-12">
          <p className="text-neutral-400 text-sm mb-4">هل لديك أسئلة حول شروط الخدمة الخاصة بنا؟</p>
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
