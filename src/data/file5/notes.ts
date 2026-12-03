import type { ExamNotes } from '../types';

// STAGE 3 – Sınav Notları · File 5 (Slayt 14: Anonim Şirket Özellikleri ve Kuruluşu)
export const file5Notes: ExamNotes = {
  tanimlar: [
    {
      tr: "Anonim şirket: Sermayesi belirli ve paylara bölünmüş olan, borçlarından dolayı yalnız malvarlığıyla sorumlu bulunan, pay sahiplerinin sadece taahhüt etmiş oldukları sermaye payları ile ve şirkete karşı sorumlu oldukları şirkettir (TTK md. 329, 355).",
      ar: "**Anonim Şirket** (شركة المساهمة): شركة رأسمالها محدد ومقسم إلى أسهم، مسؤولة عن ديونها بذمتها المالية وحدها، ولا يُسأل مساهموها إلا في حدود حصصهم المتعهد بها وتجاه الشركة فقط [[TTK md. 329, 355]].",
    },
    {
      tr: "Kapalı anonim şirket: Çoğunlukla aile şirketi görünümünde veya ortak sayısı az ve sermayesi düşük olan, payları halka arz edilmemiş şirketlerdir.",
      ar: "**Kapalı Anonim Şirket** (شركة المساهمة المغلقة): شركة تظهر غالباً بمظهر عائلي أو ذات شركاء قليلين ورأسمال منخفض ولم تُطرح أسهمها للجمهور.",
    },
    {
      tr: "Halka açık anonim şirket: Hisse senetleri halka arzedilmiş veya arzedilmiş sayılan (pay sahibi sayısı 500’ü aşan) anonim şirketlerdir.",
      ar: "**Halka Açık Anonim Şirket** (شركة المساهمة المفتوحة للاكتتاب العام): شركة طُرحت صكوك أسهمها للجمهور فعلاً أو اعتُبرت مطروحة له لتجاوز مساهميها **500 مساهم**.",
    },
    {
      tr: "Esas veya sabit sermaye sistemi: Esas sermayenin belirli ve sabit olması nedeniyle sermaye artırımlarında esas sözleşme değişikliği gerektiren ve sermayenin genel kurulca artırıldığı sistemdir.",
      ar: "**Esas veya Sabit Sermaye Sistemi** (نظام رأس المال الأساسي أو الثابت): النظام الذي يستلزم تعديل النظام الأساسي بقرار من **Genel Kurul** عند كل زيادة لرأس المال.",
    },
    {
      tr: "Başlangıç sermayesi: Kayıtlı sermaye sisteminde başlangıç aşamasında çıkarılmış sermayedir.",
      ar: "**Başlangıç Sermayesi** (رأس المال الابتدائي): هو رأس المال المصدَر (**Çıkarılmış sermaye**) في مرحلة التأسيس في نظام رأس المال المسجّل.",
    },
    {
      tr: "Ani kuruluş: Ortakların şirket sermayesinin tamamını kuruluşta taahhüt etmesiyle gerçekleşen kuruluş usulüdür (TTK md. 335 vd.).",
      ar: "**Ani Kuruluş** (التأسيس الفوري): طريقة التأسيس التي يتعهد فيها الشركاء بكامل رأس المال عند التأسيس، وهي الطريقة المعتمدة كأصل في **Yeni TTK** [[TTK md. 335 vd.]].",
    },
    {
      tr: "Nakdi kuruluş: Şirketin kuruluşunda ortaklarca taahhüt edilen sermayenin tamamının nakitten (paradan) ibaret olduğu ani kuruluştur.",
      ar: "**Nakdi Kuruluş** (التأسيس النقدي): التأسيس الفوري الذي يتكون فيه كامل رأس المال المتعهد به من النقود دون شروط تأسيس موصوف.",
    },
    {
      tr: "Nitelikli kuruluş: Esas sözleşmede ayın sermaye getirilmesi, şirket hesabına mal satın alınması veya kurucular/yönetim kurulu üyelerine özel yararlar (ücret, tahsisat, ödül) tanınması öngörülen kuruluştur.",
      ar: "**Nitelikli Kuruluş** (التأسيس الموصوف): التأسيس الذي يتضمن تقديم حصة عينية، أو شراء أموال لحساب الشركة، أو منح مزايا خاصة للمؤسسين أو أعضاء مجلس الإدارة.",
    },
    {
      tr: "Kurucu: Pay taahhüt edip esas sözleşmeyi imzalayan gerçek ve tüzel kişilerdir (TTK md. 337).",
      ar: "**Kurucu** (المؤسس): كل شخص طبيعي أو اعتباري يتعهد بأسهم ويوقّع على النظام الأساسي للشركة [[TTK md. 337]].",
    },
    {
      tr: "Ön şirket: Esas sözleşmenin noter onayından ticaret siciline kurucu tescile kadar geçen aşamada oluşan hukuki yapıdır.",
      ar: "**Ön Şirket** (الشركة قيد التأسيس): الكيان القانوني الناشئ بعد تصديق النوتر على النظام الأساسي وحتى اكتساب الشخصية الاعتبارية بالقيد في السجل التجاري.",
    },
  ],

  kavramlar: [
    {
      tr: "Çıkarılmış sermaye ve tavan sermaye: Kayıtlı sermaye sistemindeki esas sözleşmede yer alır; yönetim kurulu çıkarılmış sermayeyi tavana kadar artırır, tavanı ise genel kurul artırır.",
      ar: "**Çıkarılmış Sermaye** (رأس المال المصدَر) و**Tavan Sermaye** (رأس المال السقفي): يرفع **Yönetim Kurulu** رأس المال المصدَر حتى السقف، بينما ترفع **Genel Kurul** السقف نفسه.",
    },
    {
      tr: "Çoğunluk ilkesi: Genel kurulda oy çoğunluğuyla alınan kararların olumsuz oy verenleri ve toplantıya katılmayanları da bağlamasıdır (TTK md. 423).",
      ar: "**Çoğunluk İlkesi** (مبدأ الأغلبية): إلزامية قرارات أغلبية الجمعية العامة للمعارضين والغائبين على السواء [[TTK md. 423]].",
    },
    {
      tr: "Orantılı yararlanma ilkesi: Ortakların hem mali haklardan hem de oy hakkı gibi idari haklardan şirkete getirdikleri değerle (paylarıyla) orantılı yararlanmasıdır.",
      ar: "**Orantılı Yararlanma İlkesi** (مبدأ الانتفاع النسبي): انتفاع الشركاء بالحقوق المالية والإدارية (كالتصويت) بنسبة أسهمهم.",
    },
    {
      tr: "Devlet kontrolü (dış denetim): Organlara temsilci atama (md. 334), kuruluş izni, genel kurulda hükümet komiseri (md. 422/1), Bakanlık fesih davası (md. 530/1) ve SPK denetimi.",
      ar: "**Devlet Kontrolü** (الرقابة الحكومية الخارجية): تتجلى في تعيين ممثل بالأجهزة، وإذن التأسيس، ومفوض الحكومة بالجمعية العامة، ودعوى الفسخ الوزارية، ورقابة **SPK**.",
    },
    {
      tr: "Tedrici kuruluş: Eski TK’da yer alan, sermayenin bir kısmının ortaklarca taahhüt edilip kalanı için halka başvurulan, Yeni TTK’da kaldırılmış usuldür.",
      ar: "**Tedrici Kuruluş** (التأسيس التدريجي): نظام قديم في **Eski TK** كان يُطرح فيه باقي رأس المال للجمهور، وقد استُبعد في **Yeni TTK**.",
    },
    {
      tr: "Agio (çıkarma primi): Payların itibari değerinin üzerinde çıkarılması halinde oluşan farktır; tamamı tescilden önce ödenir (TTK md. 344, f. 1).",
      ar: "**Agio / Çıkarma Primi** (علاوة الإصدار): الزيادة على القيمة الاسمية للسهم عند الإصدار؛ ويجب دفعها **بالكامل (100%) قبل القيد** [[TTK md. 344, f. 1]].",
    },
    {
      tr: "Banka mektubu: Nakdi pay bedellerinin kurulmakta olan şirket adına açılan özel banka hesabına yatırıldığını ticaret siciline ispatlayan belgedir.",
      ar: "**Banka Mektubu** (الخطاب المصرفي): الوثيقة الموجهة للسجل التجاري لإثبات إيداع المبالغ النقدية الواجبة في الحساب المصرفي الخاص بالشركة قيد التأسيس.",
    },
    {
      tr: "Kuruluşta halka arz taahhüdü: Kurucuların sermayenin tamamını taahhüt edip kuruluş tamamlandıktan belli bir süre sonra halka arz etmeleri usulüdür (TTK md. 346).",
      ar: "**Kuruluşta Halka Arz Taahhüdü** (التعهد بالطرح العام عند التأسيس): تعهد المؤسسين بكامل الأسهم مع طرحها للجمهور بعد إتمام التأسيس تحت رقابة **SPK** [[TTK md. 346]].",
    },
  ],

  sartlar: [
    {
      tr: "Asgari sermaye şartı: Esas sermaye sisteminde en az 250.000 TL; kayıtlı sermaye sistemini seçen halka açık olmayan A.Ş.’de en az 500.000 TL (TTK md. 332, f. 1).",
      ar: "شرط الحد الأدنى لرأس المال: **250.000 TL** على الأقل في النظام الثابت؛ و**500.000 TL** على الأقل في نظام رأس المال المسجّل لغير المفتوحة للجمهور [[TTK md. 332, f. 1]].",
    },
    {
      tr: "Payın asgari itibari değeri şartı: Bir payın nominal değeri en az 1 kuruş olmalıdır; bunun altında belirlenemez (TTK md. 476, f. 1).",
      ar: "شرط القيمة الاسمية الدنيا للسهم: **قرش واحد (1 kuruş)** على الأقل ولا يجوز النزول عنه [[TTK md. 476, f. 1]].",
    },
    {
      tr: "Nakdi sermaye ödeme şartı: Tamamı kuruluşta taahhüt edilmeli; itibari değerin en az %25’i tescilden önce, kalanı tescili izleyen 24 ay içinde, agio ise tamamen tescilden önce ödenmelidir (TTK md. 344/1).",
      ar: "شرط أداء رأس المال النقدي: التعهد الكامل عند التأسيس، دفع **25%** على الأقل قبل القيد والباقي خلال **24 شهراً** بعد القيد، ودفع كامل **Agio** قبل القيد [[TTK md. 344, f. 1]].",
    },
    {
      tr: "Ayni sermaye olabilme şartları: Üzerinde sınırlı ayni hak, haciz ve tedbir bulunmaması, nakden değerlendirilebilmesi ve devrolunabilmesi gerekir (fikrî mülkiyet ve sanal ortamlar dahil).",
      ar: "شروط صحة الحصة العينية الثلاثة: خلوّها من أي حق عيني محدود أو حجز أو تدبير احترازي + قابليتها للتقويم نقداً + قابليتها للانتقال والتداول.",
    },
    {
      tr: "Ayni sermaye değerleme şartı: Konulan ayni sermaye ve kuruluşta devralınacak işletme/ayınlara şirket merkezinin bulunacağı yerdeki asliye ticaret mahkemesince atanan bilirkişilerce değer biçilir.",
      ar: "شرط تقييم الحصة العينية: يجب تقدير قيمتها بواسطة خبراء تعيّنهم **Asliye Ticaret Mahkemesi** في مكان مركز الشركة.",
    },
    {
      tr: "Tek pay sahipliği bildirim ve tescil şartı: Pay sayısı şirket hariç bire inerse devralan 7 gün içinde yönetim kuruluna yazılı bildirir; YK 7 gün içinde tescil ve ilan ettirir (ad, yerleşim yeri, vatandaşlık dahil - TTK md. 338/2).",
      ar: "شرط الإخطار والقيد عند انفراد مساهم واحد: إخطار كتابي خلال **7 أيام** من المستحوذ لمجلس الإدارة + قيد وإعلان خلال **7 أيام** (مع الاسم والموطن والجنسية) [[TTK md. 338, f. 2]].",
    },
    {
      tr: "Tescil ve ilan süresi şartı: Bakanlık iznine tabi A.Ş.’de izni, diğerlerinde noter onayını izleyen 30 gün içinde merkez ticaret siciline tescil ve TTSG’de ilan edilmelidir (TTK md. 354/1, 335/1).",
      ar: "شرط ميعاد القيد والإعلان: خلال **30 يوماً** من تاريخ إذن الوزارة (إن لزم) أو من تاريخ تصديق النوتر في الشركات الأخرى [[TTK md. 354, f. 1]].",
    },
  ],

  sonuclar: [
    {
      tr: "Sermaye borcunun ifasının sonucu: Ortak sermaye taahhüdünü tamamen ifa ettiğinde sınırlı sorumluluğu sona erer; rızası dışında yeni taahhüt yüklenemez (TTK md. 421).",
      ar: "أثر الوفاء بالحصة: تنقضي المسؤولية المحدودة للمساهم تماماً، ويمتنع إلزامه بأي تعهد رأسمالي جديد دون رضاه [[TTK md. 421]].",
    },
    {
      tr: "Pay sahibi sayısının 500’ü aşmasının sonucu: Paylar halka arz edilmiş sayılır ve şirket öncelikle SPK hükümlerine, boşlukta TTK hükümlerine tabi olur.",
      ar: "أثر تجاوز عدد المساهمين **500 مساهم**: تُعد الأسهم مطروحة للجمهور حكماً وتخضع الشركة لأحكام **SPK** أولاً ثم **TTK** عند وجود فراغ.",
    },
    {
      tr: "Ön şirketin iç ve dış ilişkide sonuçları: Kurucular arasında A.Ş. hükümleri uygulanır; üçüncü kişilere karşı adi ortaklık hükümleri uygulanır ve kurucular müteselsilen sorumlu olur.",
      ar: "آثار مرحلة **Ön Şirket**: سريان أحكام شركة المساهمة داخلياً بين المؤسسين، وسريان أحكام **Adi Ortaklık** ومسؤولية المؤسسين **التضامنية (Müteselsil)** خارجياً تجاه الغير.",
    },
    {
      tr: "Noter onayından itibaren 3 ay içinde tüzel kişilik kazanılamamasının sonucu: Sicil müdürlüğü yazısı üzerine bankadaki pay bedelleri sahiplerine iade edilir (TTK md. 345).",
      ar: "أثر عدم اكتساب الشخصية الاعتبارية خلال **3 أشهر** من تصديق النوتر: يردّ البنك مبالغ الأسهم المودعة إلى أصحابها بموجب كتاب من مديرية السجل [[TTK md. 345]].",
    },
    {
      tr: "Tek pay sahipliği bildirim/tescil ihlalinin sonucu: Doğacak zararlardan bildirimde bulunmayan pay sahibi ile tescil ve ilan ettirmeyen yönetim kurulu sorumlu olur (TTK md. 338, f. 2).",
      ar: "أثر إهمال إخطار أو قيد المساهم الوحيد: مسؤولية المساهم الممتنع عن الإخطار ومجلس الإدارة الممتنع عن القيد والإعلان عن الأضرار الناشئة [[TTK md. 338, f. 2]].",
    },
    {
      tr: "Kuruluştan doğan sorumluluk hallerinin sonucu: Yaptırım tazminattır; şirket, doğrudan zarar gören ortak/alacaklılar (md. 553/1) veya tazminat şirkete verilmek üzere ortak (md. 555/1) merkez ticaret mahkemesinde dava açabilir.",
      ar: "أثر قيام مسؤولية التأسيس: الجزاء هو **Tazminat** أمام المحكمة التجارية بمقر الشركة، ترفعه الشركة أو المتضرر مباشرة أو أي مساهم لصالح خزينة الشركة [[TTK md. 553/1, 555/1]].",
    },
  ],

  istisnalar: [
    {
      tr: "Alacaklının ortağa başvuramaması: Şirketten alacağını alamayan alacaklı sermaye borcunu ödememiş ortağa başvuramaz; ifayı yalnız YK (md. 481/1), iflas idaresi veya tasfiye memurları (md. 542) isteyebilir.",
      ar: "عدم جواز رجوع الدائن على المساهم المتأخر: المطالبة بالحصة محصورة في **Yönetim Kurulu**، أو **İflas İdaresi**، أو **Tasfiye Memurları** فقط.",
    },
    {
      tr: "Sermaye olarak konulamayacak değerler (5 yasak): Hizmet edimleri, kişisel emek, ticari itibar, vadesi gelmemiş alacaklar ve üzerinde sınırlı ayni hak/haciz/tedbir bulunan ayınlar.",
      ar: "المحظورات الخمسة التي لا تصلح حصة في المساهمة: أداء الخدمات، العمل الشخصي، السمعة التجارية، الديون غير المستحقة الأجل، والأعيان المثقلة بحق عيني محدود أو حجز أو تدبير.",
    },
    {
      tr: "Halka arz taahhüdüyle kuruluşta %25 peşin ödeme istisnası: Halka arz edilecek nakdi payların md. 344’teki %25 peşin tutarı bankaya yatırılmaz; tamamı halka satış süresi sonunda satış hasılatından ödenir.",
      ar: "استثناء الإيداع النقدي المعجّل في التأسيس مع التعهد بالطرح العام: الأسهم النقدية المخصصة للطرح العام لا يُودع عنها **25%** مقدماً في البنك، بل تُسدد بالكامل من حصيلة البيع للجمهور.",
    },
    {
      tr: "Agio’da taksit istisnası: Nakdi payların itibari değerinin %75’i 24 ayda ödenebilirken, çıkarma primlerinin (agio) tamamı tescilden önce peşin ödenmek zorundadır (TTK md. 344/1).",
      ar: "استثناء علاوة الإصدار (**Agio**) من التقسيط: بينما يجوز تأجيل 75% من القيمة الاسمية لمدة 24 شهراً، يجب سداد كامل علاوة الإصدار **100% قبل القيد**.",
    },
    {
      tr: "Bakanlık izni istisnası ve sınırı: Kuruluşta serbesti esastır; yalnız Bakanlık tebliğiyle belirlenen A.Ş.’ler izne tabidir ve Bakanlık incelemesi sadece emredici hükümlere aykırılıkla sınırlıdır (TTK md. 333).",
      ar: "استثناء إذن الوزارة وحدوده: الإذن مطلوب فقط للشركات المحددة ببلاغ الوزارة (في التأسيس وتعديل العقد)، وتقتصر رقابة الوزارة على مخالفة النصوص الآمرة فقط [[TTK md. 333]].",
    },
    {
      tr: "Uzamış ceza zamanaşımı istisnası: Kuruluş sorumluluğunda 2 ve 5 yıllık zamanaşımı uygulanır; ancak fiil TCK’ya göre daha uzun dava zamanaşımına tabi bir suç oluşturuyorsa bu uzun süre uygulanır (TTK md. 560/1).",
      ar: "استثناء التقادم الجنائي الأطول: إذا شكّل الفعل الضار جريمة تخضع في **TCK** لتقادم أطول من السنتين والخمس سنوات، سرى التقادم الجنائي الأطول على دعوى التعويض [[TTK md. 560, f. 1]].",
    },
  ],

  maddeler: [
    {
      madde: "TTK md. 329, 355",
      tr: "Anonim şirketin tanımı, yalnız malvarlığıyla sorumluluğu, ortakların şirkete karşı sınırlı sorumluluğu ve tescille tüzel kişilik kazanması.",
      ar: "تعريف شركة المساهمة ومسؤوليتها بذمتها وحدها ومسؤولية المساهمين المحدودة تجاه الشركة واكتساب الشخصية الاعتبارية بالقيد.",
    },
    {
      madde: "TTK md. 332, f. 1",
      tr: "Asgari esas sermaye (250.000 TL), halka açık olmayan kayıtlı sermayeli A.Ş.’de başlangıç sermayesi (500.000 TL) ve kayıtlı sermayenin tüm A.Ş.’lerde uygulanabilmesi.",
      ar: "الحد الأدنى لرأس المال الأساسي (**250.000 TL**) والابتدائي لغير المفتوحة ذات رأس المال المسجّل (**500.000 TL**) وجواز نظام رأس المال المسجّل لكل المساهمات.",
    },
    {
      madde: "TTK md. 333",
      tr: "Gümrük ve Ticaret Bakanlığı tebliğiyle belirlenen A.Ş.’lerin kuruluş ve esas sözleşme değişikliklerinin Bakanlık iznine tabi olması (yalnız emredici hükümlere aykırılık denetimi).",
      ar: "خضوع الشركات المحددة ببلاغ وزارة الجمارك والتجارة لإذن الوزارة عند التأسيس وتعديل النظام الأساسي في حدود فحص النصوص الآمرة فقط.",
    },
    {
      madde: "TTK md. 334",
      tr: "Devlet kontrolü kapsamında kamu tüzel kişilerinin şirket organlarında temsilci bulundurması.",
      ar: "تعيين ممثل للهيئات العامة في أجهزة شركة المساهمة كإحدى صور الرقابة الحكومية الخارجية.",
    },
    {
      madde: "TTK md. 335 vd.",
      tr: "Yeni TTK’da yalnız ani kuruluş usulünün esas alınması ve noter onayı ile kuruluş süreci.",
      ar: "اعتماد نظام التأسيس الفوري (**Ani kuruluş**) وحده كأصل في قانون التجارة الجديد وتصديق النوتر.",
    },
    {
      madde: "TTK md. 337",
      tr: "Kurucu tanımı: Pay taahhüt edip esas sözleşmeyi imzalayan gerçek ve tüzel kişiler.",
      ar: "تعريف المؤسسين بأنهم الأشخاص الطبيعيون والاعتباريون الذين يتعهدون بأسهم ويوقّعون النظام الأساسي.",
    },
    {
      madde: "TTK md. 338, f. 1–2",
      tr: "Tek pay sahipli A.Ş. kuruluşu; pay sayısının bire düşmesinde 7 gün içinde YK’ya bildirim + 7 gün içinde tescil ve ilan (ad, yerleşim yeri, vatandaşlık) ve ihlalde sorumluluk.",
      ar: "جواز التأسيس بشخص واحد؛ وقاعدة **7 + 7 أيام** للإخطار والقيد عند هبوط المساهمين لواحد مع قيد الاسم والموطن والجنسية والمسؤولية عند المخالفة.",
    },
    {
      madde: "TTK md. 344, f. 1",
      tr: "Nakdi payların en az %25’inin tescilden önce, kalanının 24 ay içinde; çıkarma primlerinin (agio) tamamının tescilden önce ödenmesi.",
      ar: "دفع **25%** على الأقل من القيمة الاسمية النقدية قبل القيد والباقي خلال **24 شهراً**، ودفع كامل علاوة الإصدار (**Agio**) قبل القيد.",
    },
    {
      madde: "TTK md. 345",
      tr: "Nakdi ödemelerin özel banka hesabına yatırılması, banka mektubu ve noter onayından itibaren 3 ay içinde tüzel kişilik kazanılmazsa bedellerin sahiplerine iadesi.",
      ar: "إيداع المبالغ النقدية بحساب مصرفي خاص وإثباتها بخطاب مصرفي، وردّها لأصحابها إن لم تكتسب الشركة الشخصية الاعتبارية خلال **3 أشهر** من تصديق النوتر.",
    },
    {
      madde: "TTK md. 346",
      tr: "Kuruluş sırasında payların halka arz taahhüdü ile halka açık kuruluş.",
      ar: "التأسيس المفتوح للجمهور عبر التعهد بطرح الأسهم للاكتتاب العام بعد إتمام التأسيس.",
    },
    {
      madde: "TTK md. 354, f. 1",
      tr: "Bakanlık iznini veya noter onayını izleyen 30 gün içinde esas sözleşmenin tamamının merkez ticaret siciline tescili ve TTSG’de ilanı.",
      ar: "قيد كامل النظام الأساسي في السجل التجاري لمقر الشركة وإعلانه في **TTSG** خلال **30 يوماً** من الإذن أو تصديق النوتر.",
    },
    {
      madde: "TTK md. 421",
      tr: "Ortağın rızası dışında yeni bir sermaye taahhüdü altına sokulamaması (ek taahhüt yasağı).",
      ar: "حظر إخضاع المساهم لأي تعهد رأسمالي جديد دون رضاه وموافقته.",
    },
    {
      madde: "TTK md. 422, f. 1",
      tr: "Devlet kontrolü kapsamında genel kurullarda hükümet komiseri bulunma zorunluluğu.",
      ar: "إلزامية حضور مفوض الحكومة (**Hükümet komiseri**) في الجمعيات العامة كصورة من صور رقابة الدولة.",
    },
    {
      madde: "TTK md. 423",
      tr: "Çoğunluk ilkesi: Genel kurul kararlarının olumsuz oy verenleri ve toplantıya katılmayanları da bağlaması.",
      ar: "مبدأ الأغلبية وسريان قرارات الجمعية العامة بحق المصوتين بالرفض والغائبين.",
    },
    {
      madde: "TTK md. 476, f. 1",
      tr: "Payın asgari itibari (nominal) değerinin en az 1 kuruş olması.",
      ar: "الحد الأدنى للقيمة الاسمية للسهم الواحد وهو **قرش واحد (1 kuruş)**.",
    },
    {
      madde: "TTK md. 481, f. 1 & md. 542",
      tr: "Sermaye koyma borcunun ifasını yönetim kurulunun (md. 481/1), iflas idaresinin veya tasfiye memurlarının (md. 542) isteyebilmesi.",
      ar: "اختصاص مجلس الإدارة أو إدارة التفليسة أو المصفين دون الدائنين بالمطالبة بأداء حصة رأس المال.",
    },
    {
      madde: "TTK md. 530, f. 1",
      tr: "Devlet kontrolü kapsamında Bakanlık tarafından fesih davası açılabilmesi.",
      ar: "صلاحية الوزارة في رفع دعوى حل/فسخ الشركة كإحدى صور الرقابة الحكومية.",
    },
    {
      madde: "TTK md. 549, 550, 551",
      tr: "Kuruluş sorumluluğu nedenleri: Belgelerin doğru olmaması (549), esas sermaye hakkında yanlış beyanlar (550), değer biçilmesinde hile (551).",
      ar: "أسباب مسؤولية التأسيس الثلاثة: عدم صحة الوثائق (549)، البيانات الكاذبة عن رأس المال (550)، والغش في تقييم الحصص (551).",
    },
    {
      madde: "TTK md. 553, f. 1 & md. 555, f. 1",
      tr: "Sorumluluk davasını şirketin, doğrudan zarar gören ortak/alacaklının (553/1) ve şirket zararında tazminat şirkete verilmek üzere ortağın (555/1) açabilmesi.",
      ar: "أصحاب الحق في دعوى المسؤولية: الشركة والمتضررون مباشرة (553/1)، وأي شريك عند تضرر الشركة بشرط أداء التعويض للشركة (555/1).",
    },
    {
      madde: "TTK md. 560, f. 1",
      tr: "Kuruluş sorumluluğunda zamanaşımı: Öğrenmeden itibaren 2 yıl, fiilden itibaren her halde 5 yıl ve varsa TCK uzamış dava zamanaşımı.",
      ar: "تقادم دعوى مسؤولية التأسيس: **سنتان** من العلم، و**5 سنوات** من تاريخ الفعل، أو التقادم الجنائي الأطول في **TCK**.",
    },
  ],

  karsilastirmalar: [
    {
      tr: "Kapalı A.Ş. vs. Halka Açık A.Ş.: Kapalı A.Ş. TTK’ya tabidir; Halka açık A.Ş. (payları halka arz edilen veya ortağı 500’ü aşan) öncelikle SPK’ya, boşlukta TTK’ya tabidir (borsadakiler ayrıca borsa mevzuatına tabidir).",
      ar: "**Kapalı A.Ş.** تخضع لـ **TTK**؛ أما **Halka Açık A.Ş.** (المطروحة للجمهور أو التي يتجاوز مساهموها **500**) فتخضع أولاً لـ **SPK** ثم **TTK** عند الفراغ (والمتداولة بالبورصة تخضع أيضاً لتشريعات البورصة).",
    },
    {
      tr: "Esas (Sabit) Sermaye vs. Kayıtlı Sermaye Sistemi: Sabit sistemde en az sermaye 250.000 TL olup her artırım esas sözleşme değişikliğiyle GK tarafından yapılır; kayıtlı sistemde (halka açık olmayanda başlangıç en az 500.000 TL) tavana kadar artırımı YK, tavan artırımını GK yapar.",
      ar: "في **Sabit Sermaye** الحد الأدنى **250.000 TL** وكل زيادة بقرار **Genel Kurul**؛ وفي **Kayıtlı Sermaye** (الابتدائي لغير المفتوحة **500.000 TL**) يرفع **Yönetim Kurulu** رأس المال المصدَر حتى السقف وترفع **Genel Kurul** السقف.",
    },
    {
      tr: "Nakdi Kuruluş vs. Nitelikli Kuruluş: Nakdi kuruluşta sermayenin tamamı paradır; nitelikli kuruluşta ayın sermaye, mal devralınması veya kurucu/YK üyelerine özel menfaat vardır ve mahkeme bilirkişisi değer biçer.",
      ar: "في **Nakdi Kuruluş** كل رأس المال نقود؛ وفي **Nitelikli Kuruluş** توجد حصة عينية أو شراء أموال للشركة أو مزايا خاصة للمؤسسين/الإدارة مع تقييم خبير المحكمة.",
    },
    {
      tr: "Normal Ani Kuruluş vs. Halka Arz Taahhütlü Kuruluş: Normal ani kuruluşta nakdi payların en az %25’i tescilden önce bankaya yatırılır; halka arz taahhütlü kuruluşta halka arz edilecek paylar için %25 peşin yatırılmaz, satış hasılatından ödenir.",
      ar: "في التأسيس الفوري العادي يُودع **25%** من الأسهم النقدية قبل القيد؛ أما في التأسيس مع التعهد بالطرح العام فلا يُودع **25%** عن أسهم الطرح بل تُسدد من حصيلة البيع للجمهور.",
    },
    {
      tr: "Ön Şirkette İç İlişki vs. Dış İlişki: Kurucular arasındaki iç ilişkide anonim şirket hükümleri; üçüncü kişilerle dış ilişkide adi ortaklık hükümleri (müteselsil sorumluluk) uygulanır.",
      ar: "في **Ön Şirket**: تطبق داخلياً بين المؤسسين أحكام **Anonim Şirket**، وخارجياً تجاه الغير أحكام **Adi Ortaklık** (المسؤولية التضامنية).",
    },
  ],

  ezber: [
    {
      tr: "Sermaye ve pay rakamları: Sabit sermaye en az 250.000 TL | Halka açık olmayan kayıtlı sermaye en az 500.000 TL (md. 332/1) | Payın asgari itibari değeri = 1 kuruş (md. 476/1).",
      ar: "أرقام رأس المال والسهم: الثابت = **250.000 TL** | المسجّل لغير المفتوحة = **500.000 TL** [[TTK md. 332/1]] | القيمة الاسمية الدنيا للسهم = **1 kuruş** [[TTK md. 476/1]].",
    },
    {
      tr: "Ödeme oran ve süreleri: İtibari değerin en az %25’i tescilden önce + kalan %75’i 24 ay içinde | Agio (çıkarma primi) = %100 tescilden önce (md. 344/1).",
      ar: "نسب ومدد الدفع: **25%** على الأقل قبل القيد + الباقي خلال **24 شهراً** | علاوة الإصدار (**Agio**) = **100% قبل القيد** [[TTK md. 344/1]].",
    },
    {
      tr: "Halka açık sayılma eşiği: Pay sahibi sayısı 500’ü aşan A.Ş. (eski düzenlemede 250 idi) → öncelikle SPK, boşlukta TTK uygulanır.",
      ar: "عتبة الانفتاح الحكمي للجمهور: تجاوز **500 مساهم** (كانت سابقاً 250) ← أولوية تطبيق **SPK** ثم **TTK**.",
    },
    {
      tr: "Kritik süreler tablosu: Tek pay sahipliği bildirimi = 7 gün + tescil/ilan = 7 gün (md. 338/2) | Tescil ve TTSG ilanı = 30 gün (md. 354/1) | Tüzel kişilik kazanılmazsa bankadan para iadesi = 3 ay (md. 345).",
      ar: "جدول المواعيد الحاسمة: إخطار المساهم الوحيد = **7 أيام** + قيده = **7 أيام** | طلب القيد والإعلان = **30 يوماً** | استرداد المال من البنك عند عدم اكتساب الشخصية الاعتبارية = **3 أشهر** من تصديق النوتر.",
    },
    {
      tr: "Sermaye borcunu isteyebilen 3 merci: 1) Yönetim kurulu (md. 481/1), 2) İflas idaresi, 3) Tasfiye memurları (md. 542) — Şirket alacaklısı isteyemez!",
      ar: "الجهات الثلاث التي تطالب بالحصة غير المدفوعة: **Yönetim Kurulu**، **İflas İdaresi**، **Tasfiye Memurları** — ولا يملك دائن الشركة ذلك!",
    },
    {
      tr: "Kuruluş sorumluluğu maddeleri ve zamanaşımı: 549 (belgeler), 550 (yanlış beyan), 551 (değerlemede hile) | Zamanaşımı: 2 yıl (öğrenmeden) / 5 yıl (fiilden) / TCK uzamış ceza zamanaşımı (md. 560/1).",
      ar: "مواد وتقادم مسؤولية التأسيس: **549** (الوثائق)، **550** (البيانات الكاذبة)، **551** (الغش بالتقييم) | التقادم: **سنتان** من العلم / **5 سنوات** من الفعل / التقادم الجنائي الأطول [[TTK md. 560/1]].",
    },
  ],

  summaries: [
    {
      topicId: "f5-t1",
      points: [
        "**Anonim Şirket** رأسمالها محدد ومقسم لأسهم، مسؤولة بذمتها وحدها، ومساهموها مسؤولون بحصصهم تجاه الشركة فقط [[TTK md. 329, 355]].",
        "الحد الأدنى لرأس المال النقدي **250.000 TL**، وفي نظام رأس المال المسجّل لغير المفتوحة للجمهور **500.000 TL** [[TTK md. 332, f. 1]].",
        "يُتعهد بكامل رأس المال عند التأسيس، ويُدفع **25%** على الأقل قبل القيد والباقي خلال **24 شهراً** بعد القيد.",
        "الحد الأدنى للقيمة الاسمية للسهم الواحد هو **1 kuruş** [[TTK md. 476, f. 1]].",
      ],
    },
    {
      topicId: "f5-t2",
      points: [
        "يرجع دائنو الشركة على **Anonim Şirket** وحدها وهي مسؤولة بكامل ذمتها المالية.",
        "إيفاء الشريك بحصته ينهي مسؤوليته المحدودة، ولا يجوز فرض تعهد رأسمالي جديد عليه دون رضاه [[TTK md. 421]].",
        "لا يملك دائن الشركة مطالبة المساهم المتأخر عن دفع حصته مباشرةً.",
        "المطالبة بالحصة محصورة في: **Yönetim Kurulu** [[TTK md. 481/1]]، أو **İflas İdaresi**، أو **Tasfiye Memurları** [[TTK md. 542]].",
      ],
    },
    {
      topicId: "f5-t3",
      points: [
        "تنقسم المساهمة إلى **Kapalı** (عائلية/قليلة الشركاء غالباً) و**Halka Açık** (تخضع أولاً لـ **SPK** وعند الفراغ لـ **TTK**).",
        "تكون الشركة مفتوحة بطرح أسهمها للجمهور عند التأسيس [[TTK md. 346]] أو زيادة رأس المال، أو حكماً إذا تجاوز عدد مساهميها **500** (كان 250 قديماً).",
        "تنقسم المفتوحة للجمهور إلى متداولة في البورصة (تخضع إضافياً لتشريعات ورقابة البورصة) وغير متداولة فيها.",
      ],
    },
    {
      topicId: "f5-t4",
      points: [
        "في **Esas (Sabit) Sermaye Sistemi** تتطلب زيادة رأس المال تعديل النظام الأساسي بقرار من **Genel Kurul**.",
        "في **Yeni TTK** يجوز تطبيق **Kayıtlı Sermaye Sistemi** في الشركات المفتوحة وغير المفتوحة معاً [[TTK md. 332, f. 1]].",
        "يرفع **Yönetim Kurulu** رأس المال المصدَر (**Çıkarılmış sermaye**) حتى السقف (**Tavan sermaye**)، بينما ترفع **Genel Kurul** السقف؛ و**Başlangıç sermayesi** هو رأس المال المصدَر عند البداية.",
      ],
    },
    {
      topicId: "f5-t5",
      points: [
        "تُدار الشركة بمبدأ الأغلبية (**Çoğunluk ilkesi**): قرارات أغلبية الجمعية العامة تلزم المعارضين والغائبين [[TTK md. 423]].",
        "ينتفع المساهمون بالحقوق المالية والإدارية (كحق التصويت) بنسبة أسهمهم (**Orantılı yararlanma ilkesi**).",
        "تخضع لرقابة الدولة الخارجية عبر: ممثل بالأجهزة [[TTK md. 334]]، إذن التأسيس، مفوض الحكومة [[TTK md. 422/1]]، دعوى الفسخ الوزارية [[TTK md. 530/1]]، ورقابة **SPK**.",
      ],
    },
    {
      topicId: "f5-t6",
      points: [
        "ألغى **Yeni TTK** التأسيس التدريجي (**Tedrici kuruluş**) واعتمد **Ani kuruluş** وحده كأصل [[TTK md. 335 vd.]].",
        "يكون التأسيس الفوري **Nakdi** إذا كان كل رأس المال نقوداً فحسب.",
        "ويكون **Nitelikli** في 3 حالات: تقديم حصة عينية (يقدّرها خبير المحكمة)، أو شراء أموال لحساب الشركة، أو منح منافع خاصة للمؤسسين/أعضاء مجلس الإدارة.",
      ],
    },
    {
      topicId: "f5-t7",
      points: [
        "المؤسس هو من يتعهد بأسهم ويوقّع النظام الأساسي [[TTK md. 337]]، ويكفي مؤسس واحد لتأسيس الشركة واستمرارها [[TTK md. 338/1]].",
        "إذا انخفض عدد المساهمين إلى واحد (غير الشركة): يخطر المستحوذ مجلس الإدارة كتابةً خلال **7 أيام**، ويقيده ويعلنه المجلس خلال **7 أيام** مع الاسم والموطن والجنسية تحت طائلة المسؤولية [[TTK md. 338/2]].",
        "يصح أن يكون المؤسس شخصاً طبيعياً أو اعتبارياً (خاصاً أو عاماً) وطنياً أو أجنبياً.",
      ],
    },
    {
      topicId: "f5-t8",
      points: [
        "يصح تقديم الأموال (بما فيها الملكية الفكرية والبيئات الافتراضية) حصة عينية إن خلت من حق عيني محدود/حجز/تدبير وكانت قابلة للتقويم نقداً وللانتقال.",
        "يمتنع تقديم الخدمات، العمل الشخصي، السمعة التجارية، الديون غير المستحقة الأجل، والأعيان المثقلة؛ وتقيّم الأعيان بخبراء تعيّنهم **Asliye Ticaret Mahkemesi** بمقر الشركة.",
        "في **Ön Şirket** (بعد تصديق النوتر وقبل القيد المنشئ): تطبق داخلياً أحكام **A.Ş.** وخارجياً أحكام **Adi Ortaklık** (مسؤولية تضامنية للمؤسسين).",
      ],
    },
    {
      topicId: "f5-t9",
      points: [
        "يُدفع 25% من الأسهم النقدية قبل القيد والباقي خلال 24 شهراً، وكامل **Agio** قبل القيد [[TTK md. 344/1]] في حساب مصرفي خاص يُثبت بـ **Banka mektubu**؛ ويُرد المال إن لم تكتسب الشخصية الاعتبارية خلال **3 أشهر** من تصديق النوتر [[TTK md. 345]].",
        "تخضع الشركات المحددة ببلاغ وزارة الجمارك والتجارة لإذنها في التأسيس وتعديل العقد لفحص النصوص الآمرة فقط [[TTK md. 333]].",
        "يُطلب القيد والإعلان في **TTSG** خلال **30 يوماً** من الإذن أو تصديق النوتر [[TTK md. 354/1, 335/1]].",
        "في التأسيس مع التعهد بالطرح العام لا يُودع 25% مقدماً عن أسهم الطرح، بل تُسدد من حصيلة البيع للجمهور تحت إشراف **SPK**.",
      ],
    },
    {
      topicId: "f5-t10",
      points: [
        "أسباب مسؤولية التأسيس: عدم صحة الوثائق [[TTK md. 549]]، بيانات خاطئة عن رأس المال [[TTK md. 550]]، والغش في التقييم [[TTK md. 551]].",
        "الجزاء هو التعويض أمام المحكمة التجارية بمقر الشركة؛ ترفعه الشركة أو المتضرر مباشرة [[TTK md. 553/1]] أو أي شريك على أن يُؤدى التعويض للشركة [[TTK md. 555/1]].",
        "التقادم: **سنتان** من العلم بالضرر والمسؤول، و**5 سنوات** من تاريخ الفعل في كل حال، أو التقادم الجنائي الأطول وفق **TCK** [[TTK md. 560/1]].",
      ],
    },
  ],
};
