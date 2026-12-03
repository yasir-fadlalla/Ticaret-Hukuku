import type { BilingualSection } from '../types';

// STAGE 2 – الشرح المدمج (Türkçe + العربية) · File 5 (Slayt 14: Anonim Şirket Özellikleri ve Kuruluşu)
export const file5Bilingual: BilingualSection[] = [
  // ───────────────────────── f5-t1 ─────────────────────────
  {
    topicId: 'f5-t1',
    items: [
      {
        termTr: 'Anonim Şirketin Tanımı (TTK md. 329, 355)',
        termAr: 'تعريف شركة المساهمة',
        tr: 'Anonim şirket, sermayesi belirli ve paylara bölünmüş olan, borçlarından dolayı yalnız malvarlığıyla sorumlu bulunan, pay sahiplerinin, sadece taahhüt etmiş oldukları sermaye payları ile ve şirkete karşı sorumlu oldukları şirkettir (TTK md. 329, 355).',
        ar: 'شركة المساهمة هي الشركة التي يكون رأسمالها محدداً ومقسماً إلى أسهم، وتكون مسؤولة عن ديونها بذمتها المالية وحدها، ولا يُسأل فيها المساهمون إلا في حدود حصص رأس المال التي تعهدوا بها وفي مواجهة الشركة فقط.',
        legal: 'احفظ العناصر الأربعة في التعريف: رأس مال محدد ومقسم لأسهم، مسؤولية الشركة بذمتها وحدها، مسؤولية المساهمين محدودة بحصصهم، ومسؤوليتهم موجهة **نحو الشركة لا نحو الدائنين** [[TTK md. 329, 355]].',
      },
      {
        termTr: 'Asgari Esas ve Başlangıç Sermayesi (TTK md. 332, f. 1)',
        termAr: 'الحد الأدنى لرأس المال الأساسي والابتدائي',
        tr: 'Nakitle belirlenen sermayenin en az iki yüz elli bin Türk Lirası olması gerekmektedir. Kayıtlı sermaye sistemini benimsemiş olan halka açık olmayan anonim şirketlerin sermayesinin ise en az beş yüz bin TL olması aranmaktadır (TTK md. 332, f. 1).',
        ar: 'يجب ألا يقل رأس المال المحدد نقداً عن مائتين وخمسين ألف ليرة تركية (250.000 TL). أما شركات المساهمة غير المفتوحة للاكتتاب العام التي تتبنى نظام رأس المال المسجّل فيُشترط ألا يقل رأسمالها عن خمسمائة ألف ليرة تركية (500.000 TL).',
        legal: 'تمييز رقمي حاسم للامتحان: نظام رأس المال الثابت = **en az 250.000 TL**؛ نظام رأس المال المسجّل لغير المفتوحة للجمهور = **en az 500.000 TL** [[TTK md. 332, f. 1]].',
      },
      {
        termTr: 'Tam Taahhüt ve %25 + 24 Ay Ödeme Kuralı',
        termAr: 'التعهد الكامل وقاعدة دفع 25% والباقي خلال 24 شهراً',
        tr: 'Esas sermayenin, şirketin kuruluşu sırasında tamamen taahhüt edilmiş; yani, kurucular tarafından üstlenilmiş olması gerekir. Üstlenilen bu miktarın en az yüzde yirmi beşi tescilden önce, gerisi de şirketin tescilini izleyen yirmi dört ay içinde ödenmelidir.',
        ar: 'يجب أن يكون رأس المال الأساسي متعهداً به بالكامل من قِبل المؤسسين أثناء التأسيس. ويُدفع ما لا يقل عن 25% من هذا المقدار المتعهد به قبل القيد، والباقي خلال 24 شهراً تلي قيد الشركة.',
        legal: 'انتبه للفرق بين **Taahhüt** (التعهد = 100% عند التأسيس) و**Ödeme** (الدفع النقدي = 25% قبل القيد + 75% خلال 24 شهراً بعد القيد).',
      },
      {
        termTr: 'Payın Asgari İtibari (Nominal) Değeri (TTK md. 476, f. 1)',
        termAr: 'الحد الأدنى للقيمة الاسمية للسهم',
        tr: 'Esas sermaye, itibari, yani nominal değerli paylara bölünmüştür. Paya, kanun gereği asgari bir değer konulmuştur. Bu değer bir kuruştur. Payın bu miktarın altında belirlenmesi mümkün değildir (TTK md. 476, f. 1).',
        ar: 'يُقسَّم رأس المال الأساسي إلى أسهم ذات قيمة اسمية. وقد وضع القانون حداً أدنى لقيمة السهم هو قرش واحد (1 kuruş)، ولا يجوز تحديد قيمة السهم بأقل من هذا المقدار.',
        legal: 'الحد الأدنى القانوني الآمر لقيمة السهم الاسمية في شركة المساهمة هو **1 kuruş** [[TTK md. 476, f. 1]].',
      },
    ],
  },

  // ───────────────────────── f5-t2 ─────────────────────────
  {
    topicId: 'f5-t2',
    items: [
      {
        termTr: 'Şirketin Malvarlığıyla Sorumluluğu ve Ortakların Sınırlı Sorumluluğu',
        termAr: 'مسؤولية الشركة بذمتها المالية والمسؤولية المحدودة للشركاء',
        tr: 'Anonim şirket alacaklıları, anonim şirkete başvurabilirler; anonim şirket tüm malvarlığıyla sorumludur. Ortaklar şirket borçlarından doğrudan sorumlu olmazlar; şirkete karşı taahhüt ettikleri sermaye miktarıyla sınırlı olarak sorumludurlar.',
        ar: 'يملك دائنو شركة المساهمة الرجوع على الشركة نفسها وهي مسؤولة بكامل ذمتها المالية. ولا يُسأل الشركاء مباشرة عن ديون الشركة، بل يُسألون تجاه الشركة فقط بقدر رأس المال الذي تعهدوا بتقديمه.',
        legal: 'الشركة مسؤولة بلا حدود تجاه الدائنين بكامل ذمتها، أما الشريك فمسؤوليته داخلية تجاه الشركة ومحدودة بحصته.',
      },
      {
        termTr: 'Ek Taahhüt Yasağı (TTK md. 421)',
        termAr: 'حظر فرض تعهدات رأسمالية إضافية بغير رضا المساهم',
        tr: 'Bir ortak, şirkete karşı asli borcu olan sermaye taahhüdünü ifa etmiş ise, sınırlı sorumluluğu da sona ermiş olur; ortağın rızası dışında, bunun yeni bir sermaye taahhüdü altına sokulması mümkün değildir (TTK md. 421).',
        ar: 'إذا أوفى الشريك بالتزامه الأصلي تجاه الشركة وهو تعهده بتقديم رأس المال، انتهت مسؤوليته المحدودة؛ ولا يجوز إدخاله في تعهد رأسمالي جديد دون رضاه.',
        legal: 'تطبيق لمبدأ الالتزام الوحيد وحماية المساهم من قرارات الأغلبية: لا التزام إضافي بدون **ortağın rızası** [[TTK md. 421]].',
      },
      {
        termTr: 'Sermaye Borcunun İfasını İsteyebilecek Merciler (TTK md. 481/1, 542)',
        termAr: 'الجهات المختصة بالمطالبة بأداء حصة رأس المال',
        tr: 'Şirketten alacağını tahsil edemeyen bir şirket alacaklısı, sermaye borcunu yerine getirmemiş ortaklara başvuramaz. Sermaye koyma borcunun ifasını ancak şirketin yönetim kurulu (TTK md. 481, f. 1), iflas halinde iflas idaresi veya tasfiye halinde tasfiye memurları isteyebilir (TTK md. 542).',
        ar: 'لا يستطيع دائن الشركة الذي تعذر عليه تحصيل دينه من الشركة أن يرجع على الشركاء الذين لم يؤدوا دين الحصة. ولا يملك المطالبة بتنفيذ التزام تقديم الحصة إلا مجلس الإدارة، أو إدارة التفليسة عند الإفلاس، أو المصفون عند التصفية.',
        legal: 'فخ امتحاني شائع جداً: الدائن لا يطالب المساهم المتأخر مباشرةً قط! المطالبة محصورة في: **Yönetim Kurulu** [[TTK md. 481, f. 1]]، **İflas İdaresi**، **Tasfiye Memurları** [[TTK md. 542]].',
      },
    ],
  },

  // ───────────────────────── f5-t3 ─────────────────────────
  {
    topicId: 'f5-t3',
    items: [
      {
        termTr: 'Kapalı Şirket ve Halka Açık Anonim Şirket Ayrımı',
        termAr: 'التفرقة بين شركة المساهمة المغلقة والمفتوحة للاكتتاب العام',
        tr: 'Kapalı şirketler, çoğunlukla aile şirketi görünümünde veya ortak sayısı az ve sermayesi düşük olan şirketlerdir. Halka açık anonim şirket ise hisse senetleri halka arzedilmiş veya arzedilmiş sayılan anonim şirketlerdir.',
        ar: 'الشركات المغلقة تظهر غالباً بمظهر الشركات العائلية أو ذات الشركاء القليلين ورأس المال المنخفض. أما شركة المساهمة المفتوحة للجمهور فهي التي طُرحت صكوك أسهمها للجمهور أو اعتُبرت مطروحة له.',
        legal: 'في الشركات المفتوحة للجمهور (**Halka açık A.Ş.**) تُطبَّق **أولاً أحكام SPK**، وعند وجود فراغ تشريعي (**boşluk**) تُطبَّق أحكام **TTK**.',
      },
      {
        termTr: 'Halka Açık Olmanın İki Yolu ve 500 Ortak Kuralı (TTK md. 346)',
        termAr: 'طريقتا اكتساب صفة الانفتاح للجمهور وقاعدة تجاوز 500 مساهم',
        tr: 'Bir şirket, kuruluşu (TTK md. 346) veya sermaye artırımları sırasında paylarını halka arz edebilir. Paylarını halka arz etmemiş olsa bile, “pay sahibi sayısı 500’ü (eski düzenlemede bu sayı 250 idi) aşan şirketlerin” pay senetleri halka arz etmiş sayılır.',
        ar: 'يمكن للشركة أن تطرح أسهمها للجمهور عند التأسيس أو عند زيادة رأس المال. وحتى لو لم تطرح أسهمها، فإن الشركات التي يتجاوز عدد مساهميها 500 مساهم (كان العدد 250 في التنظيم القديم) تُعد صكوك أسهمها مطروحة للجمهور حكماً.',
        legal: 'انتبه لعبارة **500’ü aşan** (أكثر من 500، أي 501 فأكثر) وللرقم القديم (**250**) الذي يُوضع كثيراً كخيار مضلل في الامتحانات!',
      },
      {
        termTr: 'Borsada İşlem Gören ve Görmeyen Halka Açık Şirketler',
        termAr: 'الشركات المفتوحة المتداولة في البورصة وغير المتداولة فيها',
        tr: 'Halka açık şirketler kendi aralarında, pay senetleri borsada işlem görenler ve görmeyenler şeklinde ikiye ayrılır. Pay senetleri borsada işlem gören şirketler ayrıca borsa mevzuatına ve denetimine de tabidirler.',
        ar: 'تنقسم الشركات المفتوحة للجمهور فيما بينها إلى شركات تُتداول أسهمها في البورصة وأخرى لا تُتداول فيها. وتخضع المتداولة في البورصة علاوة على ذلك لتشريعات البورصة ورقابتها.',
        legal: 'ليست كل شركة مفتوحة للجمهور مدرجة في البورصة بالضرورة؛ فالمتداولة فقط تخضع إضافياً لـ **Borsa mevzuatı ve denetimi**.',
      },
    ],
  },

  // ───────────────────────── f5-t4 ─────────────────────────
  {
    topicId: 'f5-t4',
    items: [
      {
        termTr: 'Esas veya Sabit Sermaye Sistemi',
        termAr: 'نظام رأس المال الأساسي أو الثابت',
        tr: 'Esas sermayenin belirli ve sabit olma özelliği nedeniyle, sermaye artırımlarında esas sözleşme değişikliği gerektiren sermaye sistemine, "Esas veya Sabit Sermaye Sistemi" denilmektedir. Bu sistemde sermaye genel kurul tarafından arttırılır.',
        ar: 'نظراً لكون رأس المال الأساسي محدداً وثابتاً، يُطلق اسم «نظام رأس المال الأساسي أو الثابت» على النظام الذي تتطلب فيه زيادات رأس المال تعديلاً في النظام الأساسي. وفي هذا النظام تتم زيادة رأس المال من قِبل الجمعية العامة.',
        legal: 'في **Sabit Sermaye Sistemi**: كل زيادة رأس مال = تعديل للنظام الأساسي بقرار من **Genel Kurul**.',
      },
      {
        termTr: 'Kayıtlı Sermaye Sisteminin Uygulama Alanı (TTK md. 332, f. 1)',
        termAr: 'نطاق تطبيق نظام رأس المال المسجّل',
        tr: 'Yeni Türk Ticaret Kanunu’na göre kayıtlı sermaye sistemi halka açık veya açık olmayan tüm anonim şirketlerde uygulanabilir (TTK md. 332, f. 1).',
        ar: 'وفقاً لقانون التجارة التركي الجديد، يمكن تطبيق نظام رأس المال المسجّل في جميع شركات المساهمة سواء أكانت مفتوحة للاكتتاب العام أم غير مفتوحة.',
        legal: 'توسعة مهمة استحدثها **Yeni TTK**: نظام **Kayıtlı Sermaye** متاح للشركات المغلقة والمفتوحة على السواء [[TTK md. 332, f. 1]].',
      },
      {
        termTr: 'Çıkarılmış Sermaye, Tavan Sermaye ve Başlangıç Sermayesi',
        termAr: 'رأس المال المصدَر ورأس المال السقفي ورأس المال الابتدائي',
        tr: 'Kayıtlı sermaye sistemindeki şirketlerin esas sözleşmelerinde çıkarılmış sermaye ve tavan sermaye gösterilir. Çıkarılmış sermayenin tavan sermayeye kadar arttırılması konusunda yönetim kurulu karar alır; tavan sermayenin arttırılması için genel kurul karar almalıdır. Başlangıç sermayesi ise başlangıç aşamasında çıkarılmış sermayedir.',
        ar: 'يُبيَّن في النظام الأساسي للشركات ذات رأس المال المسجّل كلٌّ من رأس المال المصدَر ورأس المال السقفي. ويتخذ مجلس الإدارة قرار زيادة رأس المال المصدَر حتى حدود السقفي؛ أما لزيادة رأس المال السقفي نفسه فيجب أن تتخذ الجمعية العامة قراراً بذلك. ورأس المال الابتدائي هو رأس المال المصدَر في مرحلة البداية.',
        legal: 'احفظ توزيع الاختصاص بدقة: زيادة **Çıkarılmış sermaye** حتى السقف ← **Yönetim Kurulu**؛ زيادة **Tavan sermaye** ← **Genel Kurul**.',
      },
    ],
  },

  // ───────────────────────── f5-t5 ─────────────────────────
  {
    topicId: 'f5-t5',
    items: [
      {
        termTr: 'Çoğunluk İlkesine Göre Yönetim (TTK md. 423)',
        termAr: 'الإدارة وفق مبدأ الأغلبية',
        tr: 'Anonim ortaklık çoğunluk ilkesine göre idare edilir. Genel kurulda oy çoğunluğuna sahip olanlar tarafından alınan kararlar, olumsuz oy verenleri ve toplantıya katılmayanları da bağlayıcı sonuçlar doğurur (TTK md. 423).',
        ar: 'تُدار شركة المساهمة وفق مبدأ الأغلبية؛ فالقرارات المتخذة في الجمعية العامة من أصحاب أغلبية الأصوات ترتب آثاراً ملزمة بحق المصوتين سلباً والغائبين عن الاجتماع أيضاً.',
        legal: 'مبدأ **Çoğunluk İlkesi** [[TTK md. 423]] يُلزم الأقلية المعارضة والغائبين ضماناً لاستقرار تسيير شركة الأموال.',
      },
      {
        termTr: 'Ortaklık Haklarından Pay Oranında Yararlanma İlkesi',
        termAr: 'مبدأ الانتفاع بحقوق المساهمة بنسبة الحصة',
        tr: 'Ortaklar ortaklık sıfatından doğan haklardan, şirkete getirdikleri değerle, diğer bir ifadeyle paylarıyla orantılı olarak yararlanırlar. Bu ilke, mali haklar olduğu kadar oy hakkı gibi idari haklar bakımından da geçerlidir.',
        ar: 'ينتفع الشركاء بالحقوق الناشئة عن صفة الشريك بالتناسب مع القيمة التي قدموها للشركة أي مع أسهمهم، ويسري هذا المبدأ على الحقوق المالية والحقوق الإدارية كحق التصويت معاً.',
        legal: 'التناسب مع الأسهم (**Orantılı yararlanma**) يشمل شقَّي الحقوق: **Mali haklar** + **İdari haklar (oy hakkı)**.',
      },
      {
        termTr: 'Devlet Kontrolü Biçimleri (TTK md. 334, 422/1, 530/1)',
        termAr: 'صور الرقابة الحكومية الخارجية على شركة المساهمة',
        tr: 'Dış denetim türü olarak devlet denetimi; organlara temsilci atama (TTK md. 334), kuruluş izni alma (bazı şirketler için zorunlu), genel kurullarda hükümet komiseri bulunma zorunluluğu (TTK md. 422, f. 1), Bakanlık tarafından fesih davası açılabilmesi (TTK md. 530, f. 1) ve halka açık şirketlerde SPK denetimi şeklinde ortaya çıkar.',
        ar: 'تظهر رقابة الدولة كرقابة خارجية في صور: تعيين ممثل في الأجهزة، الحصول على إذن التأسيس (لبعض الشركات)، إلزامية وجود مفوض الحكومة في الجمعيات العامة، إمكان رفع دعوى الفسخ من الوزارة، ورقابة هيئة سوق المال في الشركات المفتوحة للجمهور.',
        legal: 'تُصنَّف رقابة الدولة هنا كـ **Dış denetim** (رقابة خارجية) وتتجلى في الصور الخمس المذكورة مع موادها [[TTK md. 334, 422/1, 530/1]].',
      },
    ],
  },

  // ───────────────────────── f5-t6 ─────────────────────────
  {
    topicId: 'f5-t6',
    items: [
      {
        termTr: 'Ani Kuruluş ve Tedrici Kuruluşun Kaldırılması (TTK md. 335 vd.)',
        termAr: 'التأسيس الفوري وإلغاء التأسيس التدريجي',
        tr: 'Eski TK ani ve tedrici kuruluş olmak üzere iki usul öngörmüştü. Ani kuruluş ortakların sermayenin tamamını taahhüt etmesi ile olur; tedrici kuruluşta bir bölüm ortaklarca taahhüt edilip kalanı için halka başvurulurdu. Yeni TTK’da yalnızca ani kuruluş usulü esas olarak kabul edilmiştir (md. 335 vd).',
        ar: 'نص القانون القديم على طريقتي التأسيس الفوري والتدريجي؛ فالفوري يتم بتعهد الشركاء بكامل رأس المال، والتدريجي بتعهدهم بجزء واللجوء للجمهور في الباقي. وفي القانون الجديد لم يُقبل كأصل سوى التأسيس الفوري.',
        legal: 'في **Yeni TTK** أُلغي **Tedrici kuruluş** ولم يبقَ كأصل سوى **Ani kuruluş** [[TTK md. 335 vd.]].',
      },
      {
        termTr: 'Nakdi Kuruluş vs. Nitelikli Kuruluş',
        termAr: 'التأسيس النقدي مقابل التأسيس الموصوف',
        tr: 'Kuruluşta ortaklarca taahhüt edilen sermayenin tamamı nakitten ibaretse nakdi kuruluş denir. Esas sözleşmede; ayın sermaye getirilmesi (mahkemece atanan bilirkişi değer biçer), şirket hesabına bazı malların satın alınması veya kurucular/yönetim kurulu üyelerine ücret, tahsisat, ödül gibi yararlar verilmesi öngörülmüşse nitelikli kuruluştan söz edilir.',
        ar: 'إذا كان كامل رأس المال المتعهد به نقوداً سُمّي تأسيساً نقدياً. أما إذا نص النظام الأساسي على تقديم حصة عينية (يقدّرها خبير تعيّنه المحكمة)، أو شراء أموال لحساب الشركة، أو منح منافع كأجر أو مخصصات أو مكافأة للمؤسسين أو أعضاء مجلس الإدارة، فيُسمى تأسيساً موصوفاً.',
        legal: 'احفظ الحالات الثلاث التي تجعل التأسيس الفوري **Nitelikli kuruluş**: 1) **Ayın sermaye**، 2) **Mal satın alınması**، 3) **Kurucu/YK üyelerine özel yararlar**.',
      },
    ],
  },

  // ───────────────────────── f5-t7 ─────────────────────────
  {
    topicId: 'f5-t7',
    items: [
      {
        termTr: 'Kurucu Sıfatı ve Tek Kişiyle Kuruluş (TTK md. 337, 338/1)',
        termAr: 'صفة المؤسس والتأسيس بشخص واحد',
        tr: 'TTK md. 337’ye göre, pay taahhüt edip esas sözleşmeyi imzalayan gerçek ve tüzel kişiler kurucudur. Bir anonim şirketin kurulabilmesi için pay sahibi olan bir veya daha fazla kurucunun varlığı gerekir (md. 338, f. 1).',
        ar: 'وفقاً للمادة 337، المؤسسون هم الأشخاص الطبيعيون والاعتباريون الذين يتعهدون بأسهم ويوقّعون على النظام الأساسي. ويكفي لتأسيس شركة المساهمة وجود مؤسس واحد أو أكثر يملك أسهماً.',
        legal: 'لكي يُعد الشخص **Kurucu** يجب اجتماع شرطين: التعهد بأسهم (**pay taahhüdü**) + توقيع النظام الأساسي (**esas sözleşmeyi imzalama**) [[TTK md. 337]].',
      },
      {
        termTr: 'Pay Sayısının Bire İnmesi ve 7 + 7 Gün Bildirim/Tescil Kuralı (TTK md. 338, f. 2)',
        termAr: 'هبوط عدد المساهمين إلى واحد وقاعدة 7 + 7 أيام للإخطار والقيد',
        tr: 'Pay sahibi sayısı şirket hariç bire inerse bu durum iktisap tarihinden itibaren yedi gün içinde devralan tarafından yönetim kuruluna yazı ile bildirilir; yönetim kurulu tarafından da yedi gün içinde ticaret siciline tescil ettirilir ve ilan olunur. Tek pay sahibinin adı, yerleşim yeri ve vatandaşlığı da tescil ve ilan edilir; aksi halde doğacak zararlardan bildirmeyen pay sahibi ile tescil ettirmeyen yönetim kurulu sorumludur (md. 338, f. 2).',
        ar: 'إذا انخفض عدد المساهمين (باستثناء الشركة) إلى واحد، يُخطر المستحوذُ مجلسَ الإدارة كتابةً خلال 7 أيام من الاكتساب، ويُسجّل مجلس الإدارة ذلك ويُعلنه خلال 7 أيام. كما يُقيد ويُعلن اسم المساهم الوحيد وموطنه وجنسيته، وإلا سُئل المساهم الممتنع عن الإخطار ومجلس الإدارة الممتنع عن القيد عن الأضرار الناشئة.',
        legal: 'احفظ المدد بدقة: **7 أيام** للإخطار الكتابي من المستحوذ + **7 أيام** للقيد والإعلان من مجلس الإدارة + البيانات الثلاثة (الاسم، الموطن، الجنسية) [[TTK md. 338, f. 2]].',
      },
      {
        termTr: 'Kurucu Olabilecek Kişiler (Gerçek, Tüzel, Kamu, Yabancı)',
        termAr: 'الأشخاص الذين يجوز لهم أن يكونوا مؤسسين',
        tr: 'Anonim şirketin kurucusu hem gerçek hem tüzel kişi olabilir. Kurucu olan tüzel kişiler özel hukuk veya kamu hukuku tüzel kişisi olabilir. Gerçek ve tüzel kişilerin yabancı olması anonim şirkette kurucu olmasına mani değildir.',
        ar: 'يجوز أن يكون مؤسس شركة المساهمة شخصاً طبيعياً أو اعتبارياً (من القانون الخاص أو العام)، كما أن كونهم أجانب لا يمنع من أن يكونوا مؤسسين.',
        legal: 'خلافاً لشركة التضامن التي تقتصر على الأشخاص الطبيعيين، تقبل **Anonim Şirket** جميع الأشخاص الطبيعيين والاعتباريين (الخاص والعام) والأجانب.',
      },
    ],
  },

  // ───────────────────────── f5-t8 ─────────────────────────
  {
    topicId: 'f5-t8',
    items: [
      {
        termTr: 'Ayni Sermaye Şartları ve Yasakları',
        termAr: 'شروط الحصة العينية ومحظوراتها',
        tr: 'Üzerlerinde sınırlı ayni bir hak, haciz ve tedbir bulunmayan, nakden değerlendirilebilen ve devrolunabilen, fikrî mülkiyet hakları ile sanal ortamlar da dâhil, malvarlığı unsurları ayni sermaye olarak konulabilir. Hizmet edimleri, kişisel emek, ticari itibar ve vadesi gelmemiş alacaklar ile üzerinde sınırlı ayni hak, haciz veya tedbir bulunan ayınlar sermaye olarak konulamaz.',
        ar: 'يجوز تقديم عناصر الذمة المالية — بما فيها حقوق الملكية الفكرية والبيئات الافتراضية — كحصة عينية متى كانت خالية من أي حق عيني محدود أو حجز أو تدبير، وقابلة للتقويم نقداً وللانتقال. ويُحظر تقديم أداء الخدمات والعمل الشخصي والسمعة التجارية والديون غير المستحقة الأجل والأعيان المثقلة بحق عيني محدود أو حجز أو تدبير.',
        legal: 'القائمة الخماسية للمحظورات في رأس مال المساهمة موضع سؤال دائم: **hizmet edimleri, kişisel emek, ticari itibar, vadesi gelmemiş alacaklar, takyitli ayınlar**.',
      },
      {
        termTr: 'Ayni Sermayeye Değer Biçilmesi (Asliye Ticaret Mahkemesi Bilirkişisi)',
        termAr: 'تقييم الحصص العينية بواسطة خبير المحكمة التجارية الابتدائية',
        tr: 'Konulan ayni sermaye ile kuruluş sırasında devralınacak işletmelere ve ayınlara, şirket merkezinin bulunacağı yerdeki asliye ticaret mahkemesince atanan bilirkişilerce değer biçilir.',
        ar: 'يتم تقدير قيمة الحصة العينية المقدمة وكذلك المشروعات والأعيان التي ستُتملَّك أثناء التأسيس بواسطة خبراء تعيّنهم المحكمة التجارية الابتدائية في مكان مركز الشركة.',
        legal: 'المختص بتعيين الخبراء حصراً هو **şirket merkezinin bulunacağı yerdeki asliye ticaret mahkemesi**، وليس المؤسسين ولا السجل التجاري.',
      },
      {
        termTr: 'Noter Onayı ve Ön Şirketin Hukuki Niteliği',
        termAr: 'تصديق الكاتب بالعدل والطبيعة القانونية للشركة قيد التأسيس',
        tr: 'Şirket ticaret siciline kurucu tescille birlikte tüzel kişilik kazanır. Ön şirket halinde kurucular arasında anonim şirketin kendine has hükümleri uygulanır; henüz tüzel kişilik kazanılmadığından üçüncü kişilere karşı adi ortaklık hükümleri uygulanır ve kurucuların müteselsil sorumluluğu ortaya çıkar.',
        ar: 'تكتسب الشركة الشخصية الاعتبارية بالقيد التأسيسي في السجل التجاري. وفي مرحلة الشركة قيد التأسيس تُطبَّق بين المؤسسين أحكام شركة المساهمة الخاصة بها، أما تجاه الغير فتُطبَّق أحكام الشركة البسيطة وتنشأ المسؤولية التضامنية للمؤسسين.',
        legal: 'معادلة **Ön Şirket** الذهبية: القيد **kurucu** (منشئ) ← قبله في الداخل **Anonim Şirket hükümleri**، وفي الخارج **Adi Ortaklık hükümleri + Müteselsil sorumluluk**.',
      },
    ],
  },

  // ───────────────────────── f5-t9 ─────────────────────────
  {
    topicId: 'f5-t9',
    items: [
      {
        termTr: 'Nakdi Pay Bedelleri ve Agio (Çıkarma Primi) Ödemesi (TTK md. 344/1, 345)',
        termAr: 'أداء قيمة الأسهم النقدية وعلاوة الإصدار والحساب المصرفي الخاص',
        tr: 'Nakden taahhüt edilen payların itibarî değerlerinin en az %25’i tescilden önce, gerisi 24 ay içinde ödenir; çıkarma primlerinin (agio) tamamı tescilden önce ödenir (md. 344, f. 1). Ödemeler bankada özel hesaba yatırılır ve banka mektubu ile ispatlanır. Noter onayından itibaren 3 ay içinde tüzel kişilik kazanılmazsa bedeller sahiplerine geri verilir (md. 345).',
        ar: 'يُدفع ما لا يقل عن 25% من القيمة الاسمية للأسهم النقدية قبل القيد والباقي خلال 24 شهراً، بينما تُدفع علاوات الإصدار (agio) بالكامل قبل القيد. وتُودع المبالغ في حساب مصرفي خاص وتُثبت بخطاب مصرفي، فإذا لم تكتسب الشركة الشخصية الاعتبارية خلال 3 أشهر من تصديق النوتر رُدّت المبالغ لأصحابها.',
        legal: 'انتبه لثلاث نقاط دقيقة: 1) **Agio = 100% قبل القيد** [[TTK md. 344, f. 1]]؛ 2) الإثبات بـ **Banka mektubu**؛ 3) استرداد الأموال إذا لم تكتسب الشخصية الاعتبارية خلال **3 أشهر** من تصديق النوتر [[TTK md. 345]].',
      },
      {
        termTr: 'Gümrük ve Ticaret Bakanlığı İzni (TTK md. 333)',
        termAr: 'إذن وزارة الجمارك والتجارة للشركات المحددة ببلاغ',
        tr: 'Gümrük ve Ticaret Bakanlığının hazırlayacağı tebliğle faaliyet alanları belirlenip ilan edilecek anonim şirketler Bakanlığın izni ile kurulur; bunların esas sözleşme değişiklikleri de izne tabidir ve inceleme yalnızca kanunun emredici hükümlerine aykırılıkla sınırlıdır (TTK md. 333).',
        ar: 'شركات المساهمة التي تُحدد مجالات نشاطها ببلاغ من وزارة الجمارك والتجارة تُؤسس بإذن الوزارة، وتخضع تعديلات نظامها الأساسي للإذن نفسه، ويقتصر فحص الوزارة على مدى مخالفة الأحكام الآمرة في القانون فقط.',
        legal: 'إذن الوزارة ليس عاماً لكل المساهمات بل للشركات المحددة ببلاغ، ورقابة الوزارة هي **رقابة مشروعية آمرة فقط** لا رقابة ملاءمة [[TTK md. 333]].',
      },
      {
        termTr: 'Ticaret Siciline Tescil ve TTSG’de İlan Süresi (TTK md. 354/1, 335/1)',
        termAr: 'قيد عقد الشركة في السجل التجاري وإعلانه خلال 30 يوماً',
        tr: 'Şirket sözleşmesinin tamamı, Bakanlık izniyle kurulacaklarda izin alınmasını, diğer şirketlerde md. 335, f. 1’e göre noter onayını izleyen otuz gün içinde şirket merkezinin bulunduğu yer ticaret siciline tescil ve TTSG’de ilan olunur (TTK md. 354, f. 1). Tescil talebini kurucular yöneltir.',
        ar: 'يُقيد كامل عقد الشركة في السجل التجاري لمقرها ويُعلن في جريدة السجل التجاري خلال 30 يوماً تلي الحصول على الإذن في الشركات الخاضعة للإذن، وتلي تصديق النوتر في الشركات الأخرى. ويوجّه المؤسسون طلب القيد.',
        legal: 'ميعاد طلب القيد والإعلان هو **30 يوماً** (من الإذن الوزاري إن وجد، وإلا فمن تصديق النوتر) [[TTK md. 354, f. 1]].',
      },
      {
        termTr: 'Kuruluşta Halka Arz Taahhüdü İle Halka Açılma',
        termAr: 'الانفتاح على الجمهور عبر التعهد بالطرح العام عند التأسيس',
        tr: 'Kurucular sermayenin tamamını taahhüt ederler ancak kuruluş işlemleri tamamlandıktan belli bir süre sonra halka arz gerçekleşir. Halka arz edilmesi düşünülen nakit karşılığı payların md. 344’e göre peşin tutarı bankaya yatırılmaz; bedellerin tamamı satış süresinin sonunda halktan elde edilecek satış hasılatından ödenir ve süreç SPK gözetim ve denetiminde yürür.',
        ar: 'يتعهد المؤسسون بكامل رأس المال ولكن يتم الطرح للجمهور بعد إتمام التأسيس بفترة. ولا يُودع في البنك المبلغ المعجّل (25%) عن الأسهم النقدية المزمع طرحها للجمهور، بل تُسدد قيمتها كاملة في نهاية مدة البيع من حصيلة البيع للجمهور تحت إشراف ورقابة هيئة سوق المال.',
        legal: 'استثناء جوهري على المادة 344: الأسهم المتعهد بطرحها للجمهور عند التأسيس **معفاة من إيداع الـ 25% مقدماً في البنك** وتُسدد من حصيلة البيع للجمهور تحت رقابة **SPK**.',
      },
    ],
  },

  // ───────────────────────── f5-t10 ─────────────────────────
  {
    topicId: 'f5-t10',
    items: [
      {
        termTr: 'Kuruluştan Doğan Sorumluluk Nedenleri (TTK md. 549, 550, 551)',
        termAr: 'الأسباب الثلاثة للمسؤولية الناشئة عن التأسيس',
        tr: 'Anonim şirketin kuruluşundan doğan sorumluluk nedenleri: Belgelerin doğru olmaması (md. 549), esas sermaye hakkında yanlış beyanlarda bulunulması (md. 550) ve nitelikli kuruluşta değer biçilmesinde hile yapılmasıdır (md. 551). Ortaya çıkan yaptırım tazminattır.',
        ar: 'أسباب المسؤولية الناشئة عن تأسيس شركة المساهمة هي: عدم صحة الوثائق (م 549)، تقديم بيانات خاطئة عن رأس المال الأساسي (م 550)، والغش في تقدير القيمة في التأسيس الموصوف (م 551). والجزاء المترتب هو التعويض.',
        legal: 'احفظ الثلاثية المتتابعة بأرقام موادها: **md. 549** (الوثائق) — **md. 550** (بيانات رأس المال) — **md. 551** (الغش في التقييم)، وجزاؤها المدني **Tazminat**.',
      },
      {
        termTr: 'Dava Hakkına Sahip Olanlar ve Yetkili Mahkeme (TTK md. 553/1, 555/1)',
        termAr: 'أصحاب الحق في رفع دعوى المسؤولية والمحكمة المختصة',
        tr: 'Dava hakkına sahip olan şirkettir. Doğrudan zarar gören ortakların ve şirket alacaklılarının da dava açma imkanı vardır (md. 553, f. 1). Şirketin zararı ortaya çıkan hallerde ortaklardan birinin de tazminat şirkete verilmek üzere dava açmasına izin verilmektedir (TTK md. 555, f. 1). Yetkili mahkeme şirket merkezinin bulunduğu yerdeki ticaret mahkemesidir.',
        ar: 'صاحب الحق في الدعوى هو الشركة، كما يملك الشركاء والدائنون المتضررون مباشرة رفع الدعوى. وعند تضرر الشركة، يُسمح لأي شريك برفع الدعوى على أن يُؤدى التعويض إلى الشركة. والمحكمة المختصة هي المحكمة التجارية في مكان مركز الشركة.',
        legal: 'دقق في [[TTK md. 555, f. 1]]: عند الضرر اللاحق بالشركة (الضرر غير المباشر)، يرفع الشريك الدعوى **ولكن يُحكم بالتعويض للشركة لا لجيبه الخاص**!',
      },
      {
        termTr: 'Kuruluş Sorumluluğunda Zamanaşımı (TTK md. 560, f. 1)',
        termAr: 'تقادم دعوى المسؤولية الناشئة عن التأسيس',
        tr: 'Tazminat isteme hakkı, davacının zararı ve sorumluyu öğrendiği tarihten itibaren iki ve her hâlde zararı doğuran fiilin meydana geldiği günden itibaren beş yıl geçmekle zamanaşımına uğrar. Fiil cezayı gerektirip TCK’ya göre daha uzun dava zamanaşımına tabi ise tazminat davasına da bu zamanaşımı uygulanır (TTK md. 560, f. 1).',
        ar: 'يتقادم حق المطالبة بالتعويض بمضي سنتين من تاريخ علم المدعي بالضرر والمسؤول، وفي جميع الأحوال بمضي خمس سنوات من يوم وقوع الفعل المسبب للضرر. فإذا كان الفعل معاقباً عليه ويخضع في قانون العقوبات التركي لتقادم أطول، طُبِّق هذا التقادم الأطول على دعوى التعويض أيضاً.',
        legal: 'قاعدة التقادم الثلاثية في [[TTK md. 560, f. 1]]: **2 سنة** (من العلم بالضرر والمسؤول) — **5 سنوات** (من تاريخ الفعل) — **Uzamış ceza zamanaşımı** (التقادم الجنائي الأطول في **TCK**).',
      },
    ],
  },
];
