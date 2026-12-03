import type { BilingualSection } from '../types';

export const file6Bilingual: BilingualSection[] = [
  // f6-t1
  {
    topicId: 'f6-t1',
    items: [
      {
        termTr: 'Zorunlu Organlar (Genel Kurul ve Yönetim Kurulu)',
        termAr: 'الأجهزة الإلزامية (الجمعية العامة ومجلس الإدارة)',
        tr: 'Anonim şirketler bakımından TTK’nda iki ayrı zorunlu organ öngörülmüştür: genel kurul ve yönetim kurulu. Organların yokluğu şirketin sona ermesine neden olur.',
        ar: 'نص القانون التجاري التركي على جهازين إلزاميين فقط لشركة المساهمة هما الجمعية العامة ومجلس الإدارة (وكان المدققون جهازاً ثالثاً في القانون القديم)، وغيابهما يؤدي إلى انقضاء الشركة.',
        legal: 'التدقيق المستقل اليوم ليس جهازاً داخلياً من أجهزة الشركة؛ وإنما هما جهازان إلزاميان فقط (Genel Kurul + Yönetim Kurulu).',
      },
      {
        termTr: 'Genel Kurulun Devredilemez Yetkileri (TTK md. 408, f. 2)',
        termAr: 'الاختصاصات غير القابلة للتفويض للجمعية العامة',
        tr: 'Genel kurul, karar ve irade organı olup icra yetkisine sahip değildir. Esas sözleşmenin değiştirilmesi, YK seçimi-ibrası-azli, finansal tablolar, fesih ve önemli miktarda şirket varlığının toptan satışı devredilemez.',
        ar: 'الجمعية العامة جهاز قرار وإرادة وليست جهاز تنفيذ، ولها خمس صلاحيات حصرية لا يجوز تفويضها لمجلس الإدارة بموجب المادة 408/2.',
        legal: 'أي قرار من مجلس الإدارة في إحدى هذه المسائل الخمس يكون باطلاً بطلاناً مطلقاً (batıl) بموجب TTK md. 391.',
      },
    ],
  },

  // f6-t2
  {
    topicId: 'f6-t2',
    items: [
      {
        termTr: 'Olağan ve Olağanüstü Genel Kurul (TTK md. 409)',
        termAr: 'الجمعية العامة العادية وغير العادية',
        tr: 'Olağan genel kurul her yıl faaliyet dönemi sonundan itibaren üç ay içinde (1 Ocak-31 Mart) yılda en az bir defa toplanır. Olağanüstü genel kurul ise gereği varsa her zaman yapılır.',
        ar: 'الجمعية العادية تنعقد مرة سنوياً على الأقل خلال 3 أشهر من نهاية السنة المالية (1 يناير – 31 مارس)، أما غير العادية فتنعقد في أي وقت تقتضيه الحاجة.',
        legal: 'ميعاد الأشهر الثلاثة تنظيمي، ويملك مجلس الإدارة الدعوة للاجتماع العادي حتى بعد انقضائه (md. 410/1).',
      },
      {
        termTr: 'Çağrılı ve Çağrısız Genel Kurul (TTK md. 416)',
        termAr: 'الجمعية العامة بدعوة وبدون دعوة',
        tr: 'Çağrılı genel kurul ilan ve toplantı günleri hariç en az iki hafta önce ilan edilir. Çağrısız genel kurulda bütün pay sahipleri hazır bulunur, hiçbiri itiraz etmez ve gündeme oybirliği ile madde eklenebilir.',
        ar: 'الجمعية بدعوة تتطلب إعلاناً قبل أسبوعين على الأقل (عدا يومي الإعلان والاجتماع) ومراسلة بالبريد المسجل مع علم الوصول، أما الجمعية بلا دعوة فتتطلب حضور 100٪ وعدم اعتراض أحد طوال الاجتماع.',
        legal: 'في الجمعية بلا دعوة (md. 416/2) لا يسري مبدأ التقيد بجدول الأعمال، ويجوز إضافة أي بند بالإجماع؛ وإذا غادر أحد المساهمين قبل التصويت يسقط النصاب.',
      },
      {
        termTr: 'Online (Elektronik) Genel Kurul (TTK md. 1527, f. 5)',
        termAr: 'الجمعية العامة الإلكترونية',
        tr: 'Elektronik ortamda katılma, öneride bulunma, görüş açıklama ve oy verme, fizikî katılmanın bütün hukuki sonuçlarını doğurur; borsaya kote şirketlerde zorunludur.',
        ar: 'المشاركة والتصويت إلكترونياً ترتب جميع الآثار القانونية للحضور الفعلي؛ وهي اختيارية للشركات المغلقة وغير المدرجة، وإلزامية للشركات المدرجة في البورصة.',
        legal: 'التفريق الامتحاني: اختياري في Kapalı A.Ş. وإلزامي في Borsaya kote halka açık A.Ş.',
      },
    ],
  },

  // f6-t3
  {
    topicId: 'f6-t3',
    items: [
      {
        termTr: 'Genel Kurulu Çağrıya Yetkili Olanlar (TTK md. 410)',
        termAr: 'المختصون بدعوة الجمعية العامة',
        tr: 'Yönetim kurulu (süresi dolmuş olsa bile), tasfiye memurları (kendi görevleriyle ilgili), azınlık ve mahkeme izniyle tek pay sahibi çağrıya yetkilidir.',
        ar: 'يحق لأربع جهات الدعوة: مجلس الإدارة (حتى بعد انتهاء المدة)، والمصفّون في حدود مهامهم، والأقلية، والمساهم المنفرد بإذن المحكمة عند تعذّر اجتماع مجلس الإدارة أو انعدامه.',
        legal: 'دعوة غير ذي صفة تجعل قرارات الجمعية العامة قابلة للإبطال أو منعدمة حسب الحالة.',
      },
      {
        termTr: 'Azınlığın Çağrı ve Gündeme Madde Ekleme Hakkı (TTK md. 411-412)',
        termAr: 'حق الأقلية في طلب الدعوة وإدراج بنود بجدول الأعمال',
        tr: 'Talep noter marifetiyle yapılır. YK kabul ederse en geç 45 gün içinde çağırır; reddederse veya 7 iş günü içinde olumlu cevap vermezse asliye ticaret mahkemesi kayyım atar.',
        ar: 'تقدم الأقلية طلبها كتابةً بالأسباب وجدول الأعمال عبر كاتب العدل (noter)؛ إن وافق المجلس يدعو خلال 45 يوماً على الأكثر، وإن رفض أو لم يُجب إيجاباً خلال 7 أيام عمل تتدخل المحكمة التجارية الابتدائية وتعيّن قيّماً (kayyım).',
        legal: 'احفظ الأرقام الثلاثة بدقة: كاتب العدل (noter) — 7 أيام عمل (7 iş günü) للرد — 45 يوماً (45 gün) لعقد الاجتماع.',
      },
    ],
  },

  // f6-t4
  {
    topicId: 'f6-t4',
    items: [
      {
        termTr: 'Gündeme Bağlılık İlkesi ve İstisnaları',
        termAr: 'مبدأ الالتزام بجدول الأعمال واستثناءاته الأربعة',
        tr: 'Genel kurul toplantılarında gündemde bulunmayan konular görüşülemez ve karara bağlanamaz. İstisnaları: haklı sebeple YK azli (md. 364), azınlık ertelemesi (md. 420), özel denetçi (md. 438) ve yılsonu tabloları varken YK azli ve seçimi.',
        ar: 'الأصل عدم جواز مناقشة أو تقرير أي بند غير وارد في جدول الأعمال، إلا في أربع حالات استثنائية: عزل عضو مجلس الإدارة لسبب مشروع، وتأجيل مناقشة البيانات المالية بطلب الأقلية، وطلب مدقق خاص، وعزل مجلس الإدارة وانتخاب بديله إذا كان بند البيانات السنوية مدرجاً.',
        legal: 'تضاف إلى هذه الاستثناءات حالة الجمعية بلا دعوة (çağrısız GK) بالإجماع.',
      },
      {
        termTr: 'Bakanlık Temsilcisi (Eski Komiser) Zorunluluğu',
        termAr: 'إلزامية حضور ممثل الوزارة',
        tr: 'Kuruluşta Bakanlıktan izin alması gereken şirketlerde ve sermaye artırımı/azaltımı, kayıtlı sermaye, faaliyet konusu değişikliği, birleşme, bölünme, tür değişikliği gündemli toplantılarda Bakanlık temsilcisi zorunludur.',
        ar: 'أُلغيت إلزامية حضور ممثل الوزارة في كل الجمعيات العامة، وبقيت واجبة في الشركات الخاضعة لإذن التأسيس وفي الاجتماعات التي يتضمن جدول أعمالها تعديلات هيكلية كبرى (رأس المال، الغرض، الاندماج، الانقسام، التحول).',
        legal: 'غياب ممثل الوزارة في حالة وجوب حضوره يرتب انعدام القرار (Yokluk) وفق الشريحة 28.',
      },
      {
        termTr: 'Finansal Tabloların Görüşülmesinin Ertelenmesi (TTK md. 420, f. 1)',
        termAr: 'تأجيل مناقشة البيانات المالية بطلب الأقلية',
        tr: 'Halka açık A.Ş.’de en az %5, kapalı A.Ş.’de %10 pay sahipleri talep ederse finansal tablolar ve irtibatlı konular (ibra vb.) toplantı başkanının kararıyla bir ay sonraya bırakılır.',
        ar: 'إذا طلبت الأقلية (5٪ في المفتوحة للجمهور أو 10٪ في المغلقة) ذلك، يُؤجَّل بحث البيانات المالية وما يتصل بها كالإبراء لمدة شهر واحد بقرار رئيس الاجتماع دون حاجة لقرار الجمعية العامة.',
        legal: 'سلطة رئيس الاجتماع هنا مقيدة وليست تقديرية؛ بمجرد توافر النسبة يجب التأجيل لشهر.',
      },
    ],
  },

  // f6-t5
  {
    topicId: 'f6-t5',
    items: [
      {
        termTr: 'Oy Hakkının Doğumu ve Oranı',
        termAr: 'نشوء حق التصويت وتناسبه مع القيمة الاسمية',
        tr: 'Pay sahipleri oy haklarını paylarının toplam itibari değerleriyle orantılı olarak kullanır. Oy hakkı payın kanunen veya esas sözleşmeyle belirlenmiş en az miktarının ödenmesiyle doğar.',
        ar: 'تُحسب الأصوات بنسبة مجموع القيمة الاسمية للأسهم، وينشأ حق التصويت بمجرد سداد الحد الأدنى المقرر قانوناً أو بالنظام الأساسي (25٪ عند التأسيس).',
        legal: 'المساهم الذي لم يدفع كامل قيمة السهم يملك حق التصويت متى دفع الحد الأدنى القانوني.',
      },
      {
        termTr: 'Oy Hakkından Yoksunluk (TTK md. 436, f. 1)',
        termAr: 'الحرمان من حق التصويت لتعارض المصالح',
        tr: 'Pay sahibi kendisi, eşi, alt ve üstsoyu veya bunların ortağı oldukları şahıs şirketleri ya da hakimiyetleri altındaki sermaye şirketleri ile şirket arasındaki kişisel nitelikte iş, işlem veya davaya ilişkin görüşmelerde oy kullanamaz.',
        ar: 'يُمنع المساهم من التصويت في المداولات المتعلقة بمعاملة شخصية أو دعوى قضائية أو تحكيمية بين الشركة وبينه أو زوجه أو فروعه أو أصوله أو شركات الأشخاص التي يشاركون فيها أو شركات الأموال الخاضعة لهيمنتهم.',
        legal: 'المقصود حماية الشركة من تغليب المصلحة الشخصية على مصلحة الشركة؛ ويظل المساهم مخوّلاً بحضور الاجتماع لكن دون تصويت في ذلك البند.',
      },
    ],
  },

  // f6-t6
  {
    topicId: 'f6-t6',
    items: [
      {
        termTr: 'Genel Toplantı ve Karar Yetersayısı (TTK md. 418)',
        termAr: 'النصاب العام للاجتماع والقرار',
        tr: 'Genel kurul sermayenin en az %25’i ile toplanır ve bu nisap toplantı süresince korunur. İkinci toplantıda nisap aranmaz. Her iki durumda da kararlar hazır bulunan oyların çoğunluğu ile alınır.',
        ar: 'النصاب العام للاجتماع الأول هو 25٪ من رأس المال مع وجوب استمراره طوال الاجتماع، ولا نصاب حضور للاجتماع الثاني؛ وتتخذ القرارات بأغلبية الأصوات الحاضرة.',
        legal: 'هذا هو النصاب الافتراضي ما لم ينص القانون أو النظام الأساسي على نصاب أشد.',
      },
      {
        termTr: 'Özel Yetersayılar: %50 – 1/3, %75 ve Oybirliği (TTK md. 421)',
        termAr: 'النصابات الخاصة لتعديل النظام الأساسي',
        tr: 'Genel esas sözleşme değişikliği: 1. toplantı %50, 2. toplantı (en geç 1 ay içinde) 1/3. İşletme konusunun tamamen değişmesi, imtiyazlı pay ve nama yazılı pay devrinin sınırlandırılması: %75 (3/4). Zarar kapatma yükümlülüğü ve merkezin yurt dışına taşınması: %100 oybirliği.',
        ar: 'تعديل النظام الأساسي العادي يتطلب 50٪ في الأول و1/3 في الثاني (خلال شهر)؛ أما التعديلات الجوهرية الثلاثة فتتطلب موافقة 75٪ من رأس المال، وأما إلزام المساهمين بتغطية الخسائر أو نقل المركز للخارج فيتطلبان الإجماع 100٪.',
        legal: 'في حالتي الـ 75٪ والـ 100٪ لا ينخفض النصاب في الاجتماعات التالية (md. 421/4) — جدول النصابات (25%/لا نصاب — 50%/1/3 — 75% ثابت — 100% ثابت) محوري في الامتحان.',
      },
    ],
  },

  // f6-t7
  {
    topicId: 'f6-t7',
    items: [
      {
        termTr: 'Yokluk (İki Kurucu Unsurun Eksikliği)',
        termAr: 'انعدام قرار الجمعية العامة',
        tr: 'Bir toplantı yapılmadan elden karar dolaştırılması, karar alınmadığı halde alınmış gibi gösterilmesi veya Bakanlık temsilcisinin bulunmaması yokluk yaptırımına tabidir.',
        ar: 'يقوم قرار الجمعية العامة على ركنين تأسيسيين (عقد اجتماع + اتخاذ قرار)؛ وتخلف أحدهما أو التمرير دون اجتماع أو غياب ممثل الوزارة الواجب حضوره يجعل القرار منعدماً كأن لم يولد أصلاً.',
        legal: 'قارن: التمرير الكتابي في الجمعية العامة = Yokluk، بينما في مجلس الإدارة = جائز بشروط md. 390/4.',
      },
      {
        termTr: 'Butlan ve TTK md. 447 Halleri',
        termAr: 'البطلان المطلق وحالات المادة 447',
        tr: 'Pay sahibinin vazgeçilemez haklarını kaldıran, bilgi alma/inceleme/denetleme haklarını aşan ölçüde kısıtlayan veya şirketin temel yapısını bozan/sermayenin korunmasına aykırı kararlar batıldır (md. 447).',
        ar: 'البطلان المطلق يعني عدم ترتيب أي أثر منذ البداية وعدم إمكان التصحيح لاحقاً، وتقضي به المحكمة تلقائياً ويجوز لكل شخص التمسك به بدفع أو بدعوى تقريرية دون تقيد بمدة 3 أشهر.',
        legal: 'الفرق العملي الأكبر بين Butlan و İptal: البطلان لا يتقيد بمدة ويحكم به القاضي تلقائياً.',
      },
    ],
  },

  // f6-t8
  {
    topicId: 'f6-t8',
    items: [
      {
        termTr: 'İptal Edilebilirlik ve 3 Aylık Hak Düşürücü Süre',
        termAr: 'القابلية للإبطال ومدة السقوط (3 أشهر)',
        tr: 'Kanun, esas sözleşme ve özellikle dürüstlük kuralına aykırı genel kurul kararları aleyhine karar tarihinden itibaren üç ay içinde şirket merkezinin bulunduğu yerdeki asliye ticaret mahkemesinde iptal davası açılabilir.',
        ar: 'إذا خالف قرار الجمعية العامة القانون أو النظام الأساسي أو قاعدة حسن النية جاز طلب إبطاله خلال 3 أشهر (مدة سقوط حق) من تاريخ القرار أمام المحكمة التجارية الابتدائية بمركز الشركة.',
        legal: 'القرار القابل للإبطال يظل نافذاً ومنتجاً لآثاره إلى أن يصدر حكم نهائي بإبطاله.',
      },
      {
        termTr: 'İptal Davası Açmaya Yetkili Kişiler',
        termAr: 'أصحاب الصفة في رفع دعوى الإبطال',
        tr: 'Olumsuz oy verip muhalefetini tutanağa geçirten pay sahipleri (veya usulsüzlük iddiasıyla diğer pay sahipleri), yönetim kurulu, kişisel sorumluluğu doğacaksa YK üyeleri, intifa hakkı sahibi ve halka açık şirketlerde SPK (md. 23).',
        ar: 'يحق لخمس فئات رفع دعوى الإبطال: المساهم المعترض المثبِت لمعارضته بالمحضر (أو من يستند لعيوب الدعوة والمشاركة المؤثرة)، ومجلس الإدارة، وكل عضو بمفرده إن تحققت مسؤوليته الشخصية، وصاحب حق الانتفاع، وهيئة SPK في الشركات المفتوحة.',
        legal: 'المساهم الحاضر الذي صوّت بنعم أو لم يُثبت اعتراضه بالمحضر لا يملك رفع دعوى الإبطال العادية.',
      },
    ],
  },

  // f6-t9
  {
    topicId: 'f6-t9',
    items: [
      {
        termTr: 'Yönetim Kurulu Üyelik Şartları (TTK md. 359)',
        termAr: 'شروط عضوية مجلس الإدارة وموانع الانتخاب',
        tr: 'Yönetim kurulu bir veya daha fazla gerçek veya tüzel kişiden oluşur; tam ehliyetli olmaları şarttır. Tüzel kişi adına sadece bir gerçek kişi tescil ve ilan edilir. İflas, kısıtlılık, devlet memurluğu, avukatlık ve denetçilik seçilmeye engeldir.',
        ar: 'يتكون مجلس الإدارة من شخص واحد أو أكثر (طبيعي أو اعتباري) كامل الأهلية؛ وإذا كان العضو شخصاً اعتبارياً يُسجَّل معه شخص طبيعي واحد فقط. ويُمنع المفلس والمحجور وموظفو الدولة والمحامون ومدقق الشركة والممنوعون من التجارة.',
        legal: 'لا يُشترط أن يكون عضو مجلس الإدارة مساهماً في الشركة.',
      },
      {
        termTr: 'Görev Süresi ve Geçici Üye Ataması (TTK md. 362-363)',
        termAr: 'مدة الولاية والتعيين المؤقت عند الشغور',
        tr: 'Yönetim kurulu üyeleri en çok üç yıl için seçilir ve yeniden seçilebilir (md. 362). Üyeliğin boşalması halinde ilk genel kurula kadar geçici üye ataması yapılır (md. 363, f. 1).',
        ar: 'أقصى مدة للولاية 3 سنوات مع جواز إعادة الانتخاب؛ وعند شغور مقعد بالاستقالة أو الوفاة يعيّن المجلس عضواً مؤقتاً يعمل حتى أول اجتماع للجمعية العامة.',
        legal: 'عند انتهاء المدة يستمر العضو في مهامه إلى حين انتخاب الجمعية العامة لبديل.',
      },
    ],
  },

  // f6-t10
  {
    topicId: 'f6-t10',
    items: [
      {
        termTr: 'Yönetim Kurulu Üyelerinin Mali Hakları (TTK md. 394)',
        termAr: 'الحقوق المالية لأعضاء مجلس الإدارة',
        tr: 'Üyelere huzur hakkı, ücret, kazanç payı (esas sözleşmede oran gösterilmeli, md. 339/1-f), prim ve ikramiye (kâr ve esas sözleşme hükmü şart değil) ödenebilir.',
        ar: 'تشمل الحقوق المالية: بدل الحضور عن كل اجتماع، والأجر الشهري، وحصة من الأرباح (تتطلب نصاً بالنظام الأساسي)، والعلاوة والمكافأة (تُمنح بقرار الجمعية العامة ولو بلا نص بالنظام الأساسي أو أرباح).',
        legal: 'فرّق امتحانياً: Kazanç payı يشترط نصاً بالنظام الأساسي، أما Prim/İkramiye فلا يشترط.',
      },
      {
        termTr: 'Şirketle İşlem Yapma, Borçlanma ve Rekabet Yasakları (TTK md. 395-396)',
        termAr: 'المحظورات الثلاثة: التعامل والاستدانة والمنافسة',
        tr: 'Üye genel kurul izni olmadan şirketle işlem yapamaz ve rekabet edemez. Pay sahibi olmayan üye ve yakınları şirkete nakit borçlanamaz; aksi halde alacaklılar doğrudan takip edebilir. Rekabet yasağına aykırılıkta 3 seçimlik hak (3 ay / 1 yıl zamanaşımı) diğer üyelere aittir.',
        ar: 'يُحظر على العضو التعامل مع الشركة أو منافستها دون إذن الجمعية العامة، ويُحظر على العضو غير المساهم وأقاربه الاستدانة النقدية أو الحصول على كفالة من الشركة (مع حق الدائنين بالملاحقة المباشرة). وفي حظر المنافسة يختار الأعضاء الآخرون بين التعويض أو تملّك الصفقة أو استرداد منافعها خلال 3 أشهر من العلم وسنة من الوقوع.',
        legal: 'حق الاختيار في جزاءات مخالفة حظر المنافسة يعود للأعضاء الآخرين في مجلس الإدارة (diğer üyeler).',
      },
    ],
  },

  // f6-t11
  {
    topicId: 'f6-t11',
    items: [
      {
        termTr: 'Sermaye Kaybı: 1/2 ve 2/3 Aşamaları (TTK md. 376)',
        termAr: 'خسارة نصف أو ثلثي رأس المال والاحتياطيات القانونية',
        tr: 'Sermaye ile kanuni yedek akçeler toplamının yarısı karşılıksız kalırsa YK genel kurulu hemen çağırır ve iyileştirici önlemler sunar (f. 1). Üçte ikisi karşılıksız kalırsa GK üçte biriyle yetinme veya tamamlama kararı vermezse şirket kendiliğinden sona erer (f. 2).',
        ar: 'عند خسارة 1/2 يدعو المجلس الجمعية العامة فوراً ويقدم تدابير إصلاحية؛ وعند خسارة 2/3 إن لم تقرر الجمعية الاكتفاء بالثلث أو تكميل رأس المال تنقضي الشركة تلقائياً.',
        legal: 'انتبه: الحساب يشمل «رأس المال + الاحتياطيات القانونية» معاً وليس رأس المال وحده.',
      },
      {
        termTr: 'Borca Batıklık (TTK md. 377)',
        termAr: 'الاستغراق في الديون (العجز المالي) وطلب الإفلاس',
        tr: 'Şirket aktiflerinin alacaklıların alacaklarını karşılamaya yetmediği ara bilanço ile anlaşılırsa yönetim kurulu durumu asliye ticaret mahkemesine bildirir ve şirketin iflasını ister.',
        ar: 'إذا كشفت الميزانية المرحلية أن أصول الشركة لا تكفي لسداد ديونها، وجب على مجلس الإدارة إخطار المحكمة التجارية الابتدائية وطلب الإفلاس (مع الإشارة في الشريحة إلى إمكانية iflasın ertelenmesi).',
        legal: 'الإخلال بهذا الواجب يرتب مسؤولية شخصية وجزائية على أعضاء مجلس الإدارة.',
      },
    ],
  },

  // f6-t12
  {
    topicId: 'f6-t12',
    items: [
      {
        termTr: 'Yönetim Kurulu Nisapları ve Oy Eşitliği (TTK md. 390, f. 1-3)',
        termAr: 'نصاب مجلس الإدارة وتساوي الأصوات والتصويت الشخصي',
        tr: 'YK üye tam sayısının çoğunluğu ile toplanır, hazır bulunanların çoğunluğu ile karar alır. Oy bizzat kullanılır, temsil yasaktır. Çekimser oy ret sayılır. Oylar eşitse konu gelecek toplantıya bırakılır; ikinci toplantıda da eşitlik olursa reddedilmiş sayılır.',
        ar: 'ينعقد المجلس بأغلبية العدد الكامل ويقرر بأغلبية الحاضرين، والتصويت شخصي بلا إنابة، والامتناع يُعد رفضاً، وتساوي الأصوات يؤجل البند ثم يرفضه إن تكرر التساوي.',
        legal: 'تتوقف صحة القرار على تدوينه وتوقيعه كتابةً (md. 390/5).',
      },
      {
        termTr: 'Elden Dolaştırma Yöntemi (TTK md. 390, f. 4)',
        termAr: 'اتخاذ قرار مجلس الإدارة بالتمرير الكتابي',
        tr: 'Hiçbir üye toplantı istemezse, tüm üyelere yapılan yazılı öneriye en az üye tam sayısının çoğunluğunun yazılı onayıyla karar alınabilir; onay kâğıtları karar defterine yapıştırılır.',
        ar: 'يصح قرار مجلس الإدارة دون اجتماع إذا لم يطلب أي عضو اجتماعاً وعُرض الاقتراح ذاته على جميع الأعضاء ووافق كتابةً أغلبية العدد الكامل على الأقل مع إثبات التوقيعات في دفتر القرارات.',
        legal: 'فارق حاسم: التمرير الكتابي جائز في مجلس الإدارة (390/4) لكنه منعدم (Yokluk) في الجمعية العامة.',
      },
    ],
  },

  // f6-t13
  {
    topicId: 'f6-t13',
    items: [
      {
        termTr: 'Yönetim Kurulu Kararlarının Butlanı (TTK md. 391)',
        termAr: 'بطلان قرارات مجلس الإدارة (ولا دعوى إبطال عامة)',
        tr: 'YK kararlarının iptaline yer verilmemiş, ancak tespit davasıyla butlanı düzenlenmiştir: eşit işlem ilkesine aykırı, temel yapıya/sermayenin korunmasına aykırı, vazgeçilmez hakları ihlal eden veya diğer organların devredilemez yetkilerine giren kararlar batıldır.',
        ar: 'لم ينظم القانون دعوى إبطال لقرارات مجلس الإدارة كقاعدة عامة، واكتفى بتقرير بطلانها المطلق بدعوى تقريرية في أربع فئات رئيسية وفق المادة 391.',
        legal: 'المقارنة الامتحانية الأشهر: قرارات الجمعية العامة تخضع لـ Yokluk + Butlan + İptal، أما قرارات مجلس الإدارة فـ Butlan (md. 391) دون İptal.',
      },
    ],
  },

  // f6-t14
  {
    topicId: 'f6-t14',
    items: [
      {
        termTr: 'İşletme Konusu Dışı İşlemler ve Haksız Fiil Sorumluluğu (TTK md. 371)',
        termAr: 'التصرفات الخارجة عن الغرض والمسؤولية عن الفعل الضار',
        tr: 'İşletme konusu dışında yapılan işlemler de şirketi bağlar; ancak üçüncü kişinin bunu bildiği veya bilebilecek durumda olduğu ispat edilirse bağlamaz (esas sözleşmenin ilanı tek başına delil değildir). Şirket haksız fiillerden sorumludur, rücû hakkı vardır.',
        ar: 'التصرفات الخارجة عن موضوع نشاط الشركة تلزمها تجاه الغير حسن النية، ولا يكفي إعلان النظام الأساسي وحده لإثبات سوء نية الغير. وتُسأل الشركة عن الأفعال الضارة للممثلين أثناء مهامهم مع حقها في الرجوع عليهم.',
        legal: 'هذا إلغاء لمبدأ التخصيص (ultra vires) حمايةً لأمن المعاملات التجارية.',
      },
      {
        termTr: 'Temsil Yetkisinin Sınırlandırılması ve Üyeliğin Sona Ermesi (TTK md. 371, f. 3)',
        termAr: 'قيدا التمثيل الساريان على الغير وأسباب انتهاء العضوية',
        tr: 'Temsil yetkisi üçüncü kişilere karşı yalnızca şube işleri ve birlikte temsil şeklinde (tescil ve ilanla) sınırlandırılabilir; konu ve miktar sınırlandırmaları ileri sürülemez. Üyelik istifa, azil, sürenin dolması, iflas, kısıtlanma veya şartların yitirilmesiyle sona erer.',
        ar: 'لا يسري تجاه الغير حسن النية سوى قيد أعمال الفرع وقيد التمثيل المشترك بعد التسجيل والإعلان؛ أما قيود الموضوع والمبلغ فلا يُحتج بها تجاه الغير. وتنتهي العضوية بالاستقالة أو العزل أو انتهاء المدة أو الإفلاس أو الحجر أو فقدان الشروط.',
        legal: 'العضو المنتهية ولايته يستمر في مهامه إلى أن تنتخب الجمعية العامة بديلاً عنه.',
      },
    ],
  },
];
