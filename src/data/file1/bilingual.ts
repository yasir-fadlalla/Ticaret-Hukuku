import type { BilingualSection } from '../types';

// STAGE 2 – الشرح المدمج (Türkçe + العربية) · File 1 (Slayt 10)
export const file1Bilingual: BilingualSection[] = [
  {
    topicId: 'f1-t1',
    items: [
      {
        termTr: 'Şirket (Ortaklık)',
        termAr: 'الشركة',
        tr: 'Şirketler, iktisadi yani kazanç paylaşma amacı ile kurulan kişi birlikleridir.',
        ar: 'الشركات هي اتحادات أشخاص تُنشأ لغرض اقتصادي، أي بهدف تحقيق الربح وتقاسمه.',
        legal: 'تبرز العبارة الطبيعة الاقتصادية للشركة (**kazanç paylaşma amacı**)، وهو الفيصل الذي سيميّزها عن الجمعيات والأوقاف.',
      },
      {
        termTr: 'Şirketin Tanımı',
        termAr: 'التعريف القانوني للشركة',
        tr: 'Şirket, iki ya da daha fazla kişinin emeklerini ve mallarını ortak bir amaca erişmek üzere birleştirmeyi üstlendikleri sözleşmedir.',
        ar: 'الشركة عقد يلتزم بمقتضاه شخصان أو أكثر بتوحيد جهودهم وأموالهم للوصول إلى غرض مشترك.',
        legal: 'كلمة **üstlendikleri** (يلتزمون) تدل على أن الالتزام بتقديم الحصة يكفي لقيام العقد حتى قبل التسليم الفعلي.',
      },
      {
        termTr: 'Şirketin Beş Unsuru',
        termAr: 'الأركان الخمسة للشركة',
        tr: 'Şirketin tanımında beş unsura yer verilir: kişi, sözleşme, sermaye, ortak amaç ve birlikte çaba (Affectio Societatis).',
        ar: 'يتضمن تعريف الشركة خمسة أركان: الأشخاص، العقد، رأس المال، الغرض المشترك، والعمل المشترك.',
        legal: 'سؤال كلاسيكي في الامتحان: تعداد الأركان الخمسة أو استخراج الركن الدخيل من بين الخيارات.',
      },
    ],
  },
  {
    topicId: 'f1-t2',
    items: [
      {
        termTr: 'Asgari Kurucu Sayısı (Kural)',
        termAr: 'الحد الأدنى لعدد الشركاء (الأصل)',
        tr: 'Şirketler kural olarak en az iki kişiden oluşur; adi şirket, kollektif veya (adi) komandit şirket asgari iki kişi ile kurulabilir (TBK md. 620; TTK md. 211, 304).',
        ar: 'تتكوّن الشركات كقاعدة عامة من شخصين على الأقل؛ وتؤسَّس الشركة البسيطة وشركة التضامن وشركة التوصية العادية بشخصين كحد أدنى.',
        legal: 'شركات الأشخاص الثلاث تشترك في الحد الأدنى: شريكان على الأقل ولا تجوز بشخص واحد.',
      },
      {
        termTr: 'Kooperatif ve Paylı Komandit Kurucu Sayısı',
        termAr: 'الحد الأدنى في التعاونية والتوصية بالأسهم',
        tr: 'Kooperatifin en az kurucu sayısı yedi (Koop. md. 2); sermayesi paylara bölünmüş komandit şirketinki ise beştir (TTK md. 568, f. 2).',
        ar: 'الحد الأدنى لعدد المؤسسين في الجمعية التعاونية سبعة، وفي شركة التوصية المقسم رأس مالها إلى أسهم خمسة.',
        legal: 'احفظ الرقمين بدقة: **Kooperatif = 7** و**Paylı Komandit = 5**؛ كثيراً ما يتم التبديل بينهما في أسئلة الاختيار.',
      },
      {
        termTr: 'Tek Kişili Şirket (Anonim ve Limited)',
        termAr: 'تأسيس الشركة بشخص واحد',
        tr: 'Anonim şirket veya limited şirketin bir kişiyle kurulabilmesine imkan tanınmıştır (TTK md. 338, f. 1; TTK md. 573, f. 1).',
        ar: 'أجاز المشرّع تأسيس شركة المساهمة أو الشركة المحدودة بشخص واحد فقط.',
        legal: 'هذا هو الاستثناء الوحيد نزولاً عن قاعدة التعدد: **Tek ortaklı A.Ş. ve Ltd. Şti.**',
      },
      {
        termTr: 'Ortak Üst Sınırı (Limited Şirket)',
        termAr: 'الحد الأقصى لعدد الشركاء',
        tr: 'Üst sınır sadece limited şirket bakımından öngörülmüştür; limited şirket en fazla elli (50) ortağa sahip olabilir (TTK md. 574, f. 1).',
        ar: 'لم يُفرَض حد أقصى للشركاء إلا في الشركة المحدودة، إذ لا يجوز أن يتجاوز عدد شركائها خمسين (50) شريكاً.',
        legal: 'انتبه لكلمة **sadece** (فقط): لا حد أقصى في المساهمة أو البسيطة أو التضامن.',
      },
    ],
  },
  {
    topicId: 'f1-t3',
    items: [
      {
        termTr: 'Değişim Sözleşmeleri vs. Birleşme Sözleşmeleri',
        termAr: 'عقود التبادل مقابل عقود الاتحاد',
        tr: 'Satım, kira gibi değişim sözleşmelerinde karşılıklı borç vardır; şirket sözleşmesinde ise iradeler birbirine zıt değil aynı yöndedir ve birleşme sözleşmeleri grubuna girer.',
        ar: 'في عقود التبادل كالبيع والإيجار توجد التزامات متقابلة، أما في عقد الشركة فالإرادات ليست متعارضة بل في اتجاه واحد، لذا يدخل ضمن مجموعة عقود الاتحاد.',
        legal: 'النتيجة القانونية المباشرة: مبادئ وقواعد عقود قانون الالتزامات (كالدفع بعدم التنفيذ) لا تُطبَّق مباشرةً على عقد الشركة.',
      },
      {
        termTr: 'Şirket Sözleşmesinde Şekil ve Asgari İçerik',
        termAr: 'شكل عقد الشركة ومحتواه الأدنى',
        tr: 'Şirket sözleşmesi adi şirket bakımından şekle bağlı değilken (md. 620 vd.) ticaret şirketleri yazılı şekle tabidir ve sözleşmenin asgari içeriği kanunda belirtilmiştir.',
        ar: 'بينما لا يخضع عقد الشركة البسيطة لشكل معين، تخضع الشركات التجارية للشكل الكتابي ويحدد القانون المحتوى الأدنى الإلزامي لعقدها.',
        legal: 'في **Adi Ortaklık** لا يوجد محتوى أدنى إلزامي (**asgari içerik yoktur**)، خلافاً للشركات التجارية [[TTK md. 212, 305/1, 335, 566/1, 575/1]].',
      },
    ],
  },
  {
    topicId: 'f1-t4',
    items: [
      {
        termTr: 'Sermaye Payı ve Sermaye Türleri',
        termAr: 'حصة رأس المال وأنواعها',
        tr: 'Her ortağın koymayı üstlendiği sermaye miktarına sermaye payı adı verilir; şirkete nakdi, ayni ve emek sermaye olarak getirilebilir.',
        ar: 'يُطلق اسم «حصة رأس المال» على المقدار الذي يلتزم كل شريك بتقديمه، ويجوز تقديم رأس المال نقداً أو عيناً أو عملاً.',
        legal: '**Nakdi** = نقود، ديون، أوراق تجارية/مالية؛ **Ayni** = منقولات، عقارات، حقوق ملكية فكرية وصناعية وبيئات إلكترونية قابلة للنقل؛ **Emek** = عمل شخصي، سمعة تجارية، خبرة فنية (**know-how**)، عملاء، خبرة عمل.',
      },
      {
        termTr: 'Emek ve Ticari İtibar Yasağı',
        termAr: 'حظر تقديم العمل والسمعة التجارية في شركات الأموال',
        tr: 'Anonim ve limited şirkete emek ve ticari itibar sermaye olarak getirilemez; zira emeğin değerini objektif olarak belirleyebilmek çok zordur ve bilançolaştırmak mümkün değildir.',
        ar: 'لا يجوز تقديم العمل الشخصي والسمعة التجارية كحصة في المساهمة والمحدودة؛ لصعوبة تقدير قيمة العمل موضوعياً واستحالة إدراجه الحقيقي في الميزانية.',
        legal: 'في المقابل تقبل **Adi** و**Kollektif** كل أنواع الحصص بما فيها العمل. وفي **Komandit**: الشريك **Komanditer** مثل المساهمة/المحدودة، والشريك **Komandite** مثل التضامن.',
      },
      {
        termTr: 'Kanuni Asgari Sermaye',
        termAr: 'الحد الأدنى القانوني لرأس المال',
        tr: 'Anonim şirketin kurulması için minimum 250.000 TL; limited şirketin kurulabilmesi için ise en az 50.000 TL getirilmelidir (TTK md. 332; md. 580, f. 1).',
        ar: 'يلزم لتأسيس شركة المساهمة تقديم 250.000 ليرة تركية كحد أدنى، ولتأسيس الشركة المحدودة 50.000 ليرة على الأقل.',
        legal: 'التزم بالأرقام الواردة في ملف المحاضرة (**250.000 TL** / **50.000 TL**) وقابليتها للزيادة بقرار **Bakanlar Kurulu**؛ أما **Kollektif** و**Adi Komandit** فيكفي مستوى يكوّن مشروعاً تجارياً.',
      },
    ],
  },
  {
    topicId: 'f1-t5',
    items: [
      {
        termTr: 'Kazanç Elde Etme ve Paylaşma Amacı',
        termAr: 'غرض تحقيق الربح وتقسيمه',
        tr: 'Şirketin kuruluş ve varlık gayesi kazanç elde edip bunu ortaklara dağıtmaktır; bu husus şirketi dernek ve vakıftan ayırır.',
        ar: 'غاية تأسيس الشركة ووجودها تحقيق الربح وتوزيعه على الشركاء، وهذا العنصر هو ما يميّز الشركة عن الجمعية والوقف.',
        legal: 'حتى لو مارست الجمعية أو الوقف نشاطاً يدرّ دخلاً، فإنها لا توزّعه على أعضائها كأرباح، بينما التوزيع على الشركاء ركن جوهري في الشركة.',
      },
      {
        termTr: 'Ticari İşletme İşletme Zorunluluğu',
        termAr: 'شرط تشغيل مشروع تجاري',
        tr: 'Kollektif ve komandit şirketlerde amaç bir ticari işletme işletmektir; dolayısıyla bir esnaf işletmesi işletmek amacıyla kurulamazlar. Anonim ve limited şirketler ise her türlü iktisadi amaçla kurulabilir.',
        ar: 'الغرض في شركتَي التضامن والتوصية هو تشغيل مشروع تجاري، فلا يجوز تأسيسهما لتشغيل مشروع حرفي صغير؛ أما المساهمة والمحدودة فتؤسسان لأي غرض اقتصادي.',
        legal: 'تمييز مهم جداً للامتحان بين **Esnaf İşletmesi** (لا يصلح للتضامن والتوصية) و**Her türlü iktisadi amaç** (في المساهمة والمحدودة).',
      },
    ],
  },
  {
    topicId: 'f1-t6',
    items: [
      {
        termTr: 'Affectio Societatis (Birlikte Çaba Unsuru)',
        termAr: 'نية المشاركة والسعي المشترك',
        tr: 'Kanunda öngörülmeyen ama doktrinde kabul edilmiş bir unsurdur; şahıs şirketlerinde güçlü, sermaye şirketlerinde zayıftır.',
        ar: 'ركن لم ينص عليه القانون صراحةً لكن قبله الفقه؛ وهو قوي في شركات الأشخاص وضعيف في شركات الأموال.',
        legal: 'المشتري لسهم في البورصة في شركة مساهمة تضعف لديه إرادة العمل المشترك، خلافاً للشريك في شركة تضامن.',
      },
      {
        termTr: 'Ortak Çalışma İradesinin Yansımaları',
        termAr: 'التطبيقات العملية لإرادة العمل المشترك',
        tr: 'Ortakların şirketle rekabet etmemesi, şirket işlerinin dikkat ve özenle görülmesi, şirketin ortaklarca denetlenmesi ortak çalışma iradesine ilişkin unsurun yansımalarıdır.',
        ar: 'عدم منافسة الشركاء للشركة، وإنجاز أعمالها بعناية وحرص، ورقابة الشركاء عليها، كلها انعكاسات لركن إرادة العمل المشترك.',
        legal: 'احفظ هذه الانعكاسات الثلاثة (**rekabet etmeme, dikkat ve özen, denetleme**) فقد يُسأل: أي مما يلي ليس من انعكاسات **Affectio Societatis**؟',
      },
    ],
  },
  {
    topicId: 'f1-t7',
    items: [
      {
        termTr: 'Şirketlerin Yasal Kaynakları',
        termAr: 'المصادر التشريعية للشركات في القانون التركي',
        tr: 'Türk hukukunda şirketler TBK (adi şirket md. 620-645), TTK (ikinci kitap: ticaret şirketleri) ve özel kanunlarda (SPK, Sigortacılık Kanunu, Bankacılık Kanunu, Kooperatifler Kanunu) düzenlenmiştir.',
        ar: 'نُظّمت الشركات في القانون التركي في قانون الالتزامات (الشركة البسيطة)، وقانون التجارة (الكتاب الثاني: الشركات التجارية)، وفي قوانين خاصة كقانون سوق المال والتأمين والبنوك والتعاونيات.',
        legal: 'البنوك وشركات التأمين وشركات الاستثمار تؤسَّس في شكل **Anonim Şirket** ولها شخصية اعتبارية.',
      },
      {
        termTr: 'Tüzel Kişiliği Bulunmayan Ortaklıklar',
        termAr: 'المشاركات التي لا تتمتع بشخصية اعتبارية',
        tr: 'TBK’da düzenlenen adi şirketin, TTK’nda düzenlenmiş olan donatma iştiraki ve yapı ortaklığının, Vergi Usul Kanunu’nda düzenlenmiş olan iş ortaklığının (joint venture) tüzel kişiliği bulunmaz.',
        ar: 'لا تتمتع بشخصية اعتبارية كلٌّ من: الشركة البسيطة (TBK)، ومشاركة التجهيز البحري ومشاركة البناء (TTK)، والمشاركة المشتركة / المحاصة الضريبية (قانون الأصول الضريبية).',
        legal: 'سؤال امتحاني متكرر: «Aşağıdakilerden hangisinin tüzel kişiliği vardır/yoktur?» — احفظ هذه الأربعة جيداً.',
      },
    ],
  },
  {
    topicId: 'f1-t8',
    items: [
      {
        termTr: 'Şahıs Şirketleri ve Özellikleri',
        termAr: 'شركات الأشخاص وخصائصها',
        tr: 'Adi, kollektif ve (adi) komandit şirket şahıs şirketidir (TTK md. 124, f. 2); güven esastır, ortaklar kişisel ve sınırsız sorumludur, kararlar ve sözleşme değişikliği oy birliği ile alınır, ortağın ölümü/iflası/ehliyet kaybı kural olarak şirketi sona erdirir.',
        ar: 'الشركة البسيطة والتضامن والتوصية العادية هي شركات أشخاص؛ تقوم على الثقة، والشركاء مسؤولون شخصياً وبلا حدود، وتتخذ القرارات وتعديل العقد بالإجماع، ويؤدي موت الشريك أو إفلاسه أو فقده الأهلية كقاعدة إلى انقضاء الشركة.',
        legal: 'الإدارة والتمثيل في شركات الأشخاص تعود في الأصل لجميع الشركاء معاً لقلة عددهم وقيامها على الثقة الشخصية.',
      },
      {
        termTr: 'Sermaye Şirketleri ve Özellikleri',
        termAr: 'شركات الأموال وخصائصها',
        tr: 'Anonim, limited ve paylı komandit şirket sermaye şirketidir (TTK md. 124, f. 2); asgari sermaye zorunludur, alacaklılar ortakların malvarlığına başvuramaz, haklar taahhüt edilen sermayeye göre belirlenir ve yönetim organlara bırakılmıştır.',
        ar: 'المساهمة والمحدودة والتوصية بالأسهم هي شركات أموال؛ يلزمها حد أدنى لرأس المال، ولا يرجع الدائنون على أموال الشركاء، وتتحدد حقوق الشريك (في الربح والتصويت) بقدر حصته، وتُعهَد الإدارة إلى أجهزة متخصصة.',
        legal: 'موت الشريك أو فقده أهلية الأداء أو إفلاسه لا يؤثر كقاعدة عامة على بقاء واستمرار شركة الأموال.',
      },
    ],
  },
  {
    topicId: 'f1-t9',
    items: [
      {
        termTr: 'Sınırlı Sorumluluk Esası',
        termAr: 'مبدأ المسؤولية المحدودة',
        tr: 'Anonim, limited, kooperatif şirketlerde ve komandit şirkette komanditer ortakta sınırlı sorumluluk geçerlidir: ortaklar taahhüt ettikleri sermayeden yerine getirmedikleri oranında sorumludur.',
        ar: 'تسري المسؤولية المحدودة في المساهمة والمحدودة والتعاونية وعلى الشريك الموصي؛ فيُسأل الشريك فقط بقدر ما لم يؤدِّه من الحصة التي تعهد بتقديمها.',
        legal: 'إذا أوفى الشريك بكامل حصته المتعهد بها، برئت ذمته تماماً ولا تبقى عليه أي مسؤولية عن ديون الشركة.',
      },
      {
        termTr: 'Sınırsız Sorumluluk Esası',
        termAr: 'مبدأ المسؤولية غير المحدودة',
        tr: 'Adi ve kollektif şirkette tüm ortaklar, komandit şirketlerde ise komandite ortak, şirket borçlarından dolayı alacaklılara karşı tüm malvarlığı ile sorumludur.',
        ar: 'في الشركة البسيطة وشركة التضامن يسأل جميع الشركاء، وفي التوصية يسأل الشريك المتضامن، عن ديون الشركة تجاه الدائنين بجميع أموالهم الشخصية.',
        legal: 'لا عبرة هنا بنوع أو مقدار الحصة التي قدمها الشريك للشركة؛ فمسؤوليته تمتد إلى كامل ذمته المالية الخاصة.',
      },
      {
        termTr: 'Birinci Derecede ve İkinci Derecede Sorumluluk',
        termAr: 'المسؤولية من الدرجة الأولى ومن الدرجة الثانية',
        tr: 'Adi şirkette alacaklılar ortakların malvarlığına doğrudan başvurabilir (birinci derecede sorumluluk). Kollektif şirkette ve komandite ortakta ise önce şirket malvarlığına başvurulur; tahsil edilemezse ortaklara gidilir (ikinci derecede sorumluluk).',
        ar: 'في الشركة البسيطة يرجع الدائنون مباشرةً على أموال الشركاء (مسؤولية من الدرجة الأولى)؛ أما في التضامن ولدى الشريك المتضامن فيجب الرجوع أولاً على أموال الشركة فإن تعذّر التحصيل يُرجع على الشركاء (درجة ثانية).',
        legal: 'السر القانوني لهذا الفرق هو **Tüzel Kişilik**: لأن شركة التضامن لها ذمة مستقلة يُبدأ بها أولاً، بينما الشركة البسيطة لا شخصية ولا ذمة مستقلة لها.',
      },
    ],
  },
  {
    topicId: 'f1-t10',
    items: [
      {
        termTr: 'Adi Şirketin Kuruluşu ve Ortaklar',
        termAr: 'تأسيس الشركة البسيطة وشركاؤها',
        tr: 'Adi şirket en az iki gerçek veya tüzel kişi ile şekle tabi olmayan (sözlü veya yazılı) bir sözleşmeyle kurulur; ortak sayısının üst sınırı yoktur ancak devri şekle tabi ayın konuluyorsa resmi yazılı şekil gerekebilir.',
        ar: 'تؤسَّس الشركة البسيطة بشخصين على الأقل (طبيعيين أو اعتباريين) بعقد غير شكلي شفهي أو مكتوب، دون حد أقصى للشركاء؛ لكن إن قُدّم مال عيني يتطلب نقله شكلاً معيناً (كعقار أو مركبة) لزم الشكل الرسمي المكتوب.',
        legal: 'انتبه: الشكل الرسمي هنا ليس لتأسيس الشركة في ذاتها، بل لصحة الالتزام بنقل العقار أو المركبة كحصة.',
      },
      {
        termTr: 'Katılım Payı ve Elbirliği Ortaklığı',
        termAr: 'حصة المشاركة والملكية الجماعية المشتركة',
        tr: 'Sözleşmede belirtilmemişse her ortak eşit miktarda sermaye getirir (BK md. 621, f. 2). Sermaye olarak konulan varlıklar üzerinde elbirliği ortaklığı (iştirak halinde mülkiyet) doğar; taraflar paylı mülkiyeti de kararlaştırabilirler.',
        ar: 'إذا لم يُحدَّد المقدار في العقد يقدم كل شريك حصة متساوية، وتنشأ على الأموال المقدمة ملكية جماعية مشتركة (**Elbirliği Ortaklığı**)، ويجوز للأطراف الاتفاق على الملكية الشائعة بحصص (**Paylı Mülkiyet**).',
        legal: 'قاعدة احتياطية مهمة في الامتحان: السكوت عن مقدار الحصص = التساوي، والسكوت عن نوع الملكية = **Elbirliği Ortaklığı**.',
      },
      {
        termTr: 'Tacir Sıfatı ve İflas (Adi Şirket)',
        termAr: 'صفة التاجر والإفلاس في الشركة البسيطة',
        tr: 'Adi şirketin tüzel kişiliği, hak ve fiil ehliyeti yoktur ve kendisi iflasa tabi değildir; ticari işletme işleten adi şirketlerde her bir ortak tacir sıfatını kazanır (TTK md. 12, f. 1) ve ayrı ayrı iflasa tabidir (TTK md. 18 f. 1).',
        ar: 'ليس للشركة البسيطة شخصية اعتبارية ولا أهلية وجوب أو أداء ولا تخضع هي نفسها للإفلاس؛ وإذا شغّلت مشروعاً تجارياً اكتسب كل شريك صفة التاجر وسُجّل المشروع بأسمائهم وخضع كل شريك للإفلاس منفرداً.',
        legal: 'فخ امتحاني شهير: «Ticari işletme işleten adi şirket iflasa tabidir» ← عبارة خاطئة! الشركاء هم الخاضعون للإفلاس لا الشركة.',
      },
    ],
  },
  {
    topicId: 'f1-t11',
    items: [
      {
        termTr: 'Yönetim Hakkı ve Görevi',
        termAr: 'حق الإدارة وواجبها',
        tr: 'Adi şirkette şirketi yönetmek her bir ortak için hem hak hem görevdir; kural olarak her ortak yöneticidir (BK md. 625, f. 1), ancak yönetim ortaklardan birine/birkaçına veya dışarıdan birisine verilebilir.',
        ar: 'إدارة الشركة البسيطة حق وواجب لكل شريك، فالأصل أن كل شريك مدير؛ ويجوز إسناد الإدارة بعقد الشركة أو بقرار الشركاء إلى شريك أو أكثر أو إلى شخص من خارج الشركة.',
        legal: 'إذا مُنحت سلطة الإدارة لشريك بموجب **عقد الشركة** فلا يجوز عزلها أو تقييدها من باقي الشركاء بدون **Haklı Sebep** (سبب مشروع).',
      },
      {
        termTr: 'Olağan ve Olağanüstü İşler',
        termAr: 'الأعمال العادية والأعمال غير العادية',
        tr: 'Yöneticiler olağan (mutad, günlük) işleri tek başına yapabilirler; olağanüstü işlerin görülmesinde ise yönetici olsun ya da olmasın tüm ortakların katılımı gerekir, ancak gecikmesinde sakınca olan hallerde her yönetici ortak yetkilidir (BK md. 625, f. 3).',
        ar: 'يباشر المديرون الأعمال العادية اليومية منفردين (كشراء الخامات ومسك الدفاتر وتشغيل العمال)، أما الأعمال غير العادية فتستلزم مشاركة جميع الشركاء مديرين كانوا أم لا، إلا في حالات الخطر من التأخير فيختص كل شريك مدير.',
        legal: 'لاحظ دقة الاستثناء في حالة الاستعجال: الاختصاص يثبت لكل **شريك مدير (yönetici ortak)** لا للشريك غير المدير.',
      },
      {
        termTr: 'İtiraz Hakkı (Veto)',
        termAr: 'حق الاعتراض بين الشركاء المديرين',
        tr: 'Adi şirkette yönetici ortağın diğer yönetici ortağın yaptığı işleme itiraz hakkı vardır; yönetici olmayan ortağın itiraz hakkı bulunmaz. İtiraza rağmen yapılan işlemde üçüncü kişi iyiniyetliyse işlem geçerli olur, yönetici iç ilişkide sorumlu olur.',
        ar: 'يملك الشريك المدير حق الاعتراض على العمل الذي يزمع شريك مدير آخر القيام به فيوقفه، ولا يملك الشريك غير المدير هذا الحق؛ فإن أُبرم التصرف رغم الاعتراض وكان الغير حسن النية صحّ التصرف والتزم المدير المخالف بالتعويض داخلياً.',
        legal: 'سند قرارات الشركة عند سكون العقد هو **Oybirliği** (الإجماع) [[TBK md. 624, f. 1]].',
      },
    ],
  },
  {
    topicId: 'f1-t12',
    items: [
      {
        termTr: 'Kâr ve Zarara Katılma ve Emek Ortağının Muafiyeti',
        termAr: 'تقاسم الربح والخسارة وإعفاء الشريك بالعمل',
        tr: 'Tüm ortaklar kâr ve zarara katılırlar (TBK md. 622); sözleşmede hüküm yoksa sermaye oranına bakılmaksızın eşit katılırlar. Zarara katılmaksızın yalnız kazanca katılma anlaşması, ancak katılma payı olarak yalnızca emeğini koymuş olan ortak için iç ilişkide geçerlidir (BK md. 623, f. 3).',
        ar: 'يشترك جميع الشركاء في الربح والخسارة، وبالتساوي عند سكون العقد مهما اختلفت حصصهم؛ ولا يصح الاتفاق على المشاركة في الربح دون الخسارة إلا للشريك الذي لم يقدم سوى عمله وفي العلاقة الداخلية فقط.',
        legal: 'تذكّر ثلاث نقاط: (1) إذا حُددت نسبة الربح وحده أو الخسارة وحدها سرت على كليهما؛ (2) شرط الأسد لغير شريك العمل باطل؛ (3) إعفاء شريك العمل لا يسري في مواجهة دائني الشركة.',
      },
      {
        termTr: 'Denetleme Hakkı',
        termAr: 'حق الرقابة والاطلاع',
        tr: 'TBK md. 631, f. 1’e göre yönetici olsun veya olmasın her bir ortağın şirketi denetleme hakkı vardır; bu hak kısıtlanamaz ve buna aykırı anlaşmalar geçerli değildir (TBK md. 631, f. 2).',
        ar: 'لكل شريك مديراً كان أو غير مدير حق الرقابة على أعمال الشركة، وهو حق آمر لا يجوز تقييده ويبطل كل اتفاق يخالفه.',
        legal: 'ربط منطقي: لأن الشريك يسأل عن ديون الشركة البسيطة مسؤولية شخصية غير محدودة، فلا يجوز حرمانه أبداً من رقابة الشركة.',
      },
      {
        termTr: 'Ortaklar Arası Değişiklikler ve Pay Devri',
        termAr: 'التغييرات بين الشركاء والتنازل عن الحصة',
        tr: 'Ortaklar arası değişiklikler ve ortaklıktan ayrılma oy birliğini gerektirir (TBK md. 632, f. 1). Pay devrine kalan ortaklar onay vermezse devralan şirkete karşı ortaklık sıfatını kazanamaz; devir sadece devreden ve devralan arasında geçerli olur (TBK md. 632, f. 2).',
        ar: 'تتطلب التغييرات بين الشركاء والانسحاب من الشركة الإجماع؛ وإذا تنازل شريك عن حصته دون موافقة الباقين لم يكتسب المتنازَل له صفة الشريك تجاه الشركة واقتصر أثر العقد على طرفيه.',
        legal: 'يميز القانون بدقة بين بطلان العقد وبين عدم نفاذه تجاه الشركاء: العقد صحيح بين البائع والمشتري لكنه لا يُدخِل المشتري شريكاً بلا إجماع.',
      },
    ],
  },
  {
    topicId: 'f1-t13',
    items: [
      {
        termTr: 'Adi Şirket Ortaklarının Borçlardan Sorumluluğu',
        termAr: 'طبيعة مسؤولية شركاء الشركة البسيطة',
        tr: 'Adi şirkette ortaklar şirket borçlarından birinci derecede, şahsen, müteselsilen ve tüm malvarlıkları ile sınırsız sorumlu olurlar (TBK md. 638, f. 3; md. 645); bu sorumluluk alacaklılara karşı sınırlandırılamaz.',
        ar: 'يسأل الشركاء في الشركة البسيطة عن ديون الشركة مسؤولية من الدرجة الأولى وشخصية وتضامنية وغير محدودة بجميع أموالهم، ولا يجوز إلغاؤها أو تقييدها تجاه الدائنين.',
        legal: 'احفظ الأوصاف الأربعة مجتمعة: **birinci derecede + şahsen + müteselsilen + sınırsız**.',
      },
      {
        termTr: 'Haksız Fiil Sorumluluğu İstisnası',
        termAr: 'استثناء المسؤولية عن الفعل الضار',
        tr: 'Haksız fiillerden kaynaklanan borçlarda adi şirket ortaklarının müteselsil sorumluluğu yoktur; her bir ortak kendi yapmış olduğu haksız fiilden kural olarak tek başına sorumlu olur.',
        ar: 'لا توجد مسؤولية تضامنية بين شركاء الشركة البسيطة في الديون الناشئة عن الأفعال غير المشروعة (الضارة)، بل يسأل كل شريك كقاعدة عامة عن فعله الضار وحده.',
        legal: 'موضع سؤال دقيق جداً: التضامن يسري على الديون التعاقدية للشركة البسيطة، لا على **Haksız Fiil** الشخصي للشريك.',
      },
    ],
  },
  {
    topicId: 'f1-t14',
    items: [
      {
        termTr: 'Ticaret Şirketleri ve Uygulanacak Hükümler Sırası',
        termAr: 'الشركات التجارية وترتيب القواعد المطبقة عليها',
        tr: 'TTK md. 124’e göre ticaret şirketleri kollektif, komandit, anonim, limited ve kooperatif şirketidir. TTK md. 126’ya göre sırasıyla: emredici hükümler, şirket sözleşmesi, şirket tipine özgü hükümler, TMK tüzel kişi hükümleri, TBK adi şirket hükümleri, TTK diğer hükümleri, ticari örf ve adet ve TMK genel hükümleri uygulanır.',
        ar: 'الشركات التجارية هي التضامن والتوصية والمساهمة والمحدودة والتعاونية؛ وتُطبَّق عليها بالترتيب: النصوص الآمرة، عقد الشركة، الأحكام الخاصة بنوع الشركة، أحكام الشخص الاعتباري في القانون المدني، أحكام الشركة البسيطة في قانون الالتزامات، باقي أحكام قانون التجارة، العرف التجاري، ثم الأحكام العامة للمدني.',
        legal: 'انتبه: عقد الشركة يتقدم على النصوص القانونية غير الآمرة الخاصة بنوع الشركة، وأحكام **TMK tüzel kişi** تتقدم على **TBK adi şirket**!',
      },
      {
        termTr: 'Tüzel Kişilik, Ön Ortaklık ve Ehliyet',
        termAr: 'الشخصية الاعتبارية، الشركة قيد التأسيس، والأهلية',
        tr: 'Ticaret şirketleri yazılı sözleşme, noter onayı ve ticaret siciline tescil (ve TTSG ilanı) ile tüzel kişilik ve hak ehliyeti kazanır (TTK md. 125). Yalnız anonim ve limited şirkette imza ile tescil arasında ön ortaklık vardır. Fiil ehliyeti gerekli organlara sahip olmakla kazanılır (TMK md. 49).',
        ar: 'تكتسب الشركات التجارية الشخصية الاعتبارية وأهلية الوجوب بالقيد في السجل التجاري بعد العقد المكتوب وتصديق الكاتب بالعدل؛ وتنشأ في المساهمة والمحدودة فقط مرحلة «شركة قيد التأسيس» قبل القيد، أما أهلية الأداء فتُكتسب بوجود الأجهزة اللازمة.',
        legal: 'في **Ön Ortaklık**: تطبق داخلياً أحكام الشركة المعنية، وخارجياً في مواجهة الغير أحكام **Adi Ortaklık**.',
      },
      {
        termTr: 'Alacağın Sermaye Olarak Getirilmesinde Sorumluluk',
        termAr: 'مسؤولية الشريك عند تقديم دَين كحصة',
        tr: 'Alacaklarını sermaye olarak devreden ortak, alacak şirketçe tahsil edilmedikçe borcundan kurtulmaz; muaccel alacak sözleşmeden itibaren bir ay içinde, vadesi gelmemiş alacak vade gününden itibaren tahsil edilmelidir. Anonim ve limited şirketlerde vadesi gelmemiş alacak sermaye olarak getirilemez (TTK md. 342; 581).',
        ar: 'الشريك الذي يحيل ديناً له كحصة لا تبرأ ذمته إلا بتحصيل الشركة للدين فعلاً (خلال شهر من العقد للدين الحالّ، ومن حلول الأجل لغير المستحق)، وإلا لزم فوائد التأخير مع بقاء حق التعويض؛ ويمتنع تقديم دين غير مستحق في المساهمة والمحدودة.',
        legal: 'احفظ مدة **bir ay** (شهر واحد) وحظر **vadesi gelmemiş alacak** في **A.Ş.** و**Ltd. Şti.**',
      },
    ],
  },
];
