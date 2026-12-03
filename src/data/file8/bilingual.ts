import type { BilingualSection } from '../types';

// STAGE 2 – الشرح المدمج · File 8 (Slayt 17)
export const file8Bilingual: BilingualSection[] = [
  {
    topicId: 'f8-t1',
    items: [
      {
        termTr: 'Pay Senetleri: Nama ve Hamiline (TTK md. 484–485)',
        termAr: 'صكوك الأسهم الاسمية ولحاملها وتحويلها',
        tr: 'Pay senetleri nama veya hamiline olur (TTK md. 484/1). Bedelleri tamamen ödenmemiş paylar için hamiline yazılı pay senetleri çıkarılamaz; çıkarılanlar geçersizdir. Birbirine dönüştürme esas sözleşme değişikliği gerektirir (md. 485).',
        ar: 'صكوك الأسهم اسمية أو لحاملها، ويبطل إصدار السهم لحامله قبل تمام سداد قيمته، ويكون التحويل بينهما بتعديل النظام الأساسي.',
        legal: 'لا يجوز إصدار **Hamiline** قبل السداد الكامل، كما يشترط تمام السداد لتحويل **Nama → Hamiline**.',
      },
    ],
  },
  {
    topicId: 'f8-t2',
    items: [
      {
        termTr: 'Pay Senetlerinin Basılması Zorunluluğu (TTK md. 486)',
        termAr: 'ميعاد وشروط إلزامية طباعة الأسهم',
        tr: 'Hamiline yazılı paylarda YK bedelin tamamen ödenmesinden itibaren üç ay içinde bastırıp dağıtmak zorundadır (md. 486/2). Nama yazılı paylarda ise %10 azınlık talep ederse basım zorunludur (md. 486/3).',
        ar: 'في الأسهم لحاملها تجب الطباعة خلال 3 أشهر من تمام السداد؛ وفي الاسمية تجب عند طلب أقلية 10%.',
        legal: 'مقارنة رقمية حاسمة: **Hamiline → 3 ay** | **Nama → %10 azınlık talebi**.',
      },
    ],
  },
  {
    topicId: 'f8-t3',
    items: [
      {
        termTr: 'Çıplak Pay, Hamiline ve Nama Devri (TTK md. 489–491)',
        termAr: 'تداول الحصص المجردة والأسهم لحاملها والاسمية',
        tr: 'Çıplak pay ödenmişse yazılı alacağın temliki, ödenmemişse temlik + şirket onayı (md. 491/1); hamiline yalnız zilyetliğin nakli (md. 489); nama ise ciro ve zilyetliğin nakli (md. 490/2) ile devredilir.',
        ar: 'المجردة المدفوعة بحوالة مكتوبة، وغير المدفوعة + موافقة الشركة؛ ولحاملها بالتسليم فقط؛ والاسمية بالتظهير والتسليم.',
        legal: 'احفظ وسيلة الانتقال لكل فئة من الفئات الأربع بدقة.',
      },
    ],
  },
  {
    topicId: 'f8-t4',
    items: [
      {
        termTr: 'Pay Defteri ve Bağlam Kuralları (TTK md. 491/2, 492/1)',
        termAr: 'دفتر الأسهم وقيود التداول القانونية والاتفاقية',
        tr: 'Nama yazılı pay devrinin şirkete karşı hüküm doğurması için pay defterine kayıt gerekir. Bedeli ödenmemiş nama payda kanuni bağlam (md. 491/2), esas sözleşmeyle de bağlam kuralları (md. 492/1) öngörülebilir. Hamiline senetlerde bağlam olmaz ve pay defterine kaydedilmez.',
        ar: 'يلزم قيد السهم الاسمي في دفتر الأسهم للاحتجاج به على الشركة ويقبل قيود التداول؛ أما السهم لحامله فلا يُقيد ولا يُقيَّد تداوله.',
        legal: 'في القيد القانوني [[md. 491/2]] لا ترفض الشركة إلا إذا شُك في ملاءة المشتري ولم يقدم تأميناً.',
      },
    ],
  },
  {
    topicId: 'f8-t5',
    items: [
      {
        termTr: 'İbra Kararının Niteliği ve 6 Aylık Süre (TTK md. 558/2)',
        termAr: 'طبيعة قرار الإبراء ومهلة الستة أشهر',
        tr: 'İbra menfi borç ikrarı niteliğindedir ve genel kurul kararıyla kaldırılamaz; mahkemece iptal edilirse etki doğurmaz. Diğer pay sahiplerinin dava hakları ibra tarihinden itibaren altı ay geçmesiyle düşer.',
        ar: 'الإبراء إقرار سلبي بعدم المديونية لا يُلغى بقرار جمعية لاحق، ويسقط حق المساهمين المعارضين/الغائبين بعد 6 أشهر.',
        legal: 'حق الشركة ومن وافق ومن اشترى عالماً يسقط فوراً، وحق الباقين يسقط بعد **6 ay**.',
      },
    ],
  },
  {
    topicId: 'f8-t6',
    items: [
      {
        termTr: 'Zamanaşımı (md. 560) ve 4 Yıllık İbra Yasağı (md. 559)',
        termAr: 'التقادم وحظر الإبراء لمدة 4 سنوات',
        tr: 'Tazminat istemi öğrenmeden 2 yıl, her halde fiilden 5 yıl (veya daha uzun ceza zamanaşımı) ile zamanaşımına uğrar (md. 560). Kuruluş ve sermaye artırımından doğan sorumluluklar tescilden itibaren 4 yıl geçmedikçe sulh ve ibra ile kaldırılamaz; sonra da 1/10 (halka açıkta 1/20) azınlık karşıysa onaylanmaz (md. 559).',
        ar: 'تقادم المسؤولية 2/5 سنوات (أو الجنائي الأطول)، ولا يجوز الصلح والإبراء في التأسيس وزيادة رأس المال قبل 4 سنوات من القيد.',
        legal: 'أرقام ذهبية للامتحان: **2 yıl / 5 yıl / 4 yıl / 6 ay**.',
      },
    ],
  },
];
