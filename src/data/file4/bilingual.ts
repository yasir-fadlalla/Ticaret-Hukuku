import type { BilingualSection } from '../types';

// STAGE 2 – الشرح المدمج · File 4 (Slayt 13: Komandit Şirket)
export const file4Bilingual: BilingualSection[] = [
  {
    topicId: 'f4-t1',
    items: [
      {
        termTr: 'Adi Komandit Şirket Tanımı',
        termAr: 'تعريف شركة التوصية العادية',
        tr: 'Ticari bir işletmeyi bir ticaret unvanı altında işletmek amacıyla kurulan, alacaklılara karşı bir veya birkaç ortağın sorumluluğu sınırlandırılmamış (komandite) ve diğerlerinin sorumluluğu belirli bir sermaye ile sınırlandırılmış (komanditer) şirkettir (TTK md. 304, f. 1).',
        ar: 'شركة تُؤسس لتشغيل مشروع تجاري تحت عنوان تجاري، تتسم بمسؤولية غير محدودة لشريك أو أكثر (متضامن) ومسؤولية محدودة بحصة معينة للباقين (موصٍ).',
        legal: 'الفرق الجوهري بينها وبين شركة التضامن يكمن في وجود **Komanditer Ortak**.',
      },
    ],
  },
  {
    topicId: 'f4-t2',
    items: [
      {
        termTr: 'Gerçek / Tüzel Kişi Farkı (TTK md. 304/3)',
        termAr: 'الفرق بين المتضامن والموصي في الشخصية',
        tr: 'Komandite ortak gerçek kişidir; komanditer ortak gerçek veya tüzel kişi olabilir (TTK md. 304, f. 3).',
        ar: 'الشريك المتضامن شخص طبيعي حصراً، أما الشريك الموصي فيجوز أن يكون شخصاً طبيعياً أو اعتبارياً.',
        legal: 'سؤال امتحاني متكرر: هل يجوز لشركة مساهمة الدخول في شركة توصية؟ نعم، بصفتها **Komanditer** فقط.',
      },
      {
        termTr: 'Sermaye ve Rekabet Yasağı Farkı',
        termAr: 'الفرق في الحصة وحظر المنافسة',
        tr: 'Komandite emek ve ticari itibar getirebilir ve rekabet yasağı altındadır; komanditer emek ve ticari itibar getiremez (TTK md. 307/2) ve rekabet yasağına tabi değildir (TTK md. 311).',
        ar: 'المتضامن يقدم العمل والسمعة التجارية ويخضع لحظر المنافسة، والموصي يقتصر على النقدي والعيني ولا يخضع لحظر المنافسة.',
        legal: 'ربط منطقي: لأن الموصي لا يدير الشركة ولا يطلع على أسرار إدارتها اليومية، أُعفي من **Rekabet Yasağı**.',
      },
    ],
  },
  {
    topicId: 'f4-t3',
    items: [
      {
        termTr: 'Ticaret Unvanında Komanditer Adı (TTK md. 320/1)',
        termAr: 'أثر إدراج اسم الموصي في العنوان التجاري',
        tr: 'Unvanda sadece komandite ortakların adı ve soyadı yer alabilir; komanditerin ismine yer verilmişse unvan geçersiz olmaz, komanditer üçüncü kişilere karşı komandite ortak gibi sorumlu olur (TTK md. 320, f. 1).',
        ar: 'لا يظهر في العنوان إلا أسماء المتضامنين؛ فإن ذُكر اسم الموصي لم يبطل العنوان بل سُئل الموصي أمام الغير كمتضامن بلا حدود.',
        legal: 'فخ امتحاني: العنوان التجاري **لا يبطل** (**unvan geçersiz olmaz**)، بل يتشدد مركز الموصي!',
      },
    ],
  },
  {
    topicId: 'f4-t4',
    items: [
      {
        termTr: 'Yönetim, İtiraz Yasağı ve Olağanüstü İşlerde Oy Hakkı',
        termAr: 'الإدارة وحظر الاعتراض والتصويت في القرارات الهيكلية',
        tr: 'Şirketi yönetme yetkisi sadece komandite ortaklara aittir (TTK md. 309/2); komanditerlerin itiraz hakkı yoktur (md. 309/3), ancak sözleşme değişikliği, birleşme, bölünme, tür değiştirme, ortak alma-çıkarma ve pay devrinde oy hakkını haizdirler.',
        ar: 'تنحصر الإدارة في المتضامنين ولا يملك الموصي حق الاعتراض، لكنه يصوّت في التغييرات الهيكلية والأساسية للشركة.',
        legal: 'ميّز في الامتحان بين الأعمال العادية (لا تدخل ولا اعتراض للموصي) وبين القرارات الهيكلية (للموصي حق تصويت).',
      },
    ],
  },
  {
    topicId: 'f4-t5',
    items: [
      {
        termTr: 'Temsil ve Tacir Yardımcısı Sıfatı (TTK md. 318)',
        termAr: 'التمثيل وتعيين الموصي مساعداً للتاجر',
        tr: 'Temsil yetkisi komanditelere aittir (TTK md. 318/1); komanditer ortaklar şirkete ticari temsilci, ticari vekil veya ticari memur olarak atanabilirler ve bu yetki tacir yardımcısı sıfatıyla ortaya çıkar (TTK md. 318/2).',
        ar: 'التمثيل للمتضامنين، ويجوز تعيين الموصي ممثلاً أو وكيلاً أو موظفاً تجارياً فيمثل الشركة بصفته مساعداً للتاجر لا شريكاً.',
        legal: 'نقطة دقيقة: تعيين الموصي كـ**Ticari Temsilci** لا يعني أنه يمثلها بصفته شريكاً.',
      },
    ],
  },
  {
    topicId: 'f4-t6',
    items: [
      {
        termTr: 'Komandite ve Komanditerin Sorumluluğu',
        termAr: 'مسؤولية المتضامن والموصي',
        tr: 'Komandite ortaklar şahsen, müteselsilen, sınırsız ve ikinci derecede sorumludur. Komanditer ortaklar taahhüt ettikleri sermaye miktarıyla sınırlı sorumludur (TTK md. 319, f. 1); borcunu ifa etmişse sorumluluğu kalmaz.',
        ar: 'المتضامن مسؤول كشريك التضامن بلا حدود ومن الدرجة الثانية، والموصي مسؤول بمقدار حصته فقط فإذا أوفاها برئت ذمته.',
        legal: 'مسؤولية الموصي تنتهي تماماً بأداء كامل الحصة المتعهد بها.',
      },
    ],
  },
  {
    topicId: 'f4-t7',
    items: [
      {
        termTr: 'Komanditerin Sorumluluğunun Genişlediği 5 Hal',
        termAr: 'الحالات الخمس لتوسع مسؤولية الشريك الموصي',
        tr: '1) Adının unvanda yer alması, 2) Sıfatını açıklamaksızın şirket adına işlem yapması, 3) Tescil edilmeden önce işlem yapılması, 4) Sermayesine biçilen değerin fazla olması, 5) Daha fazla tutarda yazılı taahhüt altına girmesi.',
        ar: 'الحالات الخمس التي تخرج فيها مسؤولية الشريك الموصي عن حدود حصته المتعهد بها.',
        legal: 'احفظ الحالات الخمس لأنها تأتي بصيغة «Aşağıdakilerden hangisi komanditerin sorumluluğunu genişleten hallerden biri değildir?»',
      },
    ],
  },
];
