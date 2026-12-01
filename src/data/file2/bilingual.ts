import type { BilingualSection } from '../types';

// STAGE 2 – الشرح المدمج (Türkçe + العربية) · File 2 (Slayt 11)
export const file2Bilingual: BilingualSection[] = [
  {
    topicId: 'f2-t1',
    items: [
      {
        termTr: 'Ticaret Şirketi Kavramı ve Türleri',
        termAr: 'مفهوم الشركة التجارية وأنواعها',
        tr: 'TTK’nun ikinci kitabında düzenlenen şirket tiplerine ticaret şirketleri denir; TTK md. 124, f. 1’e göre bunlar kollektif, komandit, anonim, limited ve kooperatif şirketidir.',
        ar: 'تُسمى أنواع الشركات المنظمة في الكتاب الثاني من قانون التجارة التركي «الشركات التجارية»، وهي: شركة التضامن، شركة التوصية، شركة المساهمة، الشركة المحدودة، والجمعية التعاونية.',
        legal: 'التعداد حصري (**numerus clausus**): لا يمكن للأفراد ابتكار شركة تجارية سادسة خارج هذه الأنواع الخمسة.',
      },
      {
        termTr: 'Şahıs ve Sermaye Ticaret Şirketleri',
        termAr: 'تصنيف الشركات التجارية إلى أشخاص وأموال',
        tr: 'Ticaret şirketlerinden kollektif ve (adi) komandit şirket şahıs şirketi; anonim, limited ve sermayesi paylara bölünmüş komandit (paylı komandit) şirket sermaye şirketi olarak nitelendirilirler (TTK md. 124, f. 2).',
        ar: 'تُصنَّف شركة التضامن وشركة التوصية العادية كشركتَي أشخاص، بينما تُصنَّف شركة المساهمة والشركة المحدودة وشركة التوصية المقسم رأس مالها إلى أسهم كشركات أموال.',
        legal: 'هذا التصنيف سيكون المفتاح لفهم قواعد الاندماج والانقسام وتحويل النوع ونِصاب التصويت في بقية الملف.',
      },
    ],
  },
  {
    topicId: 'f2-t2',
    items: [
      {
        termTr: 'Uygulanacak Mevzuat Hükümleri Sırası (TTK md. 126)',
        termAr: 'تدرّج الأحكام المطبقة على الشركات التجارية',
        tr: 'TTK md. 126’ya göre sırasıyla: (1) Emredici kanun hükümleri, (2) Şirket sözleşmesi hükümleri, (3) Her bir ticaret şirketi tipine ilişkin özel hükümler, (4) TMK tüzel kişi hükümleri, (5) TBK adi şirket hükümleri, (6) TTK diğer hükümleri, (7) Ticari örf ve adet, (8) TMK genel hükümleri uygulanır.',
        ar: 'تطبَّق على الشركات التجارية بالترتيب الثماني: (1) النصوص القانونية الآمرة، (2) أحكام عقد الشركة، (3) النصوص الخاصة بكل نوع شركة، (4) أحكام الأشخاص الاعتبارية في القانون المدني، (5) أحكام الشركة البسيطة في قانون الالتزامات، (6) سائر أحكام قانون التجارة، (7) العرف والعادة التجارية، (8) الأحكام العامة للقانون المدني.',
        legal: 'نقطتان حاسمتان للامتحان: المرتبة (4) **TMK tüzel kişi** تسبق المرتبة (5) **TBK adi şirket**، والمرتبة (5) تسبق باقي أحكام **TTK** المتعلقة بالأعمال التجارية العامة (6)!',
      },
    ],
  },
  {
    topicId: 'f2-t3',
    items: [
      {
        termTr: 'Tüzel Kişiliğin Kazanılması ve Ön Ortaklık',
        termAr: 'اكتساب الشخصية الاعتبارية والشركة قيد التأسيس',
        tr: 'Ticaret şirketleri tüzel kişiliğe sahiptir (TTK md. 125, f. 1): yazılı sözleşme, noter onayı ve ticaret siciline tescil (ve TTSG’de ilan) aşamalarıyla kazanılır. Yalnızca anonim ve limited şirketlerde imza ile tescil arasında ön ortaklık aşaması vardır.',
        ar: 'تتمتع الشركات التجارية بالشخصية الاعتبارية وتكتسبها بثلاث مراحل: عقد مكتوب، وتصديق لدى الكاتب بالعدل، والقيد في السجل التجاري والإعلان؛ وفي المساهمة والمحدودة فقط تقوم مرحلة «شركة قيد التأسيس» بين التوقيع والقيد.',
        legal: 'تخضع **Ön Ortaklık** في العلاقة الداخلية لأحكام الشركة المراد تأسيسها، وفي العلاقة الخارجية لأحكام **Adi Ortaklık**.',
      },
      {
        termTr: 'Hak Ehliyeti ve Fiil Ehliyeti',
        termAr: 'أهلية الوجوب وأهلية الأداء للشركة التجارية',
        tr: 'Hak ehliyeti şirketin tescili ile kazanılır (TTK md. 125). Fiil ehliyeti ise TMK’nın 49. maddesi gereğince kanuna ve kuruluş belgelerine göre gerekli organlara sahip olmakla kazanılır.',
        ar: 'تُكتسب أهلية الوجوب بقيد الشركة في السجل التجاري، بينما تُكتسب أهلية الأداء بامتلاك الأجهزة اللازمة وفقاً للقانون ووثائق التأسيس بموجب المادة 49 من القانون المدني.',
        legal: 'الأجهزة (**Organlar**) تُلزِم الشخص الاعتباري بتصرفاتها القانونية وبسائر أفعالها.',
      },
    ],
  },
  {
    topicId: 'f2-t4',
    items: [
      {
        termTr: 'Nakdi Sermaye Unsurları',
        termAr: 'مفردات رأس المال النقدي',
        tr: 'Nakdi sermaye; para (TL veya döviz), alacaklar (senetli veya senetsiz) ve kıymetli evraktan (çek, bono, tahvil vs.) oluşur.',
        ar: 'يتكون رأس المال النقدي من النقود (بالليرة التركية أو العملة الأجنبية)، والديون/الحقوق الشخصية (بسند أو بدون سند)، والأوراق المالية والتجارية كالشيك والسند لأمر والسندات.',
        legal: 'انتبه في الامتحان: **Alacaklar** و**Kıymetli Evrak** مصنفة في الشريحة ضمن **Nakdi Sermaye** لا العيني!',
      },
      {
        termTr: 'Ayni Sermaye Unsurları',
        termAr: 'مفردات رأس المال العيني',
        tr: 'Ayni sermaye; taşınırlar, taşınmazlar, fikri mülkiyet hakları, intifa gibi faydalanma ve kullanma hakları, sermaye payları, haklı olarak kullanılan devredilebilir elektronik ortamlar/alanlar/adlar, maden ruhsatnameleri ve devrolunabilen nakden değerlendirilebilen her türlü değerdir.',
        ar: 'يشمل رأس المال العيني المنقولات والعقارات وحقوق الملكية الفكرية وحقوق الانتفاع والاستعمال وحصص الشركات والبيئات والنطاقات الإلكترونية القابلة للنقل ورخص التعدين وكل قيمة قابلة للنقل والتقويم بالنقود.',
        legal: 'المعيار الجامع للحصة العينية في آخر البند: **devrolunabilen ve nakden değerlendirilebilen her türlü değer**.',
      },
      {
        termTr: 'Emek Sermayesi Unsurları',
        termAr: 'مفردات حصة العمل',
        tr: 'Emek sermayesi; kişisel çalışma, ticari itibar, teknik bilgi, müşteri çevresi ve iş tecrübesinden oluşur.',
        ar: 'تتكون حصة العمل من العمل الشخصي، والسمعة التجارية، والمعرفة الفنية، ودائرة العملاء، والخبرة العملية.',
        legal: 'هذه العناصر الخمسة تقبل في شركات الأشخاص ولدى الشريك المتضامن، وتمتنع في شركات الأموال.',
      },
    ],
  },
  {
    topicId: 'f2-t5',
    items: [
      {
        termTr: 'Sermaye Koyma Borcu ve Temerrüt',
        termAr: 'التزام تقديم الحصة والخلل في تنفيذه',
        tr: 'Aksi kararlaştırılmamışsa sermaye olarak konan ayınların mülkiyeti şirkete ait ve haklar şirkete devredilmiş olur. Şirket borcun ifasını ve gecikme zararının tazminini isteyebilir; tazminat istemi için ihtar şarttır. Şahıs şirketlerinde bu davayı ortaklar da açabilir.',
        ar: 'ما لم يُتفق على خلافه تنتقل ملكية الأعيان والحقوق المقدمة كحصة إلى الشركة؛ وللشركة المطالبة بالتنفيذ وبالتعويض عن ضرر التأخير بشرط توجيه إنذار (**İhtar**)، وفي شركات الأشخاص يجوز للشركاء أيضاً رفع هذه الدعوى.',
        legal: 'احفظ تفصيلتَين مهمتين وردتا في الملف الثاني: (1) **Tazminat istemi için ihtar şarttır**؛ (2) في **Şahıs Şirketleri** يملك الشركاء أنفسهم حق مقاضاة الشريك المتأخر.',
      },
      {
        termTr: 'Alacağın Sermaye Olarak Getirilmesinde Sorumluluk',
        termAr: 'أحكام تقديم الدَّين كحصة في رأس المال',
        tr: 'Alacaklarını devreden ortak, alacak şirketçe tahsil edilmedikçe borcundan kurtulmaz; vadesi gelmemiş alacak vade gününden, muaccel alacak sözleşme tarihinden itibaren bir ay içinde tahsil edilmelidir. Anonim ve limited şirketlerde vadesi gelmemiş alacak sermaye olarak getirilemez (TTK md. 342; 581).',
        ar: 'لا تبرأ ذمة الشريك المحيل لدَين إلا بتحصيله فعلاً من قِبل الشركة (خلال شهر من تاريخ العقد للدين الحالّ، أو من يوم الاستحقاق لغير الحالّ)، وإلا التزم بفوائد التأخير مع عدم الإخلال بحق الشركة في التعويض؛ ويمتنع تقديم دين غير حالّ في المساهمة والمحدودة.',
        legal: 'بمجرد انقضاء الشهر دون تحصيل لأي سبب كان، تستحق **temerrüt faizi** عن الأيام التالية.',
      },
    ],
  },
  {
    topicId: 'f2-t6',
    items: [
      {
        termTr: 'Birleşme Kavramı ve Külli Halefiyet',
        termAr: 'مفهوم الاندماج والخلافة العامة بلا تصفية',
        tr: 'TTK md. 136 vd. göre birleşme, malvarlıkları tasfiye edilmeksizin birden fazla ticaret şirketinin birleşmesi ve ortakların değiştirme ölçüsüne göre pay almalarıdır; malvarlığı külli halefiyet yoluyla kendiliğinden geçer (tasfiyesiz sona erme).',
        ar: 'الاندماج هو اتحاد شركتين تجاريتين أو أكثر دون تصفية أموالها وحصول الشركاء على حصص وفق مقياس استبدال؛ وتنتقل الذمة المالية كوحدة واحدة بطريق الخلافة العامة تلقائياً، فهو انقضاء بلا تصفية.',
        legal: 'تستمر صفة الشركاء تلقائياً في الشركة الدامجة دون انقطاع (**ortaklıkları sona ermeden devralan şirkette sürer**).',
      },
      {
        termTr: 'Birleşme Türleri: Yeni Kuruluş ve Katılma (İltihak)',
        termAr: 'نوعا الاندماج: التأسيس الجديد والضم',
        tr: 'Yeni kuruluşta birleşen şirketler kapatılır ve malvarlıkları yeni kurulan şirkete geçer (TTK md. 136/1-a). Katılma (iltihak) yönteminde devralan şirket varlığını sürdürür, devrolunan şirketlerin tüzel kişilikleri sona erer.',
        ar: 'في طريقة التأسيس الجديد تُغلَق جميع الشركات المندمجة وتنتقل أموالها لشركة جديدة؛ وفي طريقة الضم (الالتحاق) تبقى الشركة الدامجة قائمة وتنتهي الشخصية الاعتبارية للشركات المندمجة المنقولة.',
        legal: 'في الحالتين لا توجد تصفية (**tasfiye yok**) للشركات المنقولة.',
      },
      {
        termTr: 'Birbirleriyle Birleşecek Şirketler (TTK md. 137)',
        termAr: 'الشركات التي يجوز اندماجها معاً',
        tr: 'Her tür şirket birbiriyle birleşebilir; ancak şahıs şirketleri bir sermaye şirketi ile birleşiyorlarsa yeni şirketin sermaye şirketi olması zorunludur. Bir sermaye şirketi birleşerek dahi olsa şahıs şirketine döndürülemez.',
        ar: 'يجوز اندماج كافة أنواع الشركات ببعضها، غير أنه إذا اندمجت شركة أشخاص مع شركة أموال وجب حتماً أن تكون الشركة الناتجة شركة أموال؛ فلا يمكن أبداً تحويل شركة أموال إلى شركة أشخاص ولو بالاندماج.',
        legal: 'قاعدة آمرة مطلقة تحمي الضمان العام لدائني شركة الأموال.',
      },
    ],
  },
  {
    topicId: 'f2-t7',
    items: [
      {
        termTr: 'Birleşme Sözleşmesi, Ara Bilanço ve Rapor',
        termAr: 'عقد الاندماج والميزانية المرحلية والتقرير',
        tr: 'Yazılı birleşme sözleşmesi yönetim organlarınca imzalanır (TTK md. 145, 146). Sözleşme tarihi ile bilanço günü arasında altı aydan fazla zaman geçmişse veya malvarlığında önemli değişiklik olmuşsa ara bilanço çıkarılır (TTK md. 144, f. 1). Yönetim organları ayrı ayrı veya birlikte birleşme raporu hazırlar (TTK md. 147, f. 1).',
        ar: 'يبرم عقد اندماج مكتوب توقعه أجهزة الإدارة؛ وإذا مضى أكثر من ستة أشهر بين تاريخ العقد ويوم الميزانية أو طرأ تغير جوهري في الذمة المالية وجب إعداد ميزانية مرحلية، كما تعد أجهزة الإدارة تقريراً عن الاندماج منفردة أو مجتمعة.',
        legal: 'احفظ مدة الميزانية المرحلية (**Ara Bilanço**): مرور أكثر من **6 أشهر (altı ay)** أو حدوث تغير مهم في الأموال.',
      },
      {
        termTr: 'Genel Kurul Onayı, Çıkma Akçesi ve Tescil',
        termAr: 'موافقة الجمعية العامة ومقابل الخروج والقيد',
        tr: 'Sermaye şirketlerinde dörtte üç oran, şahıs şirketlerinde oy birliği esastır; yüzde doksan oya sahip çoğunluk yüzde onluk azınlığın (çıkma akçesi ile) çıkartılmasını sağlayabilir. Birleşme ticaret siciline tescil ile geçerlilik kazanır (md. 153, f. 1) ve TTSG’de ilan olunur (md. 154, f. 1).',
        ar: 'الأصل في شركات الأموال أغلبية ثلاثة أرباع وفي شركات الأشخاص الإجماع، وتملك أغلبية 90% إخراج أقلية الـ 10% مقابل بدل الخروج؛ ويكتسب الاندماج صحته بالقيد في السجل التجاري ويُعلن في جريدة السجل التجاري.',
        legal: 'الاندماج ينتج أثره القانوني لحظة **Tescil** (القيد) [[md. 153/1]]، أما **İlan** (الإعلان) [[md. 154/1]] فيرتبط ببدء بعض المواعيد كالتقادم والدعاوى.',
      },
    ],
  },
  {
    topicId: 'f2-t8',
    items: [
      {
        termTr: 'Aktif ve Pasifin Geçmesi ve Alacaklıların Teminat Talebi',
        termAr: 'انتقال الأصول والخصوم وطلب الدائنين للتأمين',
        tr: 'Tescil ile devrolunan şirket infisah eder (md. 152, f. 3) ve tüm aktif-pasifi kendiliğinden devralana geçer (md. 153, f. 1). Alacaklılar birleşmenin geçerlilik kazanmasından itibaren üç ay içinde talepte bulunurlarsa devralan şirket alacaklarını teminat altına alır (TTK md. 157, f. 1).',
        ar: 'ينحل كيان الشركة المنقولة بالقيد وتنتقل كافة أصولها وخصومها تلقائياً للشركة الدامجة؛ وإذا طالب الدائنون خلال ثلاثة أشهر من نفاذ الاندماج وجب على الشركة الدامجة تأمين ديونهم.',
        legal: 'انتبه لنقطة بدء مدة الـ **3 أشهر (üç ay)**: تبدأ من تاريخ اكتساب الاندماج صحته القانونية (أي القيد).',
      },
      {
        termTr: 'Ortakların Kişisel Sorumluluğu, Zamanaşımı ve İş Sözleşmeleri',
        termAr: 'استمرار المسؤولية الشخصية والتقادم وعقود العمل',
        tr: 'İlandan önce doğmuş borçlardan ortakların kişisel sorumluluğu devam eder (TTK md. 158, f. 1) ve ilandan itibaren üç yılda zamanaşımına uğrar (sonra muaccel olursa muacceliyetten başlar). Hizmet sözleşmeleri işçi itiraz etmezse devralana geçer; itiraz ederse kanuni işten çıkarma süresi sonunda biter.',
        ar: 'تستمر المسؤولية الشخصية للشركاء عن الديون الناشئة قبل الإعلان وتتقادم بمضي ثلاث سنوات من الإعلان (أو من الاستحقاق إن حلّ لاحقاً)؛ وتنتقل عقود العمل للشركة الدامجة ما لم يعترض العامل فينتهي العقد بنهاية مهلة الإخطار القانونية.',
        legal: 'فرق جوهري بين المواعيد: تأمين الدائنين = **3 أشهر** من القيد؛ تقادم مسؤولية الشركاء = **3 سنوات** من الإعلان (أو الاستحقاق اللاحق).',
      },
    ],
  },
  {
    topicId: 'f2-t9',
    items: [
      {
        termTr: 'Bölünebilecek Şirketler',
        termAr: 'الشركات القابلة للانقسام',
        tr: 'Sermaye şirketleri ve kooperatifler, sermaye şirketlerine ve kooperatiflere bölünebilirler; şahıs şirketlerinin bölünmeleri veya sermaye şirketinin bölünerek şahıs şirketi halini alması mümkün değildir (TTK md. 159).',
        ar: 'يجوز لشركات الأموال والتعاونيات أن تنقسم إلى شركات أموال وتعاونيات؛ أما شركات الأشخاص فلا يجوز انقسامها مطلقاً، ولا يجوز أن تنقسم شركة أموال لتصبح شركة أشخاص.',
        legal: 'مقارنة ذهنية: **Şahıs şirketleri** تندمج وتغيّر نوعها، لكنها **لا تنقسم أبداً**!',
      },
      {
        termTr: 'Tam Bölünme ve Kısmi Bölünme',
        termAr: 'الانقسام الكلي والانقسام الجزئي',
        tr: 'Tam bölünmede tüm malvarlığı bölümlere ayrılıp devrolunur, şirket sona erer ve unvanı silinir (md. 159, f. 2). Kısmi bölünmede bir veya birkaç bölüm devrolunur; payları ortaklar iktisap eder veya bölünen şirket iktisap ederek yavru şirketini oluşturur (md. 159, f. 3).',
        ar: 'في الانقسام الكلي تُقسَّم كل الأموال وتُنقل فتنقضي الشركة ويُشطب عنوانها؛ وفي الانقسام الجزئي يُنقل جزء أو أكثر فتبقى الشركة، ويحصل الشركاء على الحصص أو تحصل عليها الشركة المنقسمة نفسها مُنشئةً شركة تابعة (**Yavru Şirket**).',
        legal: 'تكوين **Yavru Şirket** يرتبط حصراً بـ**Kısmi Bölünme** لأن الشركة الأم تبقى قائمة لتتملّك الأسهم.',
      },
    ],
  },
  {
    topicId: 'f2-t10',
    items: [
      {
        termTr: 'Bölünme Sözleşmesi vs. Bölünme Planı',
        termAr: 'عقد الانقسام مقابل خطة الانقسام',
        tr: 'Malvarlığı bölümleri var olan şirketlere devredilecekse bölünme sözleşmesi yapılır; yeni kurulacak şirketlere devredilecekse bölünme planı düzenlenir ve yeni şirketin sözleşmesi eklenir (md. 166; md. 169, f. 3).',
        ar: 'إذا نُقلت أجزاء الذمة لشركات قائمة يُبرم «عقد انقسام»، وإذا نُقلت لشركات ستؤسَّس حديثاً تُعدّ «خطة انقسام» ويُلحق بها عقد الشركة الجديدة؛ وكلاهما كتابي ويخضع لموافقة الجمعية العامة.',
        legal: 'ثنائية امتحانية مفضلة للأساتذة: **Var olan şirket → Bölünme Sözleşmesi** | **Yeni kurulacak şirket → Bölünme Planı**.',
      },
      {
        termTr: 'Tahsis Edilmeyen Borçlar ve Tescil Öncesi Teminat',
        termAr: 'الديون غير المخصصة وتأمين الدائنين قبل القرار',
        tr: 'Tam bölünmeye katılan şirketler herhangi bir şirkete tahsis edilmeyen borçlardan müteselsilen sorumludurlar (md. 168, f. 3). Alacaklıların teminatı sağlandıktan sonra genel kurula sunulur (md. 173/1) ve bölünme tescille geçerlilik kazanır (md. 179, f. 4).',
        ar: 'تُسأل الشركات المشاركة في الانقسام الكلي بالتضامن عن الديون غير المخصصة لأي شركة؛ ويُعرض الانقسام على الجمعية العامة بعد توفير تأمين الدائنين، ويكتسب صحته بالقيد في السجل التجاري.',
        legal: 'لاحظ الفرق الزمني الدقيق: في **الاندماج** يطلب الدائن التأمين خلال 3 أشهر **بعد** القيد، أما في **الانقسام** فيوفَّر التأمين **قبل** عرض الأمر على الجمعية العامة [[md. 173. 1]]!',
      },
    ],
  },
  {
    topicId: 'f2-t11',
    items: [
      {
        termTr: 'Tür Değiştirme ve Tek Tüzel Kişi İlkesi',
        termAr: 'تحويل النوع ومبدأ وحدة الشخص الاعتباري',
        tr: 'TTK md. 180 vd. göre tür değiştirme, şirketin tasfiye edilmeksizin ekonomik varlığını ve devamlılığını koruyarak diğer bir türe dönüşmesidir; yeni tür eski tüzel kişiliğin devamıdır, tek tüzel kişi vardır ve malvarlığının devri söz konusu olmaz.',
        ar: 'تحويل النوع هو تحوُّل الشركة إلى نوع آخر دون تصفية مع الحفاظ على كيانها الاقتصادي واستمراريتها؛ فالنوع الجديد استمرار للشخصية الاعتبارية القديمة، والشخص الاعتباري واحد فلا يوجد نقل للأموال.',
        legal: 'هنا لا توجد خلافة عامة بين شخصين (كما في الاندماج والانقسام)، لأن الشخص الاعتباري واحد لم يتغير!',
      },
      {
        termTr: 'Tür Değiştirebilecek Şirketler ve Kollektif-Komandit Dönüşümü',
        termAr: 'الشركات الجائز تحوّلها وتحول التضامن والتوصية',
        tr: 'Şahıs şirketleri sermaye şirketine dönüşebilir fakat sermaye şirketleri şahıs şirketine dönüşemez. Kollektif şirket komanditer girmesi veya bir ortağın komanditer olmasıyla komandite; komandit şirket ise tüm komanditerlerin çıkması veya komandite olmasıyla kollektife dönüşebilir (TTK md. 182).',
        ar: 'يجوز لشركات الأشخاص التحول إلى شركات أموال ويمتنع العكس؛ وتتحول التضامن إلى توصية بدخول موصٍ أو صيرورة شريك موصياً، وتتحول التوصية إلى تضامن بخروج كل الموصين أو صيرورتهم متضامنين.',
        legal: 'انتبه لكلمة **tüm** (جميع) في الفقرة الثانية من المادة 182: بقاء شريك موصٍ واحد يمنع تحول التوصية إلى تضامن.',
      },
    ],
  },
  {
    topicId: 'f2-t12',
    items: [
      {
        termTr: 'Tür Değiştirme Planı, Rapor, Nisap ve Tescil',
        termAr: 'خطة التحويل والتقرير والنصاب والقيد',
        tr: 'Yönetim organı yazılı tür değiştirme planı (önceki/sonraki unvan ve merkez, yeni sözleşme, yeni payların sayısı/cinsi/tutarı - md. 185) ve yazılı rapor (md. 186, f. 1) hazırlar. Genel kural sermaye şirketlerinde dörtte üç, şahıs şirketlerinde oy birliğidir; tür değiştirme tescil ile geçerlilik kazanır (md. 189, f. 2).',
        ar: 'يعدّ جهاز الإدارة خطة تحويل مكتوبة (تضم العنوان القديم والجديد والمركز، العقد الجديد، وبيانات الحصص الجديدة) وتقريراً مكتوباً؛ والقاعدة العامة للنصاب ثلاثة أرباع في شركات الأموال والإجماع في شركات الأشخاص، ويصح التحويل بالقيد في السجل التجاري.',
        legal: 'في العمليات الثلاث جميعاً (**Birleşme, Bölünme, Tür Değiştirme**) النفاذ القانوني يتحقق دائماً بـ**Ticaret Siciline Tescil**.',
      },
    ],
  },
  {
    topicId: 'f2-t13',
    items: [
      {
        termTr: 'Denkleştirme Akçesi Davası',
        termAr: 'طلب تحديد مبلغ التعادل',
        tr: 'Her ortak, birleşme, bölünme veya tür değiştirme kararının TTSG’de ilanından itibaren iki ay içinde, katılan şirketlerden birinin merkezinin bulunduğu yerdeki asliye ticaret mahkemesinden uygun bir denkleştirme akçesinin belirlenmesini isteyebilir.',
        ar: 'لكل شريك خلال شهرين من إعلان قرار الاندماج أو الانقسام أو التحويل في جريدة السجل التجاري التركي أن يطلب من المحكمة التجارية الابتدائية بمقر إحدى الشركات المشاركة تحديد مبلغ تعادل مناسب.',
        legal: 'حق مفتوح لـ**Her ortak** (كل شريك) حتى لو صوّت بالموافقة، والمحكمة المختصة هي **Asliye Ticaret Mahkemesi** والمدة **2 ay**.',
      },
      {
        termTr: 'Kararların İptali (TTK md. 192, f. 1) ve Sorumluluk (md. 193, f. 1)',
        termAr: 'دعوى الإبطال والمسؤولية التقصيرية للمشاركين',
        tr: 'Karara olumlu oy vermemiş ve bunu tutanağa geçirmiş ortaklar, TTSG’de ilandan (ilan gerekmiyorsa tescilden) itibaren iki ay içinde iptal davası açabilirler (TTK md. 192, f. 1). İşlemlere katılmış bütün kişiler kusurları ile verdikleri zararlardan sorumludurlar (md. 193, f. 1).',
        ar: 'للشركاء الذين لم يصوتوا بالموافقة وأثبتوا ذلك في المحضر رفع دعوى إبطال خلال شهرين من الإعلان في الجريدة (أو من القيد إن لم يلزم الإعلان)؛ ويسأل كل من شارك في العمليات عن الأضرار التي أحدثها بخطئه تجاه الشركات والشركاء والدائنين.',
        legal: 'قارن بدقة: **Denkleştirme akçesi** = أي شريك (2 شهر) | **İptal davası** = شريك لم يوافق + أثبت اعتراضه بالمحضر (2 شهر) | **Sorumluluk** = قائمة على الخطأ (**Kusur**).',
      },
    ],
  },
];
