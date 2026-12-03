import type { BilingualSection } from '../types';

// STAGE 2 – الشرح المدمج (Türkçe + العربية) · File 7 (Slayt 16)
export const file7Bilingual: BilingualSection[] = [
  {
    topicId: 'f7-t1',
    items: [
      {
        termTr: 'Bağımsız Denetim Esası ve Denetçi Türleri',
        termAr: 'مبدأ التدقيق المستقل ونوعا المدققين',
        tr: `Yeni TTK’da denetçiler anonim şirketin organı olmaktan çıkarılmış; Bakanlar Kurulu tarafından belirlenecek şirketlerin bağımsız denetim kuruluşları tarafından denetlenmesi öngörülmüştür. TTK’da iki tür denetçi vardır: Denetçi (hesap denetçisi) ve Özel denetçi; bu türler tüm sermaye şirketleri (anonim, limited, paylı komandit) için geçerlidir (TTK md. 565; md. 635).`,
        ar: `أُخرج المدققون في قانون التجارة الجديد من عداد أجهزة شركة المساهمة، وتقرر خضوع الشركات المحددة لتدقيق مؤسسات التدقيق المستقل. ويضم القانون نوعين من المدققين: المدقق (مدقق الحسابات) والمدقق الخاص، ويسريان على جميع شركات الأموال (المساهمة، المحدودة، والتوصية بالأسهم).`,
        legal: `انتبه في الامتحان: المدقق لم يعد **Organ** في شركة المساهمة، ونطاق التدقيق يشمل كل **Sermaye Şirketleri** بموجب [[TTK md. 565]] و[[md. 635]].`,
      },
      {
        termTr: 'Denetçilik Sıfatı (md. 400, f. 1)',
        termAr: 'صفة المدقق وشروط أهليته المهنية',
        tr: `Kamu Gözetimi, Muhasebe ve Denetim Standartları Kurumunca bağımsız denetim yapmak üzere yetkilendirilen yeminli mali müşavir (YMM) veya serbest muhasebeci mali müşavir (SMMM) unvanını taşıyan kişiler veya ortakları bu kişilerden oluşan sermaye şirketleri denetçi olabilirler (md. 400, f. 1).`,
        ar: `يجوز أن يتولى مهمة المدقق الأشخاص الحاملون للقب مستشار مالي محلف أو محاسب ومستشار مالي حر المرخص لهم بإجراء التدقيق المستقل من هيئة الرقابة العامة ومعايير المحاسبة والتدقيق، أو شركات الأموال المؤلفة من هؤلاء الشركاء.`,
        legal: `الشركة التي تتولى التدقيق يجب أن تكون **Sermaye Şirketi** وشركاؤها من **YMM** أو **SMMM** المرخصين من الهيئة حصراً.`,
      },
    ],
  },
  {
    topicId: 'f7-t2',
    items: [
      {
        termTr: 'Genel Kurul Tarafından Seçilme (TTK md. 399, f. 1)',
        termAr: 'انتخاب المدقق من قِبل الجمعية العامة (الأصل)',
        tr: `Denetçi kural olarak şirket genel kurulu tarafından seçilir; ilk denetçinin esas sözleşme ile atanması yöntemi kabul edilmemiştir. Denetçi her faaliyet dönemi ve her halde görevini yerine getireceği faaliyet dönemi bitmeden, her dönem için ayrı ayrı seçilir (md. 399, f. 1).`,
        ar: `الأصل أن تنتخب الجمعية العامة المدقق، ولم يأخذ القانون بتعيين أول مدقق في النظام الأساسي؛ ويجب انتخاب المدقق لكل سنة مالية على حدة وقبل انتهاء سنة النشاط التي سيؤدي فيها مهمته، فلا يجوز انتخابه لعدة سنوات معاً.`,
        legal: `فخ امتحاني شائع: تعيين أول مجلس إدارة في النظام الأساسي جائز، أما تعيين أول **Denetçi** في النظام الأساسي فغير جائز إطلاقاً!`,
      },
      {
        termTr: 'Yönetim Kurulu Tarafından Geçici Seçim (TTK md. 399, f. 9)',
        termAr: 'التعيين المؤقت من قِبل مجلس الإدارة وحق المدقق في الفسخ',
        tr: `Denetçinin fesih ihbarında bulunması durumunda, yönetim kurulu hemen geçici bir denetçi seçmek ve bunu genel kurulun onayına sunmak zorundadır (TTK md. 399, f. 9). Denetçi denetleme sözleşmesini sadece haklı bir sebep varsa veya kendisine karşı görevden alınma davası açılmışsa feshedebilir.`,
        ar: `عند توجيه المدقق إخطاراً بالفسخ، يلتزم مجلس الإدارة فوراً باختيار مدقق مؤقت وعرضه على الجمعية العامة للموافقة عليه؛ ولا يملك المدقق فسخ عقد التدقيق إلا لسبب مشروع أو إذا رُفعت ضده دعوى عزل.`,
        legal: `التعيين بواسطة **Yönetim Kurulu** طريق استثنائي ومؤقت (**geçici**) ومشروط بعرضه على **Genel Kurul**.`,
      },
      {
        termTr: 'Mahkeme Tarafından Atanma (md. 399, f. 6)',
        termAr: 'تعيين المدقق من قِبل المحكمة بحكم باتّ',
        tr: `Faaliyet döneminin dördüncü ayına kadar genel kurulun denetçi seçmemesi veya seçememesi (yahut fesih, iptal, butlan, görevi yapamama/engellenme) durumunda denetçi; yönetim kurulunun, herhangi bir yönetim kurulu üyesinin ya da herhangi bir pay sahibinin talebi üzerine mahkemece atanır. Mahkemenin kararı kesindir (md. 399, f. 6).`,
        ar: `إذا لم تنتخب الجمعية العامة مدققاً حتى الشهر الرابع من سنة النشاط (أو في حالات الفسخ أو الإبطال أو البطلان أو تعذر أداء المهمة)، تعينه المحكمة بطلب مجلس الإدارة أو أي عضو فيه أو أي مساهم، ويكون قرار المحكمة باتاً.`,
        legal: `احفظ: مهلة **الشهر الرابع**، وحق **أي مساهم** منفرداً في الطلب دون اشتراط نسبة أقلية، وكون قرار المحكمة **kesin**.`,
      },
      {
        termTr: 'Görevden Alma (Fesih) Davası ve Rotasyon Yasağı',
        termAr: 'دعوى عزل المدقق وحظر التناوب (7 سنوات في 10 سنوات)',
        tr: `Şirket merkezindeki asliye ticaret mahkemesi, yönetim kurulunun ya da azınlığın talebiyle başka bir denetçi atayabilir (md. 399, f. 4). Azınlık için: karşı oy, tutanağa geçirtme ve genel kurul tarihinden geriye doğru en az üç aydan beri pay sahibi olma şarttır (md. 399, f. 5). Ayrıca on yıl içinde aynı şirkette toplam yedi yıl seçilen denetçi üç yıl geçmedikçe yeniden seçilemez (TTK md. 400, f. 2).`,
        ar: `للمحكمة التجارية الابتدائية بمركز الشركة عزل المدقق وتعيين غيره بطلب مجلس الإدارة أو الأقلية (بشرط التصويت بالرفض وتدوينه بالمحضر وتملّك الأسهم منذ 3 أشهر قبل الاجتماع). ومن انتُخب مدققاً لنفس الشركة 7 سنوات خلال 10 سنوات يمتنع انتخابه قبل مضي 3 سنوات.`,
        legal: `شروط الأقلية الثلاثة في [[md. 399, f. 5]] لا تُطلب إذا كان رافع الدعوى هو **Yönetim Kurulu**؛ ومعادلة التناوب هي **10 → 7 → 3**.`,
      },
    ],
  },
  {
    topicId: 'f7-t3',
    items: [
      {
        termTr: 'Denetçi Görüş Yazısı Türleri ve Kaçınma',
        termAr: 'أنواع تقارير رأي المدقق والامتناع عن إبداء الرأي',
        tr: `Denetçi denetimin sonucunu üç türlü olabilen görüş yazısında açıklar: (1) Olumlu görüş yazısı, (2) Sınırlı olumlu görüş yazısı, (3) Olumsuz görüş yazısı. Ayrıca denetçiye görüş vermekten kaçınma imkanı tanınmıştır; kaçınma, olumsuz görüşün sonuçlarını doğurur.`,
        ar: `يُعلن المدقق نتيجة التدقيق في خطاب رأي يكون على ثلاثة أنواع: إيجابي، أو إيجابي مقيد، أو سلبي؛ كما يحق له الامتناع عن إبداء الرأي، ويرتب الامتناع ذات آثار الرأي السلبي.`,
        legal: `قاعدة امتحانية ذهبية: **Görüş vermekten kaçınma = Olumsuz görüş sonuçları**.`,
      },
      {
        termTr: 'Olumsuz Görüş Yazısının Sonuçları',
        termAr: 'الآثار القانونية لخطاب الرأي السلبي',
        tr: `Olumsuz görüş yazılan hâllerde yönetim kurulu, görüş yazısının kendisine teslimi tarihinden itibaren dört iş günü içinde genel kurulu toplantıya çağırır ve istifasını sunar; genel kurul yeni yönetim kurulu seçer. Esas sözleşmede aksi öngörülmemişse eski üyeler yeniden seçilebilir. Yeni yönetim kurulu altı ay içinde uygun finansal tabloları hazırlatıp denetleme raporu ile genel kurula sunar.`,
        ar: `عند صدور رأي سلبي، يدعو مجلس الإدارة الجمعية العامة للاجتماع خلال 4 أيام عمل من تسلمه التقرير ويقدم استقالته، فتنتخب الجمعية مجلساً جديداً (ويجوز إعادة انتخاب الأعضاء القدامى ما لم يمنعه النظام الأساسي)، ويعد المجلس الجديد القوائم المالية الموافقة للقانون خلال 6 أشهر ويعرضها مع تقرير التدقيق على الجمعية.`,
        legal: `احفظ الرقمين بدقة: **4 iş günü** لدعوة الجمعية وتقديم الاستقالة، و**6 ay** لإعداد القوائم المالية الجديدة.`,
      },
    ],
  },
  {
    topicId: 'f7-t4',
    items: [
      {
        termTr: 'Esas Sermaye Artırımı Türleri, Yetkili Organ ve Tescil',
        termAr: 'أنواع زيادة رأس المال والجهاز المختص وأثر التسجيل',
        tr: `Sermaye artırımı üç türlüdür: sermaye taahhüdü yoluyla, iç kaynaklardan ve şarta bağlı sermaye artırımı. Esas sermaye sisteminde genel kurul, kayıtlı sermaye sisteminde yönetim kurulu karar verir (TTK md. 456, f. 2). Artırım ticaret siciline tescil ile hüküm ifade eder (md. 456, f. 4; md. 355, f. 1); üçüncü kişilere karşı tescilden önce hüküm ifade etmez (md. 456, f. 5; md. 455).`,
        ar: `تتم زيادة رأس المال بثلاث طرق: بالتعهد برأس مال جديد، أو من الموارد الداخلية، أو الزيادة المشروطة. ويختص بها مجلس الإدارة في نظام رأس المال المسجل والجمعية العامة في نظام رأس المال الأساسي، وتنفذ بالتسجيل في السجل التجاري ولا تسري تجاه الغير قبله.`,
        legal: `التسجيل هنا منشئ للأثر (**kurucu tescil**) فلا تنفذ الزيادة تجاه الغير قبل قيدها في **Ticaret Sicili**.`,
      },
      {
        termTr: 'Sermaye Taahhüdü Yoluyla ve İç Kaynaklardan Artırım',
        termAr: 'الزيادة بالتعهد الخارجي والزيادة من الموارد الداخلية',
        tr: `Sermaye taahhüdü yoluyla artırımda dışarıdan ayni veya nakdi yeni sermaye getirilir; payların nakdî bedelleri tamamen ödenmedikçe artırım yapılamaz, ancak sermayeye oranla önemli sayılmayan tutarların ödenmemiş olması engel değildir (md. 456, f. 1). İç kaynaklardan artırımda (TTK md. 462) yedek akçeler, dağıtılmamış/aktarılan kar veya yeniden değerleme fonu sermayeye eklenir; mevcut pay sahiplerine bedelsiz yeni pay verilir veya mevcut payların nominal değeri yükseltilir.`,
        ar: `في الزيادة بالتعهد يُقدَّم مال نقدي أو عيني من الخارج ويشترط سداد القيم النقدية للأسهم السابقة بالكامل (ما عدا المبالغ غير المهمة نسبةً لرأس المال). وفي الزيادة من الموارد الداخلية تضاف الاحتياطيات أو الأرباح غير الموزعة/المرحلة أو صندوق إعادة التقييم إلى رأس المال عبر توزيع أسهم مجانية على المساهمين الحاليين أو رفع القيمة الاسمية للأسهم.`,
        legal: `ميز بدقة: عدم سداد مبالغ **ضئيلة غير مهمة** لا يمنع الزيادة بالتعهد [[md. 456, f. 1]]، والزيادة الداخلية تنفذ بأسهم مجانية أو برفع القيمة الاسمية [[TTK md. 462]].`,
      },
    ],
  },
  {
    topicId: 'f7-t5',
    items: [
      {
        termTr: 'İmtiyazlı Pay – Adi Pay ve Oyda İmtiyaz Sınırları',
        termAr: 'السهم الممتاز والعادي وحدود الامتياز في التصويت',
        tr: `Esas sözleşmeyle kar payı, tasfiye artığı ve sair hususlarda üstünlük tanınan paylara imtiyazlı pay, tanınmayanlara adi pay denir (TTK md. 478). Bir paya en çok on beş oy hakkı tanınabilir; kurumlaşmanın gerektirdiği veya haklı sebebin ispatlandığı hallerde bu sınır uygulanmaz. Esas sözleşme değişikliği, ibra ve sorumluluk davası açılması kararlarında oyda imtiyaz kullanılamaz (TTK md. 479, f. 3).`,
        ar: `السهم الممتاز هو ما مُنح بالنظام الأساسي أفضلية في الأرباح أو فائض التصفية أو غيرها، والسهم العادي ما خلا من ذلك. والحد الأقصى لامتياز التصويت 15 صوتاً للسهم (إلا لضرورة المأسسة أو سبب مشروع مثبت)، ويتعطل امتياز التصويت في ثلاث حالات: تعديل النظام الأساسي، والإبراء، ورفع دعوى المسؤولية.`,
        legal: `الحالات الثلاث لتعطل امتياز التصويت في [[TTK md. 479, f. 3]] من أشهر أسئلة الامتحانات على الإطلاق!`,
      },
      {
        termTr: 'Bedelsiz (Gratis) Paylar ve Bedelli Paylar',
        termAr: 'الأسهم المجانية والأسهم بمقابل',
        tr: `İç kaynaklardan (kar, yedek akçeler, yeniden değerleme fonu) yapılan sermaye artırımında bedel ödenmeyen paylara bedelsiz (gratis) paylar denir ve sadece mevcut ortaklara dağıtılabilir. Dış kaynaklardan artırımda ise rüçhan hakkı sahibi mevcut ortaklar ile üçüncü kişilerin bedel ödeyerek aldığı paylara bedelli paylar denir.`,
        ar: `الأسهم الصادرة مقابل زيادة رأس المال من الموارد الداخلية دون دفع مقابل تسمى الأسهم المجانية وتوزع حصراً على الشركاء الحاليين، أما الأسهم الصادرة في الزيادة من موارد خارجية لقاء دفع قيمتها من الشركاء الحاليين أو الغير فتسمى الأسهم بمقابل.`,
        legal: `الغير (**üçüncü kişiler**) لا يمكنهم أبداً تلقي **Bedelsiz (Gratis) Paylar** عند إصدارها.`,
      },
    ],
  },
  {
    topicId: 'f7-t6',
    items: [
      {
        termTr: 'Tek Borç İlkesi ve İki İstisnası (TTK md. 329, 480)',
        termAr: 'مبدأ الالتزام الوحيد واستثناؤه المزدوج',
        tr: `Pay sahiplerinin tek borcu sermayeyi koyma borcudur (TTK md. 329). Sermaye borcu ifa edildikten sonra rızaları dışında yeni/ek borç yüklenemez; taahhütleri artıran esas sözleşme değişikliği tüm ortakların oybirliğini gerektirir (TTK md. 480, f. 1). İki istisnası vardır: Primli (agiolu) paylar (md. 480, f. 1) ve ikincil yükümlülükler (md. 480, f. 4).`,
        ar: `التزام المساهم الوحيد هو تقديم الحصة في رأس المال، فلا يُلزم بعد وفائه به بأي عبء إضافي دون رضاه، ويتطلب تشديد تعهدات المساهمين إجماع كافة الشركاء. ولهذا المبدأ استثناءان فقط: الأسهم ذات العلاوة، والالتزامات التبعية.`,
        legal: `احفظ الاستثناءين نصاً: **Primli (agiolu) paylar** [[md. 480, f. 1]] و**İkincil yükümlülükler** [[md. 480, f. 4]].`,
      },
      {
        termTr: 'Sermaye Koyma Borcunda Iskat ve Cezai Şart (md. 483)',
        termAr: 'إجراءات إسقاط المساهم المتأخر والشرط الجزائي',
        tr: `Yönetim kurulu mütemerrit pay sahibine TTSG, esas sözleşme ilanı ve internet sitesi mesajıyla bir ay içinde ödeme yapmasını, aksi halde haklarından yoksun bırakılacağını ve sözleşme cezasının isteneceğini ihtar eder (md. 483, f. 1). Nama yazılı paylarda ilan yerine iadeli taahhütlü mektup ve internet sitesi mesajı kullanılır; bir aylık süre mektubun alındığı tarihten başlar (md. 483, f. 2).`,
        ar: `ينذر مجلس الإدارة المساهم المتأخر عبر جريدة السجل التجاري وإعلان النظام الأساسي ورسالة الموقع الإلكتروني بالدفع خلال شهر وإلا أُسقطت حقوقه وطُولب بعقوبة العقد؛ وفي الأسهم الاسمية يحل الخطاب المسجل بعلم الوصول (مع رسالة الموقع) محل الإعلان، وتبدأ مهلة الشهر من تاريخ تسلم الخطاب.`,
        legal: `فرق جوهري في بدء مهلة الشهر: في الأسهم الاسمية تبدأ المهلة من **تاريخ تسلم الخطاب** (**mektubun alındığı tarih**) [[md. 483, f. 2]].`,
      },
    ],
  },
  {
    topicId: 'f7-t7',
    items: [
      {
        termTr: 'Rüçhan Hakkı ve Sınırlandırılması / Kaldırılması',
        termAr: 'حق الأولوية في الاكتتاب وشروط تقييده أو إلغائه',
        tr: `Ortakların sermaye artırımı sonucu çıkarılacak yeni paylardan mevcut payları oranında öncelikle alma hakkına rüçhan hakkı denir ve devredilebilir (md. 461, f. 4). Genel kurulun sermaye artırımı kararı ile rüçhan hakkı, ancak haklı sebepler varsa ve en az esas sermayenin yüzde altmışının (%60) olumlu oyu ile sınırlandırılabilir veya kaldırılabilir.`,
        ar: `حق الأولوية هو حق الشركاء في الاكتتاب بالأسهم الجديدة بنسبة حصصهم الحالية، وهو حق قابل للتنازل للغير. ولا يجوز تقييده أو إلغاؤه بقرار الجمعية العامة إلا لوجود أسباب مشروعة وبموافقة ما لا يقل عن 60% من رأس المال الأساسي.`,
        legal: `لا يكفي توافر **%60** وحده دون **haklı sebep**، ولا يكفي السبب المشروع وحده دون نصاب **%60 من رأس المال الأساسي**.`,
      },
    ],
  },
  {
    topicId: 'f7-t8',
    items: [
      {
        termTr: 'Azınlık Oranları ve Olumsuz Azınlık Hakkı (TTK md. 559)',
        termAr: 'نسب الأقلية وحق الأقلية السلبي في منع الصلح والإبراء',
        tr: `Azınlık oranı kapalı ortaklıklarda sermayenin onda biri (1/10), halka açık ortaklıklarda ise yirmide biridir (1/20). Bir sonuç doğmasını engellemeye yönelik haklara olumsuz azınlık hakları denir: sermayenin 1/10’una sahip azınlık, kuruluştan doğan sorumlulukta genel kurulun sulh ve ibra kararını önleyebilir (TTK md. 559).`,
        ar: `تبلغ نسبة الأقلية عُشر رأس المال (10%) في الشركات المغلقة وواحداً من عشرين (5%) في الشركات المفتوحة للاكتتاب العام. وتُعرف الحقوق المانعة لتحقق أثر قانوني بحقوق الأقلية السلبية، ومنها منع أقلية الـ 1/10 لقرار الجمعية العامة بالصلح والإبراء في مسؤولية التأسيس.`,
        legal: `الفيتو السلبي للأقلية في [[TTK md. 559]] يمنع صدور قرار **Sulh ve İbra** رغم موافقة الأغلبية.`,
      },
    ],
  },
  {
    topicId: 'f7-t9',
    items: [
      {
        termTr: 'Olumlu Azınlık Hakları (1–2): Çağrı, Gündem ve Bakanlık Temsilcisi',
        termAr: 'حقوق الأقلية الإيجابية (1–2): دعوة الجمعية وجدول الأعمال وممثل الوزارة',
        tr: `Bir sonuç doğmasını sağlayan haklara olumlu azınlık hakları denir. Azınlık; (1) yönetim kurulundan yazılı olarak gerektirici sebepleri ve gündemi belirterek genel kurulu toplantıya çağırmasını veya gündeme madde koymasını isteyebilir; (2) katılımı zorunlu olmayan genel kurul toplantılarına bakanlık temsilcisinin katılmasını talep edebilir.`,
        ar: `حقوق الأقلية الإيجابية هي التي تُحدث أثراً قانونياً؛ فللأقلية: (1) طلب دعوة الجمعية العامة للاجتماع أو إدراج بنود في جدول أعمالها بطلب كتابي مسبب لمجلس الإدارة، و(2) طلب حضور ممثل الوزارة في الاجتماعات التي لا يكون حضوره فيها وجوبياً.`,
        legal: `طلب الدعوة أو إضافة بند لجدول الأعمال يجب أن يكون **yazılı** (مكتوباً) وموضحاً للأسباب وجدول الأعمال.`,
      },
      {
        termTr: 'Olumlu Azınlık Hakları (3–5): Özel Denetçi, Erteleme ve Denetçi Azli',
        termAr: 'حقوق الأقلية الإيجابية (3–5): المدقق الخاص وتأجيل الميزانية وعزل المدقق',
        tr: `(3) Genel kurul özel denetim istemini reddederse %10 / %5 azınlık veya paylarının itibarî değeri toplamı en az 1 milyon TL olan pay sahipleri 3 ay içinde asliye ticaret mahkemesinden özel denetçi isteyebilir (md. 439, f. 1). (4) Finansal tabloların müzakeresi azınlık istemiyle genel kurul kararı gerekmeksizin toplantı başkanı kararıyla 1 ay ertelenir. (5) Denetçinin görevden alınması davası TTSG ilanından itibaren 3 hafta içinde (karşı oy + tutanak + en az 3 aylık pay sahipliği şartlarıyla) açılır (md. 399, f. 5).`,
        ar: `(3) إذا رفضت الجمعية طلب التدقيق الخاص، فللأقلية (10% أو 5%) أو لمن تبلغ القيمة الاسمية لأسهمهم مليون ليرة على الأقل طلب تعيين مدقق خاص من المحكمة خلال 3 أشهر. (4) تؤجل مناقشة القوائم المالية شهراً واحداً بقرار رئيس الاجتماع دون قرار من الجمعية. (5) ترفع دعوى عزل المدقق خلال 3 أسابيع من إعلان جريدة السجل التجاري بالشروط الثلاثة.`,
        legal: `احفظ الفروق الزمنية الحاسمة: **3 أشهر** لطلب المدقق الخاص، **شهر واحد** لتأجيل الميزانية، **3 أسابيع** من إعلان **TTSG** لدعوى عزل المدقق!`,
      },
    ],
  },
  {
    topicId: 'f7-t10',
    items: [
      {
        termTr: 'Nama Yazılı Senet Basımı ve Haklı Sebeple Fesih (md. 486/3, 531/1)',
        termAr: 'طلب طباعة الأسهم الاسمية ودعوى حل الشركة لسبب مشروع',
        tr: `(6) Azınlık istemde bulunursa nama yazılı pay senedi bastırılıp tüm nama yazılı pay senedi sahiplerine dağıtılır (md. 486, f. 3). (7) Haklı sebeplerin varlığında azınlık, şirket merkezindeki asliye ticaret mahkemesinden şirketin feshini isteyebilir; mahkeme fesih yerine davacıların paylarının karar tarihine en yakın tarihteki gerçek değerlerinin ödenip şirketten çıkarılmalarına veya uygun diğer bir çözüme karar verebilir (md. 531, f. 1).`,
        ar: `(6) إذا طلبت الأقلية طباعة الأسهم الاسمية تُطبع وتوزع على جميع أصحاب الأسهم الاسمية. (7) عند وجود أسباب مشروعة تطلب الأقلية من المحكمة التجارية الابتدائية بمركز الشركة حل الشركة، وللمحكمة بدلاً من الحل أن تقضي بدفع القيمة الحقيقية لأسهم المدعين في أقرب تاريخ لتاريخ الحكم وإخراجهم من الشركة أو بأي حل آخر مناسب ومقبول.`,
        legal: `تُقدَّر القيمة الحقيقية لأسهم المدعين في [[md. 531, f. 1]] بأقرب تاريخ لـ **تاريخ الحكم** (**karar tarihine en yakın tarih**) لا تاريخ رفع الدعوى!`,
      },
    ],
  },
];
