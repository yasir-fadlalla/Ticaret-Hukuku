import type { BilingualSection } from '../types';

// STAGE 2 – الشرح المدمج (Türkçe + العربية) · File 9 (Slayt 18: Limited Şirket)
export const file9Bilingual: BilingualSection[] = [
  // ───────────────────────── f9-t1 ─────────────────────────
  {
    topicId: 'f9-t1',
    items: [
      {
        termTr: 'Limited Şirketin Tanımı ve Sorumluluk İlkesi',
        termAr: 'تعريف الشركة المحدودة ومبدأ المسؤولية',
        tr: 'Limited şirket, bir veya daha çok gerçek veya tüzel kişi tarafından bir ticaret unvanı altında kurulur; esas sermayesi belirli olup esas sermaye paylarının toplamından oluşur ve tüzel kişiliğe sahiptir. Ortaklar şirket borçlarından sorumlu değillerdir; sorumlulukları koymayı taahhüt ettikleri sermaye payı ile sınırlı ve sadece ortaklığa karşıdır.',
        ar: 'تُؤسَّس الشركة المحدودة من قِبل شخص واحد أو أكثر من الأشخاص الطبيعيين أو الاعتباريين تحت عنوان تجاري؛ ورأس مالها الأساسي محدَّد ويتكوّن من مجموع حصص رأس المال الأساسي وتتمتع بالشخصية الاعتبارية. والشركاء غير مسؤولين عن ديون الشركة؛ بل تقتصر مسؤوليتهم على حصة رأس المال التي تعهدوا بتقديمها وتكون تجاه الشركة وحدها.',
        legal: 'احفظ القيد المزدوج للمسؤولية: **محدودة بالحصة المتعهَّد بها** و**تجاه الشركة فقط (sadece ortaklığa karşı)** لا تجاه دائني الشركة (إلا استثناء الديون العامة لاحقاً).',
      },
      {
        termTr: 'Ortakların Niteliği ve Sayı Sınırı (1 – 50)',
        termAr: 'صفة الشركاء وحدود عددهم (من 1 إلى 50)',
        tr: 'Limited şirkete gerçek veya tüzel kişiler ortak olabilir (md. 573 f. 1). Tek kişiyle limited şirket kurulabilir; ortak sayısı 50 ile sınırlandırılmıştır.',
        ar: 'يجوز للأشخاص الطبيعيين أو الاعتباريين أن يكونوا شركاء في الشركة المحدودة [[md. 573 f. 1]]. ويجوز تأسيسها بشخص واحد، غير أن عدد الشركاء مقيَّد بحد أقصى قدره 50 شريكاً.',
        legal: 'الشركة المحدودة هي الشركة التجارية الوحيدة التي وضع لها القانون سقفاً أعلى لعدد الشركاء (**en fazla 50 ortak**).',
      },
      {
        termTr: 'Amaç ve Konu ile Yasak Faaliyetler',
        termAr: 'الغرض والموضوع والأنشطة المحظورة',
        tr: 'Limited şirket, kanunen yasaklanmamış veya başka bir şirket türüne özgülenmemiş her türlü ekonomik amaç ve konu için kurulabilir; anonim şirkete ayrılan sigortacılık, bankacılık, finansman şirketi, yatırım ortaklığı ve aracı kurum gibi faaliyetler yapamaz.',
        ar: 'يجوز تأسيس الشركة المحدودة لأي غرض وموضوع اقتصادي غير محظور قانوناً أو غير مخصَّص لنوع آخر من الشركات؛ ولذا لا يجوز لها ممارسة أنشطة التأمين، البنوك، شركات التمويل، شركات الاستثمار، ومؤسسات الوساطة المالية المخصَّصة لشركة المساهمة.',
        legal: 'تتكرر هذه الأنشطة الخمسة كثيراً في أسئلة الاختيار من متعدد: أي نشاط منها يقتضي تأسيس **Anonim Şirket** ولا يصح بـ **Limited Şirket**.',
      },
      {
        termTr: 'Asgari Esas Sermaye ve Payın İtibari Değeri',
        termAr: 'الحد الأدنى لرأس المال والقيمة الاسمية للحصة',
        tr: 'Limited şirket en az 50.000 TL asgari sermaye ile kurulur; sermayenin üst sınırı yoktur ve esas sözleşmede mutlaka gösterilir. Esas sermaye paylarının itibari değeri en az 25 TL’dir.',
        ar: 'تُؤسَّس الشركة المحدودة برأس مال أدنى قدره 50.000 ليرة تركية؛ ولا حد أقصى لرأس المال ويجب بيانه حتماً في عقد التأسيس. وتبلغ القيمة الاسمية لكل حصة أساسية 25 ليرة تركية على الأقل.',
        legal: 'قارن الرقمين بدقة: الحد الأدنى لرأس المال في الشريحة 5 = **50.000 TL**، والحد الأدنى للقيمة الاسمية للحصة الواحدة = **25 TL** (أو مضاعفاتها).',
      },
      {
        termTr: 'Ayni Sermaye Şartları ve Sermaye Yasakları',
        termAr: 'شروط الحصة العينية ومحظورات رأس المال',
        tr: 'TTK md. 581’e göre üzerlerinde sınırlı ayni bir hak, haciz veya tedbir bulunmayan; nakden değerlendirilebilen ve devrolunabilen, fikrî mülkiyet hakları ile sanal ortamlar ve adlar da dâhil malvarlığı unsurları ayni sermaye olarak konulabilir. Hizmet edimleri, kişisel emek, ticari itibar ve vadesi gelmemiş alacaklar sermaye olamaz.',
        ar: 'وفق [[TTK md. 581]] يجوز تقديم عناصر الذمة المالية غير المثقلة بحق عيني محدود أو حجز أو تدبير تحفظي، القابلة للتقويم نقداً والتحويل — بما فيها حقوق الملكية الفكرية والبيئات والأسماء الافتراضية — كحصة عينية. أما أداء الخدمات والعمل الشخصي والسمعة التجارية والديون غير المستحقة الأجل فلا تصح رأس مال.',
        legal: 'احفظ المحظورات الأربعة حرفياً (**hizmet edimleri, kişisel emek, ticari itibar, vadesi gelmemiş alacaklar**) لأنها متطابقة مع شركة المساهمة.',
      },
    ],
  },

  // ───────────────────────── f9-t2 ─────────────────────────
  {
    topicId: 'f9-t2',
    items: [
      {
        termTr: 'Zorunlu Organlar (Genel Kurul ve Müdürler)',
        termAr: 'الجهازان الإلزاميان (الجمعية العامة والمديرون)',
        tr: 'TTK iki zorunlu organ öngörmektedir: Genel Kurul (TTK md. 616-622) ve Müdürler (TTK md. 623-632). Genel kurul tüm ortakların katılması ile oluşan karar organıdır.',
        ar: 'ينص قانون التجارة التركي على جهازين إلزاميين هما: الجمعية العامة [[TTK md. 616-622]] والمديرون [[TTK md. 623-632]]. والجمعية العامة هي جهاز القرار المتكوّن بمشاركة جميع الشركاء.',
        legal: 'من أبرز صلاحيات **Genel Kurul**: تعديل العقد، زيادة أو تخفيض رأس المال، توزيع الأرباح، وإبراء ذمة المديرين (**müdürlerin ibrası**).',
      },
      {
        termTr: 'Olağan ve Olağanüstü Genel Kurul Toplantıları',
        termAr: 'اجتماعات الجمعية العامة العادية وغير العادية',
        tr: 'Olağan genel kurul toplantısının her yıl hesap döneminin sona ermesinden itibaren üç ay içinde ve en az senede bir kez yapılması gerekir; olağanüstü genel kurul ise şirket sözleşmesi uyarınca ve gerektikçe her zaman yapılabilir (md. 617 f. 1).',
        ar: 'يجب عقد اجتماع الجمعية العامة العادي كل سنة خلال ثلاثة أشهر من انتهاء السنة المالية ومرة واحدة سنوياً على الأقل؛ أما الاجتماع غير العادي فيُعقد وفق عقد الشركة وكلما اقتضت الحاجة في أي وقت [[md. 617 f. 1]].',
        legal: 'مهلة الـ **3 أشهر** من نهاية السنة المالية متطابقة بين الشركة المحدودة وشركة المساهمة.',
      },
      {
        termTr: 'Yazılı Onayla (Elden) Genel Kurul Kararı',
        termAr: 'قرار الجمعية العامة بالموافقة الكتابية (التمرير)',
        tr: 'Herhangi bir ortak sözlü görüşme isteminde bulunmadıkça, genel kurul kararları ortaklardan birinin gündem maddesi ile ilgili önerisine diğer ortakların yazılı onayları alınmak suretiyle de verilebilir. Aynı önerinin tüm ortakların onayına sunulması kararın geçerliliği için şarttır (md. 617 f. 4).',
        ar: 'ما لم يطلب أي شريك مناقشة شفهية، يجوز إصدار قرارات الجمعية العامة بأخذ الموافقات الكتابية لباقي الشركاء على اقتراح أحد الشركاء بشأن بند في جدول الأعمال. ويُشترط لصحة القرار عرض الاقتراح ذاته على جميع الشركاء [[md. 617 f. 4]].',
        legal: 'ميزة خاصة بالشركة المحدودة غير موجودة في الجمعية العامة للمساهمة! انتبه لشرطَي الصحة: عدم طلب **sözlü görüşme** + عرض الاقتراح على **جميع الشركاء**.',
      },
      {
        termTr: 'Genel Karar Yetersayısı ve Sözleşme Değişikliği Nisabı',
        termAr: 'نصاب القرار العام ونصاب تعديل عقد الشركة',
        tr: 'Kanun veya şirket sözleşmesinde aksi öngörülmediği takdirde, seçim kararları dâhil tüm genel kurul kararları toplantıda temsil edilen oyların salt çoğunluğu ile alınır (md. 620 f. 1). TK’nın 589/1. maddesi uyarınca sözleşme hükümleri esas sermayenin üçte ikisini temsil eden ortakların kararıyla değiştirilir.',
        ar: 'ما لم ينص القانون أو عقد الشركة على خلاف ذلك، تُتخذ جميع قرارات الجمعية العامة بما فيها قرارات الانتخاب بالأغلبية المطلقة للأصوات الممثلة في الاجتماع [[md. 620 f. 1]]. وبموجب [[TK’nın 589/1. maddesi]] تُعدَّل أحكام عقد الشركة بقرار الشركاء الممثلين لثلثي رأس المال الأساسي.',
        legal: 'ميّز بدقة: القرارات العادية والانتخابات = **الأغلبية المطلقة للأصوات الممثلة في الاجتماع**؛ تعديل العقد = **ثلثا (2/3) رأس المال الأساسي**.',
      },
    ],
  },

  // ───────────────────────── f9-t3 ─────────────────────────
  {
    topicId: 'f9-t3',
    items: [
      {
        termTr: 'Oy Hakkının Hesabı (Her 25 TL = 1 Oy)',
        termAr: 'حساب حق التصويت (كل 25 ليرة = صوت واحد)',
        tr: 'Ortakların oy hakkı esas sermaye paylarının itibarî değerine göre hesaplanır; şirket sözleşmesinde daha yüksek bir tutar öngörülmemişse her yirmi beş Türk Lirası bir oy hakkı verir.',
        ar: 'يُحسب حق تصويت الشركاء وفق القيمة الاسمية لحصص رأس المال الأساسي؛ فإذا لم ينص عقد الشركة على مبلغ أعلى، يمنح كل 25 ليرة تركية حق صوت واحد.',
        legal: 'يجوز لعقد الشركة رفع المبلغ المقابل للصوت الواحد (كأن يجعل كل 100 TL صوتاً)، ولكن لا يجوز إنزاله عن 25 TL لأنها الحد الأدنى لقيمة الحصة.',
      },
      {
        termTr: 'Pay Başına Oy (Oyda İmtiyaz), 1/10 Sınırı ve Oy Sınırlandırması',
        termAr: 'صوت لكل حصة، قيد العُشر (1/10)، وتقييد الأصوات',
        tr: 'Şirket sözleşmesi itibarî değerden bağımsız olarak her esas sermaye payına bir oy hakkı düşecek şekilde belirleme yapabilir; bu hâlde en küçük esas sermaye payının itibarî değeri diğerlerinin toplamının onda birinden az olamaz (md. 618 f. 2). Ayrıca birden fazla paya sahip ortakların oy hakları sınırlandırılabilir.',
        ar: 'يجوز لعقد الشركة تحديد حق التصويت بصوت واحد لكل حصة أساسية بصرف النظر عن قيمتها الاسمية؛ وحينئذ لا يجوز أن تقل القيمة الاسمية لأصغر حصة عن عُشر (1/10) مجموع القيم الاسمية لباقي الحصص [[md. 618 f. 2]]. كما يجوز تقييد أصوات الشركاء المالكين لأكثر من حصة.',
        legal: 'قيد **1/10 (onda bir)** يمنع خلق حصص ضئيلة تتحكم في الشركة بأغلبية الأصوات.',
      },
      {
        termTr: 'Oyda İmtiyazın Uygulanmadığı Üç Hal',
        termAr: 'الحالات الثلاث لعدم سريان الامتياز في التصويت',
        tr: 'Oyda imtiyaz; denetçilerin seçimi, özel denetçi seçimi ve sorumluluk davası açılması hakkında karar verilmesi durumlarında uygulanmaz.',
        ar: 'لا يُطبَّق الامتياز في التصويت عند اتخاذ قرار بشأن: انتخاب المدققين، انتخاب المدقق الخاص، ورفع دعوى المسؤولية.',
        legal: 'في هذه المسائل الرقابية الثلاث يُعطَّل الامتياز ويعود التصويت إلى القيمة الاسمية للحصص حمايةً للشفافية والمساءلة.',
      },
      {
        termTr: 'Oy Hakkının Kullanılamadığı Haller (Oydan Yoksunluk)',
        termAr: 'حالات الحرمان من استعمال حق التصويت',
        tr: 'Şirket yönetimine katılmış bulunanlar müdürlerin ibralarında (md. 619 f. 1); şirketin kendi esas sermaye payını iktisabında payı devreden ortak (md. 619 f. 2); bağlılık yükümüne veya rekabet yasağına aykırı faaliyetin onaylanmasında ilgili ortak oy kullanamaz (md. 619 f. 3).',
        ar: 'لا يصوّت من شارك بأي وجه في إدارة الشركة في قرارات إبراء المديرين [[md. 619 f. 1]]؛ ولا يصوّت الشريك المتنازل في قرار اكتساب الشركة لحصتها الأساسية ذاتها [[md. 619 f. 2]]؛ ولا يصوّت الشريك المعني في قرار الموافقة على نشاط يخالف واجب الولاء أو حظر المنافسة [[md. 619 f. 3]].',
        legal: 'لاحظ اتساع الفقرة الأولى: ليس المدير الرسمي فقط، بل **كل من شارك بأي صورة في الإدارة** يُمنع من التصويت في الإبراء!',
      },
      {
        termTr: 'Genel Kurul Kararlarının Butlanı ve İptali',
        termAr: 'بطلان وإبطال قرارات الجمعية العامة',
        tr: 'TTK’nın anonim şirket genel kurul kararlarının butlanına ve iptaline ilişkin hükümleri, kıyas yoluyla limited şirketlere de uygulanır (md. 622 f. 1).',
        ar: 'تُطبَّق أحكام قانون التجارة التركي المتعلقة ببطلان وإبطال قرارات الجمعية العامة في شركة المساهمة بطريق القياس على الشركات المحدودة [[md. 622 f. 1]].',
        legal: 'إحالة قياسية شاملة (تشمل أسباب البطلان المطلق وميعاد وشروط دعوى الإبطال في شركة المساهمة).',
      },
    ],
  },

  // ───────────────────────── f9-t4 ─────────────────────────
  {
    topicId: 'f9-t4',
    items: [
      {
        termTr: 'Müdürlerin Niteliği ve En Az Bir Ortak Müdür Şartı',
        termAr: 'صفة المديرين وشرط وجود شريك مدير واحد على الأقل',
        tr: 'Müdür ya da müdürler limited şirketin yönetim ve temsil organıdır. En az bir ortağın müdürler kurulunda bulunması zorunludur (TTK md. 623 f. 1). Müdürün birden fazla olması halinde müdürler kurulu oluşur ve A.Ş. yönetim kuruluna benzer işler (md. 624).',
        ar: 'المدير أو المديرون هم جهاز الإدارة والتمثيل في الشركة المحدودة. ويجب وجود شريك واحد على الأقل ضمن مجلس المديرين [[TTK md. 623 f. 1]]. وإذا تعدد المديرون شكّلوا مجلس مديرين يعمل على نحو مشابه لمجلس إدارة المساهمة [[md. 624]].',
        legal: 'فارق جوهري عن **Anonim Şirket**: في المساهمة يجوز أن يكون كل أعضاء مجلس الإدارة من غير المساهمين، أما في المحدودة فلا بد من **شريك مدير واحد على الأقل**!',
      },
      {
        termTr: 'Kuruluşta Sözleşmeyle Atanma ve Görev Süresi',
        termAr: 'التعيين الإلزامي بالعقد عند التأسيس ومدة المهمة',
        tr: 'Limited şirketin kuruluşunda müdürlerin şirket sözleşmesiyle atanması zorunludur. Müdürler sözleşmeyle belli bir süre için atanabileceği gibi süresiz de atanabilirler.',
        ar: 'عند تأسيس الشركة المحدودة يجب تعيين المديرين في عقد الشركة إلزاماً. ويجوز تعيينهم لمدة معينة أو لمدة غير محددة (بلا أجل).',
        legal: 'فارق ثانٍ عن المساهمة: يجوز تعيين المدير في المحدودة **süresiz** (بلا مدة قصوى)، بينما الحد الأقصى في المساهمة 3 سنوات.',
      },
      {
        termTr: 'Müdürlüğün Kendiliğinden Sona Ermesi, İstifa ve Azil',
        termAr: 'انتهاء صفة المدير تلقائياً وبالاستقالة والعزل',
        tr: 'Müdürlük; sürenin dolması, ölüm, iflas, fiil ehliyetinin kaybı veya kısıtlanması ya da kanuni koşulların yitirilmesiyle kendiliğinden, ayrıca istifa ile sona erer. Genel kurul olağan çoğunlukla her zaman görevden alabilir; haklı sebep varsa mahkemeden de azil istenebilir (md. 616 f. 1 bend b).',
        ar: 'تنتهي صفة المدير تلقائياً بانتهاء المدة أو الوفاة أو الإفلاس أو فقد/تقييد أهلية الأداء أو زوال الشروط القانونية، كما تنتهي بالاستقالة. وللجمعية العامة عزله في أي وقت بالأغلبية العادية، ويجوز طلب عزله من المحكمة لسبب مشروع [[md. 616 f. 1 bend b]].',
        legal: 'انتبه: عزل المدير بقرار الجمعية العامة يتم بـ **olağan çoğunluk** (الأغلبية العادية) وفي أي وقت دون اشتراط سبب مشروع، أما العزل القضائي فيستلزم **haklı sebep**.',
      },
    ],
  },

  // ───────────────────────── f9-t5 ─────────────────────────
  {
    topicId: 'f9-t5',
    items: [
      {
        termTr: 'Çift İmza Kuralı ve Belgelerde Gösterilecek Hususlar',
        termAr: 'قاعدة التوقيع المزدوج والبيانات الإلزامية في الوثائق',
        tr: 'Temsil yetkisinin kullanılmasında aksi şirket sözleşmesinde belirtilmemişse çift imza kuralı geçerlidir; tek müdür varsa tek imzası yeterlidir. İmza yetkilileri şirket unvanı altında imza atarlar; belgelerde merkez, sicil yeri ve sicil numarası gösterilir.',
        ar: 'تسري في استعمال سلطة التمثيل قاعدة التوقيع المزدوج ما لم ينص عقد الشركة على خلاف ذلك؛ وإذا لم يوجد سوى مدير واحد كفى توقيعه وحده. ويوقَّع تحت عنوان الشركة، مع بيان المركز ومكان السجل ورقم السجل في وثائقها.',
        legal: 'الأصل عند تعدد المديرين وسكوت العقد هو **çift imza kuralı** (توقيعان معاً لإلزام الشركة).',
      },
      {
        termTr: 'Temsil Yetkisinin Sınırlandırılması ve Haksız Fiil Sorumluluğu',
        termAr: 'تقييد سلطة التمثيل والمسؤولية عن العمل غير المشروع',
        tr: 'Temsil yetkisinin sınırlandırılması iyiniyetli üçüncü kişilere karşı hüküm ifade etmez; ancak sadece merkezin veya bir şubenin işlerine özgüleme ya da birlikte temsil sınırlamaları tescil ve ilan edilirse geçerlidir. Görev sırasında işlenen haksız fiillerden şirket sorumludur; rücû hakkı saklıdır.',
        ar: 'لا يسري تقييد سلطة التمثيل في حق الغير حسن النية؛ غير أن القيود المسجلة والمعلنة بحصر التمثيل في أعمال المركز أو فرع معين أو بممارسته مجتمعين تكون صحيحة. وتُسأل الشركة عن الأفعال الضارة المرتكبة أثناء أداء المهمة مع حفظ حقها في الرجوع.',
        legal: 'القيدان الوحيدان الجائز الاحتجاج بهما على الغير حسن النية بالتسجيل والإعلان هما: **قيد المركز/الفرع** و**قيد التمثيل المشترك**.',
      },
      {
        termTr: 'Müdürlerin Mali Hakları (Kâr Payı, Huzur Hakkı, Ücret)',
        termAr: 'الحقوق المالية للمديرين (نصيب الربح، بدل الحضور، الأجر)',
        tr: 'Şirket sözleşmesine konulacak hükümlerle müdürlere kardan pay verilebileceği (TTK md. 577 f. 1) gibi huzur hakkı da tanınabilir. Müdürlerin ücreti ise genel kurul tarafından belirlenir (md. 616).',
        ar: 'يجوز بنصوص في عقد الشركة منح المديرين نصيباً من الأرباح [[TTK md. 577 f. 1]] وكذلك بدل حضور الجلسات، أما أجر المديرين فتحدده الجمعية العامة [[md. 616]].',
        legal: 'تحديد أجر المديرين (**müdürlerin ücreti**) من الاختصاصات المقررة للجمعية العامة في [[md. 616]].',
      },
      {
        termTr: 'Özen, Bağlılık, Sır Saklama, Rekabet Yasağı ve Eşit İşlem',
        termAr: 'واجبات العناية والولاء والسرية وحظر المنافسة والمساواة',
        tr: 'Müdürler tüm özeni göstermek, şirket menfaatlerini dürüstlük kuralı çerçevesinde gözetmek, sır saklamak ve eşit şartlarda eşit işlem yapmakla yükümlüdürler. Sözleşmede aksi öngörülmemiş veya diğer tüm ortaklar yazılı izin vermemişse (yahut sözleşme uyarınca GK onaylamamışsa) şirketle rekabet edemezler.',
        ar: 'يلتزم المديرون ببذل كامل العناية، ورعاية مصالح الشركة بحسن نية، وحفظ الأسرار، ومعاملة الشركاء بالتساوي في الظروف المتساوية. ولا يجوز لهم منافسة الشركة ما لم ينص العقد على خلافه أو يأذن سائر الشركاء كتابةً (أو توافق الجمعية العامة إن نص العقد على ذلك).',
        legal: 'انتبه لشكل الإذن برفع حظر المنافسة عن المدير عند سكوت العقد: **إذن كتابي من جميع الشركاء الآخرين** (ويجوز للعقد إبداله بقرار الجمعية العامة).',
      },
    ],
  },

  // ───────────────────────── f9-t6 ─────────────────────────
  {
    topicId: 'f9-t6',
    items: [
      {
        termTr: 'Bilgi Alma ve İnceleme Hakkı (Üç Aşamalı Başvuru)',
        termAr: 'حق طلب المعلومات والاطلاع (التدرج الثلاثي)',
        tr: 'Her ortak müdürlerden şirketin bütün işleri ve hesapları hakkında bilgi isteyebilir ve belirli konularda inceleme yapabilir (md. 614 f. 1). Zarar tehlikesi varsa müdürler gerekli ölçüde engelleyebilir; ortağın başvurusu üzerine genel kurul karar verir (md. 614 f. 2). Genel kurul haksız yere engellerse mahkeme karar verir; mahkeme kararı kesindir (md. 614 f. 3).',
        ar: 'لكل شريك طلب معلومات من المديرين عن كافة أعمال الشركة وحساباتها والاطلاع في مسائل محددة [[md. 614 f. 1]]. وللمديرين منعه بالقدر اللازم عند خطر الإضرار بالشركة، فتفصل الجمعية العامة بناءً على طلب الشريك [[md. 614 f. 2]]. فإن منعته الجمعية العامة بغير حق فصلت المحكمة بقرار باتّ [[md. 614 f. 3]].',
        legal: 'احفظ التسلسل الإلزامي حرفياً: **1. Müdürler → 2. Genel Kurul → 3. Mahkeme (kesin karar)**.',
      },
      {
        termTr: 'Ortaklar Bakımından Rekabet Yasağının Kapsamı',
        termAr: 'نطاق حظر المنافسة بالنسبة إلى الشركاء',
        tr: 'Rekabet yasağı esasen sadece müdürler için konulmuştur; ancak esas sözleşmeyle ortakların bir kısmı veya tamamı için genişletilmesi mümkündür. İhlal değerlendirmesinde fiilin şirket amacına zarar verip vermediğine bakılır.',
        ar: 'وُضع حظر المنافسة في الأصل للمديرين فقط؛ غير أنه يجوز بعقد التأسيس توسيعه ليشمل بعض الشركاء أو جميعهم. وعند تقييم المخالفة يُنظر إلى ما إذا كان الفعل يضر بغرض الشركة.',
        legal: 'الشريك غير المدير لا يخضع لحظر المنافسة إلا بنص في **esas sözleşme**؛ وطالما لم يتضرر غرض الشركة وبنص العقد لا مانع من شراكته في شركة أخرى.',
      },
    ],
  },

  // ───────────────────────── f9-t7 ─────────────────────────
  {
    topicId: 'f9-t7',
    items: [
      {
        termTr: 'Esas Sermaye Payının Devri Şekli ve Sözleşmesel Yasak',
        termAr: 'شكل التنازل عن الحصة الأساسية وجواز حظره بالعقد',
        tr: 'Esas sözleşmede aksine hüküm yoksa pay ortaklardan birine veya üçüncü kişiye devredilebilir; ancak sözleşmeyle devrin tamamen yasaklanması veya ağırlaştırılması mümkündür. Devir için yazılı devir sözleşmesi ve imzaların noter tarafından onaylanması gerekir (md. 595).',
        ar: 'يجوز نقل الحصة لشريك أو للغير ما لم ينص العقد على خلافه، كما يجوز للعقد حظر النقل كلياً أو تشديد شروطه. ويتطلب النقل عقد تنازل مكتوباً مصدَّقاً على توقيعاته من الكاتب بالعدل [[md. 595]].',
        legal: 'في **Anonim Şirket** لا يجوز حظر تداول الأسهم كلياً في العقد، أما في **Limited Şirket** فيجوز **حظر التنازل تماماً (tamamen yasaklanması)**!',
      },
      {
        termTr: 'Genel Kurul Onayı, 3 Aylık Zımni Onay ve Sebepsiz Ret',
        termAr: 'موافقة الجمعية العامة، الموافقة الضمنية خلال 3 أشهر، والرفض بلا سبب',
        tr: 'Devrin şirket bakımından geçerli olması için şirkete bildirilmesi ve genel kurulca onaylanması gerekir; başvurudan itibaren üç ay içinde karar alınmaması onay verildiği anlamına gelir. Sözleşmede aksi yoksa genel kurul sebep göstermeksizin onayı reddedebilir.',
        ar: 'لنفاذ التنازل تجاه الشركة يلزم إخطارها وموافقة الجمعية العامة؛ وعدم اتخاذ قرار خلال ثلاثة أشهر من الطلب يعني صدور الموافقة. وما لم ينص العقد على خلافه، يجوز للجمعية العامة رفض الموافقة دون إبداء سبب.',
        legal: 'سكوت الجمعية العامة مدة **3 أشهر من تاريخ الطلب** = موافقة قانونية ضمنية.',
      },
      {
        termTr: 'Ek Ödeme ve Yan Edim Halinde Teminatsızlık Nedeniyle Ret',
        termAr: 'الرفض لعدم تقديم ضمان عند وجود دفع إضافي أو أداء تبعي',
        tr: 'Şirket sözleşmesinde ek ödeme veya yan edim yükümlülükleri öngörüldüğü takdirde, devralanın ödeme gücü şüpheli görüldüğü için ondan istenen teminat verilmemişse, genel kurul şirket sözleşmesinde hüküm bulunmasa bile onayı reddedebilir.',
        ar: 'إذا نص عقد الشركة على التزامات دفع إضافي أو أداء تبعي، ورُؤيت ملاءة المتنازل له مشكوكاً فيها فلم يقدم الضمان المطلوب، جاز للجمعية العامة رفض الموافقة حتى لو خلا عقد الشركة من نص على ذلك.',
        legal: 'استثناء مهم جداً في الامتحان: حتى لو تنازل العقد عن شرط موافقة الجمعية العامة، يبقى لها حق الرفض إذا تخلّف المتنازل له المشكوك في ملاءته عن تقديم **teminat** لالتزامات **ek ödeme / yan edim**.',
      },
    ],
  },

  // ───────────────────────── f9-t8 ─────────────────────────
  {
    topicId: 'f9-t8',
    items: [
      {
        termTr: 'Miras, Mal Rejimi veya İcra Yoluyla Kendiliğinden Geçiş',
        termAr: 'الانتقال التلقائي بالميراث أو نظام أموال الزوجين أو التنفيذ الجبري',
        tr: 'Esas sermaye payının miras, eşler arasındaki mal rejimine ilişkin hükümler veya icra yoluyla geçmesi hâllerinde, tüm haklar ve borçlar genel kurulun onayına gerek olmaksızın iktisap eden kişiye geçer (md. 596 f. 1).',
        ar: 'عند انتقال الحصة الأساسية بالميراث أو بأحكام نظام الأموال بين الزوجين أو بالتنفيذ الجبري، تنتقل كافة الحقوق والالتزامات إلى المكتسب دون حاجة لموافقة الجمعية العامة [[md. 596 f. 1]].',
        legal: 'عكس التنازل الرضائي ([[md. 595]]): هنا الانتقال يقع فوراً **بلا موافقة مسبقة** من الجمعية العامة.',
      },
      {
        termTr: 'Öğrenmeden İtibaren 3 Ay İçinde Gerçek Değerden Devralma Önerisiyle Ret',
        termAr: 'الرفض خلال 3 أشهر من العلم مع عرض الشراء بالقيمة الحقيقية',
        tr: 'Şirket, iktisabın öğrenilmesinden itibaren üç ay içinde, payları kendi veya ortağı ya da gösterdiği üçüncü kişi hesabına gerçek değeri üzerinden devralmayı önererek geçişi reddedebilir (md. 596 f. 2). Üç ay içinde açıkça ve yazılı olarak reddetmemişse onay vermiş sayılır (md. 596 f. 4).',
        ar: 'يجوز للشركة خلال ثلاثة أشهر من علمها بالاكتساب رفض الانتقال بشرط أن تعرض على المكتسب شراء الحصص بقيمتها الحقيقية لحسابها أو لحساب شريك أو شخص ثالث تعيّنه [[md. 596 f. 2]]. فإن لم ترفض صراحةً وكتابةً خلال ثلاثة أشهر عُدّت موافقةً [[md. 596 f. 4]].',
        legal: 'انتبه لثلاثة شروط مجتمعة لصحة الرفض هنا: (1) خلال **3 أشهر من العلم**، (2) رفض **صريح ومكتوب**، و(3) عرض الشراء بـ **gerçek değer (القيمة الحقيقية)**.',
      },
    ],
  },

  // ───────────────────────── f9-t9 ─────────────────────────
  {
    topicId: 'f9-t9',
    items: [
      {
        termTr: 'Şirketten Çıkma (Sözleşmesel Hak ve Haklı Sebeple Dava)',
        termAr: 'الانسحاب من الشركة (الحق الاتفاقي ودعوى السبب المشروع)',
        tr: 'Şirket sözleşmesi ortaklara çıkma hakkı tanıyabilir ve bunu belirli şartlara bağlayabilir (md. 638 f. 1). Her ortak haklı sebeplerin varlığında çıkma davası açabilir; mahkeme istem üzerine dava süresince davacının ortaklıktan doğan hak ve borçlarının bazılarının veya tümünün dondurulmasına karar verebilir (md. 638 f. 2).',
        ar: 'يجوز لعقد الشركة منح الشركاء حق الانسحاب وتعليقه على شروط معينة [[md. 638 f. 1]]. ولكل شريك عند وجود أسباب مشروعة رفع دعوى انسحاب، وللمحكمة بناءً على طلب تجميد بعض أو كل حقوق والتزامات الشريك المدعي طوال مدة الدعوى [[md. 638 f. 2]].',
        legal: 'التدبير الوقتي المميز في [[md. 638 f. 2]] هو **hak ve borçların dondurulması** (تجميد الحقوق والالتزامات أثناء الدعوى).',
      },
      {
        termTr: 'Şirketten Çıkarma ve Noter Bildirimi Üzerine 3 Aylık İptal Davası',
        termAr: 'إخراج الشريك ودعوى الإبطال خلال 3 أشهر من تبليغ الكاتب بالعدل',
        tr: 'TTK md. 640’a göre çıkarma; ya şirket sözleşmesinde öngörülen sebeplerle genel kurul kararıyla ya da şirketin istemi üzerine haklı sebeple mahkeme kararıyla olur. Genel kurul çıkarma kararı ortağa noter aracılığıyla bildirilir; bildirimden itibaren üç ay içinde iptal davası açılabilir (md. 640 f. 2).',
        ar: 'وفق [[TTK md. 640]] يتم الإخراج إما بقرار الجمعية العامة لأسباب منصوص عليها في العقد، وإما بحكم المحكمة لسبب مشروع بناءً على طلب الشركة. ويُبلَّغ قرار الجمعية العامة للشريك عبر الكاتب بالعدل، وله رفع دعوى إبطال خلال ثلاثة أشهر من التبليغ [[md. 640 f. 2]].',
        legal: 'يبدأ سريان ميعاد الـ **3 أشهر** لدعوى إبطال قرار الإخراج من تاريخ **التبليغ عبر الكاتب بالعدل (noter aracılığıyla bildirim)**.',
      },
      {
        termTr: 'Ayrılma Akçesi (Gerçek Değer Esası)',
        termAr: 'مقابل الانفصال (قاعدة القيمة الحقيقية)',
        tr: 'Ortak şirketten ayrıldığı takdirde, esas sermaye payının gerçek değerine uyan ayrılma akçesini isteme hakkına sahiptir; sözleşmede öngörülen ayrılma hakkı dolayısıyla şirket sözleşmeleri ayrılma akçesini farklı şekilde düzenleyebilir (md. 641).',
        ar: 'يحق للشريك عند انفصاله عن الشركة المطالبة بمقابل انفصال يطابق القيمة الحقيقية لحصته الأساسية؛ ويجوز لعقد الشركة تنظيم مقابل الانفصال بشكل مختلف فيما يخص حق الانفصال الاتفاقي [[md. 641]].',
        legal: 'الأصل القانوني في **ayrılma akçesi** هو حسابها وفق **gerçek değer** (القيمة الحقيقية لا القيمة الاسمية).',
      },
    ],
  },

  // ───────────────────────── f9-t10 ─────────────────────────
  {
    topicId: 'f9-t10',
    items: [
      {
        termTr: 'Sona Erme Sebepleri ve Organsızlık Nedeniyle Fesih',
        termAr: 'أسباب الانقضاء والحل القضائي لغياب الأجهزة',
        tr: 'Sona erme sebepleri (md. 636): sözleşmedeki sebebin gerçekleşmesi, genel kurul kararı, iflasın açılması ve kanundaki diğer hâllerdir. Uzun süreden beri kanunen gerekli organlardan biri yoksa veya GK toplanamıyorsa, ortak veya alacaklının istemi üzerine merkezdeki asliye ticaret mahkemesi müdürleri dinleyerek süre verir; düzelmezse feshe karar verir.',
        ar: 'أسباب الانقضاء [[md. 636]]: تحقق سبب عقدي، قرار الجمعية العامة، افتتاح الإفلاس، والحالات القانونية الأخرى. وإذا غاب منذ مدة طويلة جهاز إلزامي أو تعذر اجتماع الجمعية العامة، تمنح المحكمة التجارية الابتدائية بمركز الشركة — بطلب شريك أو دائن وبعد سماع المديرين — مهلة للتصحيح وإلا قضت بالحل.',
        legal: 'لاحظ من يملك رفع دعوى الحل لغياب الأجهزة (**organsızlık**): **الشركاء أو دائنو الشركة**؛ والمحكمة تمنح **مهلة تصحيح** قبل الحكم بالحل.',
      },
      {
        termTr: 'Haklı Sebeple Fesih Davası ve Alternatif Çözüm Yetkisi',
        termAr: 'دعوى الحل لسبب مشروع وسلطة الحلول البديلة',
        tr: 'Haklı sebeplerin varlığında her ortak mahkemeden şirketin feshini isteyebilir. Mahkeme istem yerine davacı ortağa payının gerçek değerinin ödenmesine ve şirketten çıkarılmasına veya duruma uygun düşen diğer bir çözüme hükmedebilir.',
        ar: 'عند وجود أسباب مشروعة يحق لكل شريك طلب حل الشركة من المحكمة؛ وللمحكمة بدلاً من الحل أن تقضي بدفع القيمة الحقيقية لحصة المدعي وإخراجه أو بأي حل آخر ملائم ومقبول.',
        legal: 'فارق جوهري عن المساهمة: في المساهمة دعوى الحل لسبب مشروع حق للأقلية (10% / 5%)، أما في **Limited Şirket** فهي حق **لكل شريك (her ortak)** مهما صغرت حصته!',
      },
      {
        termTr: 'Limited Şirkete Uygulanacak Anonim Şirket Hükümleri (TTK md. 644)',
        termAr: 'أحكام شركة المساهمة المطبقة على الشركة المحدودة',
        tr: 'TTK md. 644 uyarınca; sorumluluk ve cezalara ilişkin md. 549, 550, 551, 553, 554-561 ve 562/8-10; feshe ilişkin md. 353; borçlanma yasağına dair md. 358 ve md. 395/2 (1. ve 2. cümle); kâr payı avansına ilişkin md. 509/3; YK kararlarının butlanı (md. 391) ve bilgi alma hakkı (md. 392) limited şirkete de uygulanır.',
        ar: 'بموجب [[TTK md. 644]] تُطبَّق على الشركة المحدودة مواد المسؤولية والعقوبات (549، 550، 551، 553، 554-561، و562/8-10)، ودعوى فسخ التأسيس (353)، وحظر الاستدانة من الشركة (358 و395/2 جملة 1 و2)، وسلفة الأرباح (509/3)، وبطلان قرارات مجلس الإدارة (391) وحق المدير في المعلومات قياساً (392).',
        legal: 'احفظ أرقام المواد المحال إليها في [[TTK md. 644]] ولا سيما **358** (حظر استدانة الشركاء)، **509/3** (سلفة الأرباح)، **391-392**، و**549-561**.',
      },
    ],
  },

  // ───────────────────────── f9-t11 ─────────────────────────
  {
    topicId: 'f9-t11',
    items: [
      {
        termTr: 'Ortak Sayısı ve Sermaye Sistemi Farkları',
        termAr: 'فروق عدد الشركاء ونظام رأس المال',
        tr: 'Her ikisi de en az bir ortakla kurulur; A.Ş.’de ortak üst sınırı yokken Ltd. Şti.’de azami 50 kişidir. A.Ş.’de esas ve kayıtlı sermaye sistemi varken Ltd. Şti.’de yalnızca esas sermaye sistemi vardır (Slayt 31’deki eski kanuni metin rakamları: A.Ş. 50.000 / 100.000 TL, Ltd. 10.000 TL; Slayt 5’te Ltd. 50.000 TL).',
        ar: 'تؤسس كلتاهما بشريك واحد على الأقل؛ ولا سقف لعدد المساهمين في المساهمة بينما الحد الأقصى في المحدودة 50 شخصاً. وفي المساهمة نظاما رأس المال الأساسي والمسجّل، بينما في المحدودة نظام رأس المال الأساسي فقط (أرقام الشريحة 31 النصية القديمة: 50.000 / 100.000 ليرة للمساهمة و10.000 للمحدودة؛ وفي الشريحة 5 للمحدودة 50.000 ليرة).',
        legal: 'تذكّر دائماً: **Kayıtlı sermaye sistemi** غير جائز إطلاقاً في الشركة المحدودة.',
      },
      {
        termTr: 'Halka Açılma, Kıymetli Evrak ve Çoğunluk Esası Farkları',
        termAr: 'فروق الطرح للجمهور والأوراق المالية ومبدأ الأغلبية',
        tr: 'A.Ş. halka açılabilirken Ltd. Şti.’de halka açıklık statüsü yoktur. A.Ş. nama veya hamiline yazılı kıymetli evrak çıkarabilirken Ltd. Şti.’de çıkarılan nama yazılı belge dahi kıymetli evrak niteliğinde değildir. Slayt 32’ye göre A.Ş. genel kurulunda sermaye çoğunluğu, Ltd. Şti.’de sermaye ve ortak sayısı itibarıyla çoğunluk ilkesi belirtilmiştir.',
        ar: 'يمكن للمساهمة الانفتاح على الجمهور بينما يمتنع ذلك في المحدودة. وتصدر المساهمة أوراقاً مالية اسمية أو لحاملها، أما الوثيقة الصادرة في المحدودة فليست ورقة مالية ولو كانت اسمية. وتذكر الشريحة 32 سريان أغلبية رأس المال في المساهمة ومبدأ الأغلبية بحسب رأس المال وعدد الشركاء في المحدودة.',
        legal: 'شهادة الحصة في الشركة المحدودة لا تُعدّ **kıymetli evrak** مطلقاً، فلا تُتداول بالتظهير أو التسليم.',
      },
      {
        termTr: 'Kamu Borçlarından Sorumluluk Farkı (Çok Önemli)',
        termAr: 'الفرق الجوهري في المسؤولية عن الديون العامة',
        tr: 'Anonim şirketlerde sermaye borcunu yerine getiren ortağın şirket borçlarından hiçbir sorumluluğu bulunmazken, limited şirketlerde istisnai olarak kamu borçlarından dolayı nihai noktada ortakların sermaye payı oranı ile sınırlı sorumluluğu ortaya çıkabilecektir.',
        ar: 'بينما لا يتحمل المساهم الموفي بحصته في شركة المساهمة أي مسؤولية عن ديون الشركة، تنشأ في الشركة المحدودة استثناءً عن الديون العامة في المطاف الأخير مسؤولية الشركاء بحدود نسبة حصتهم في رأس المال.',
        legal: 'أشهر سؤال مقارن في الامتحانات التركية! في الديون العادية كلاهما غير مسؤول؛ أما في **Kamu borçları** (الضرائب ونحوها عند عجز الشركة) فيُسأل شريك **Limited** بنسبة حصته في رأس المال (**sermaye payı oranı ile sınırlı**)، بينما لا يُسأل مساهم **Anonim** العادي.',
      },
    ],
  },
];
