import type { ExamNotes } from '../types';

// STAGE 3 – Sınav Notları · File 9 (Slayt 18: Limited Şirket)
export const file9Notes: ExamNotes = {
  tanimlar: [
    { tr: 'Limited şirket: Bir veya daha çok gerçek veya tüzel kişi tarafından bir ticaret unvanı altında kurulan, esas sermayesi belirli ve esas sermaye paylarının toplamından oluşan tüzel kişiliğe sahip sermaye şirketidir (TTK md. 573).', ar: '**Limited Şirket**: شركة أموال ذات شخصية اعتبارية تؤسس بشريك أو أكثر برأس مال مقسم إلى حصص أساسية [[TTK md. 573]].' },
    { tr: 'Ayrılma akçesi (md. 641): Şirketten çıkan veya çıkarılan ortağın esas sermaye payının gerçek değerine uyan ayrılma karşılığıdır.', ar: '**Ayrılma Akçesi**: مقابل الانفصال المستحق للشريك المنسحب أو المُخرَج وفق القيمة الحقيقية لحصته [[md. 641]].' },
  ],
  kavramlar: [
    { tr: 'Zorunlu iki organ: Genel Kurul (TTK md. 616–622) ve Müdürler (TTK md. 623–632).', ar: 'الجهازان الإلزاميان: **Genel Kurul** و**Müdürler**.' },
    { tr: 'Elden yazılı onayla GK kararı (md. 617/4): Hiçbir ortak sözlü görüşme istemedikçe tüm ortaklara sunulan öneriye yazılı onayla genel kurul kararı verilebilir.', ar: 'جواز قرار الجمعية العامة بالتمرير الكتابي في المحدودة [[md. 617, f. 4]] (على عكس المساهمة!).' },
    { tr: 'En az bir ortak müdür şartı (TTK md. 623/1): Müdürler kurulunda en az bir ortağın bulunması zorunludur.', ar: 'إلزامية وجود شريك واحد على الأقل ضمن المديرين [[TTK md. 623, f. 1]].' },
  ],
  sartlar: [
    { tr: 'Ortak sayısı: En az 1, en fazla 50 gerçek veya tüzel kişi (md. 573/1).', ar: 'عدد الشركاء: من 1 إلى 50 كحد أقصى.' },
    { tr: 'Sermaye (Slayt 18 s. 5): En az 50.000 TL; esas sermaye payının itibari değeri en az 25 TL.', ar: 'رأس المال في الشريحة 5: 50.000 ليرة على الأقل، والقيمة الاسمية للحصة 25 ليرة على الأقل.' },
    { tr: 'Pay devri (md. 595): Yazılı devir sözleşmesi + imzaların noter onayı + genel kurul onayı.', ar: 'شروط التنازل عن الحصة الثلاثة: عقد مكتوب + تصديق التوقيعات لدى الكاتب بالعدل + موافقة الجمعية العامة [[md. 595]].' },
    { tr: 'Esas sözleşme değişikliği: Esas sermayenin 2/3’ünü temsil eden ortakların kararı (TK md. 589/1).', ar: 'تعديل عقد الشركة المحدودة: ثلثا رأس المال الأساسي (2/3) [[md. 589/1]].' },
  ],
  sonuclar: [
    { tr: 'Pay devrinde başvurudan itibaren 3 ay içinde genel kurul karar almazsa onay verilmiş sayılır (md. 595).', ar: 'سكوت الجمعية العامة 3 أشهر على طلب التنازل يُعد موافقة [[md. 595]].' },
    { tr: 'Miras, mal rejimi veya icra yoluyla geçişte GK onayı gerekmez; şirket öğrenmeden 3 ay içinde gerçek değerle devralmayı önererek yazılı reddetmezse onaylamış sayılır (md. 596).', ar: 'الانتقال بالميراث أو نظام أموال الزوجين أو التنفيذ ينفذ بلا موافقة، وللشركة 3 أشهر للرفض بعرض القيمة الحقيقية [[md. 596]].' },
    { tr: 'Limited şirket ortakları istisnai olarak tahsil edilemeyen kamu borçlarından sermaye payları oranında sorumludur.', ar: 'مسؤولية شركاء المحدودة استثناءً عن الديون العامة/الضريبية بنسبة حصصهم (الشريحة 32).' },
  ],
  istisnalar: [
    { tr: 'Limited şirket sigortacılık, bankacılık, finansman şirketi, yatırım ortaklığı ve aracı kurum faaliyetleri yapamaz.', ar: 'الأنشطة الخمسة المقصورة على المساهمة والمحظورة على المحدودة (الشريحة 4).' },
    { tr: 'Oyda imtiyaz denetçi seçimi, özel denetçi seçimi ve sorumluluk davası açılması kararlarında uygulanmaz (md. 618).', ar: 'الحالات الثلاث التي يتعطل فيها امتياز التصويت في المحدودة.' },
    { tr: 'Oy hakkı kullanılamayan haller (md. 619): Yönetime katılanlar ibrada; payını devreden kendi payını iktisapta; ilgili ortak bağlılık/rekabet izninde oy kullanamaz.', ar: 'حالات الحرمان من التصويت الثلاث في [[md. 619]].' },
  ],
  maddeler: [
    { madde: 'TTK md. 573, f. 1 & 581', tr: 'Tek kişiyle kuruluş, gerçek/tüzel ortaklık, ayni/nakdi sermaye ve emek/itibar/vadeli alacak yasağı.', ar: 'التأسيس وأنواع الحصص والممنوعات في المحدودة.' },
    { madde: 'TTK md. 589, f. 1', tr: 'Esas sözleşme değişikliği için esas sermayenin 2/3’ü nisabı.', ar: 'نصاب تعديل عقد الشركة المحدودة (2/3).' },
    { madde: 'TTK md. 595 & 596', tr: 'Payın devri (yazılı + noter + GK onayı + 3 ay) ve miras/mal rejimi/icra yoluyla geçiş (3 ay gerçek değer önerisi).', ar: 'أحكام التنازل الاختياري والانتقال القانوني للحصة.' },
    { madde: 'TTK md. 614, f. 1-3', tr: 'Ortağın bilgi alma ve inceleme hakkı; mahkeme kararının kesinliği.', ar: 'حق الشريك في المعلومات والاطلاع ونهائية قرار المحكمة.' },
    { madde: 'TTK md. 616–622', tr: 'Genel kurulun yetkileri, olağan toplantı (3 ay), elden yazılı karar (617/4), oy hesabı (618), oy yasakları (619), genel nisap salt çoğunluk (620/1), iptal/butlan kıyasen A.Ş. (622/1).', ar: 'أحكام الجمعية العامة والتصويت وإبطال القرارات.' },
    { madde: 'TTK md. 623–632', tr: 'Müdürler, en az bir ortağın müdür olması zorunluluğu (623/1), müdürler kurulu (624).', ar: 'أحكام المديرين ومجلس المديرين.' },
    { madde: 'TTK md. 636, 638, 640, 641', tr: 'Sona erme (636), çıkma (638), çıkarma ve 3 ay iptal davası (640), ayrılma akçesi (641).', ar: 'الانقضاء والانسحاب والإخراج ومقابل الانفصال.' },
    { madde: 'TTK md. 644', tr: 'Limited şirkete uygulanacak anonim şirket hükümleri (549–561, 353, 358, 395/2, 509/3, 391, 392, 562).', ar: 'قائمة مواد شركة المساهمة المطبقة على المحدودة.' },
  ],
  karsilastirmalar: [
    { tr: 'Limited vs. Anonim: Max 50 ortak ↔ Sınırsız | Yalnız esas sermaye ↔ Esas + kayıtlı | Halka açılamaz ↔ Açılabilir | Pay belgesi kıymetli evrak değil ↔ Kıymetli evrak | Kamu borçlarından pay oranında sorumluluk ↔ Yok | GK elden karar geçerli ↔ Yokluk.', ar: 'أبرز الفروق الستة بين الشركة المحدودة وشركة المساهمة.' },
  ],
  ezber: [
    { tr: 'Ortak sınırı: 1–50 ortak | Asgari sermaye (s. 5): 50.000 TL | Asgari pay değeri: 25 TL (her 25 TL = 1 oy).', ar: '1–50 شريكاً | 50.000 ليرة | 25 ليرة أقل قيمة للحصة = صوت واحد.' },
    { tr: 'En az bir ortağın müdür olması zorunludur (TTK md. 623/1).', ar: 'شرط إلزامي: وجود شريك واحد على الأقل بين المديرين.' },
    { tr: 'Pay devri: Yazılı sözleşme + noter imza onayı + GK onayı (3 ay susma = onay).', ar: 'تنازل الحصة: كتابي + تصديق كاتب العدل + موافقة الجمعية العامة (سكوت 3 أشهر = موافقة).' },
    { tr: 'Çıkarma kararına karşı iptal davası: Noter bildiriminden itibaren 3 ay (md. 640/2).', ar: 'إبطال قرار الإخراج خلال 3 أشهر من تبليغ الكاتب بالعدل.' },
    { tr: 'Kamu borçları: Limited ortakları sermaye payı oranında sorumludur; A.Ş. ortakları sorumlu değildir.', ar: 'مسؤولية شركاء المحدودة عن الديون العامة بنسبة حصصهم.' },
  ],
  summaries: [
    { topicId: 'f9-t1', points: ['1–50 شريكاً، حد أدنى 50.000 ليرة (الشريحة 5) وقيمة الحصة 25 ليرة؛ محظورة عليها البنوك والتأمين والوساطة والتمويل.'] },
    { topicId: 'f9-t2', points: ['جهازان إلزاميان: **Genel Kurul** و**Müdürler**؛ يجوز التمرير الكتابي في الجمعية العامة [[md. 617/4]]؛ النصاب العام الأغلبية المطلقة [[md. 620/1]] وتعديل العقد 2/3 [[md. 589/1]].'] },
    { topicId: 'f9-t3', points: ['كل 25 ليرة = صوت [[md. 618]]؛ حالات الحرمان من التصويت في [[md. 619]]؛ وتُطبق أحكام المساهمة قياساً على الإبطال والبطلان [[md. 622/1]].'] },
    { topicId: 'f9-t4', points: ['يجب أن يكون شريك واحد على الأقل مديراً [[md. 623/1]]؛ يعينون بالعقد عند التأسيس وتعزلهم الجمعية العامة بالأغلبية العادية في أي وقت.'] },
    { topicId: 'f9-t5', points: ['قاعدة التوقيع المزدوج عند التعدد؛ وتقييد التمثيل يقتصر على المركز/الفرع أو التمثيل المشترك بالتسجيل والإعلان؛ حظر المنافسة للمديرين.'] },
    { topicId: 'f9-t6', points: ['حق المعلومات والاطلاع [[md. 614]] (قرار المحكمة باتّ)؛ حظر المنافسة أصلاً للمديرين ويجوز توسيعه للشركاء بالعقد.'] },
    { topicId: 'f9-t7', points: ['التنازل الاختياري [[md. 595]]: عقد مكتوب + تصديق كاتب العدل + موافقة الجمعية العامة (سكوت 3 أشهر = موافقة، ولها الرفض دون سبب).'] },
    { topicId: 'f9-t8', points: ['الميراث/نظام أموال الزوجين/التنفيذ [[md. 596]]: ينتقل بلا موافقة، وللشركة 3 أشهر للرفض كتابةً مع عرض الشراء بالقيمة الحقيقية.'] },
    { topicId: 'f9-t9', points: ['الانسحاب [[md. 638]] والإخراج [[md. 640]] (تبليغ بكاتب العدل و3 أشهر للإبطال) ومقابل الانفصال بالقيمة الحقيقية [[md. 641]].'] },
    { topicId: 'f9-t10', points: ['أسباب الانقضاء [[md. 636]] وإحالة [[md. 644]] إلى مواد المساهمة (المسؤولية، حظر الاقتراض، بطلان قرارات الإدارة).'] },
    { topicId: 'f9-t11', points: ['الفروق الستة مع المساهمة: حد 50 شريكاً، لا رأس مال مسجل، لا طرح عام، السند ليس ورقة مالية، ومسؤولية عن الديون العامة بنسبة الحصة.'] },
  ],
};
