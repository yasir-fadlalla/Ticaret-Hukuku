import type { ExamNotes } from '../types';

// STAGE 3 – Sınav Notları · File 4 (Slayt 13: Komandit Şirket)
export const file4Notes: ExamNotes = {
  tanimlar: [
    { tr: 'Adi komandit şirket: Bir veya birkaç ortağın sorumluluğu sınırsız (komandite), diğerlerinin sorumluluğu belirli bir sermaye ile sınırlı (komanditer) olan ticaret şirketidir (TTK md. 304/1).', ar: '**Adi Komandit Şirket**: شركة تجارية تضم شريكاً متضامناً غير محدود المسؤولية وشريكاً موصياً محدود المسؤولية [[TTK md. 304, f. 1]].' },
    { tr: 'Komandite ortak: Şirket borçlarından sınırsız, şahsen, müteselsilen ve ikinci derecede sorumlu gerçek kişi ortaktır.', ar: '**Komandite Ortak** (الشريك المتضامن): شخص طبيعي مسؤول بلا حدود كشريك التضامن.' },
    { tr: 'Komanditer ortak: Taahhüt ettiği sermaye miktarıyla sınırlı sorumlu, yönetim ve temsil yetkisi olmayan ortaktır.', ar: '**Komanditer Ortak** (الشريك الموصي): محدود المسؤولية بحصته ولا يدير ولا يمثل الشركة.' },
  ],
  kavramlar: [
    { tr: 'İki zorunlu ortak türü: En az 1 komandite + en az 1 komanditer ortak.', ar: 'يلزم وجود نوعين على الأقل عند التأسيس: شريك متضامن + شريك موصٍ.' },
    { tr: 'Tacir yardımcısı sıfatı: Komanditerin ticari temsilci, ticari vekil veya ticari memur olarak atanabilmesi (TTK md. 318/2).', ar: 'جواز تعيين الموصي مساعداً للتاجر (ممثل/وكيل/موظف تجاري) [[TTK md. 318, f. 2]].' },
    { tr: 'Sorumluluğun genişlemesi: Komanditerin 5 özel halde sınırlı sorumluluk korumasını aşması.', ar: 'اتساع مسؤولية الشريك الموصي في 5 حالات قانونية خاصة.' },
  ],
  sartlar: [
    { tr: 'Komandite ortak mutlaka gerçek kişi olmalıdır; komanditer gerçek veya tüzel kişi olabilir (TTK md. 304/3).', ar: 'المتضامن طبيعي حصراً، والموصي طبيعي أو اعتباري [[TTK md. 304, f. 3]].' },
    { tr: 'Komanditer yalnız nakdi ve ayni sermaye koyabilir; emek ve ticari itibar koyamaz (TTK md. 307/2).', ar: 'لا يقدم الموصي عملاً ولا سمعة تجارية [[TTK md. 307, f. 2]].' },
    { tr: 'Ticaret unvanında yalnız komandite ortakların adı ve soyadı yer alabilir.', ar: 'يقتصر العنوان التجاري على أسماء المتضامنين فقط.' },
  ],
  sonuclar: [
    { tr: 'Unvanda komanditerin adı yer alırsa unvan geçersiz olmaz; komanditer 3. kişilere karşı komandite gibi sorumlu olur (TTK md. 320/1).', ar: 'ذِكر اسم الموصي في العنوان لا يُبطل العنوان بل يجعله مسؤولاً كمتضامن تجاه الغير [[TTK md. 320, f. 1]].' },
    { tr: 'Komanditer taahhüt ettiği sermaye borcunu ifa etmişse şirket borçlarından sorumluluğu kalmaz (TTK md. 319/1).', ar: 'إذا أوفى الموصي بكامل حصته برئت ذمته نهائياً [[TTK md. 319, f. 1]].' },
  ],
  istisnalar: [
    { tr: 'Komanditer yönetim ve itiraz hakkına sahip değilken, olağanüstü ve yapısal işlemlerde (sözleşme değişikliği, birleşme, bölünme, tür değiştirme, ortak alma-çıkarma, pay devri) oy hakkına sahiptir.', ar: 'يُستثنى من حرمان الموصي من الإدارة حقُّه في التصويت في التغييرات الهيكلية والأساسية.' },
    { tr: 'Komanditer ortaklık sıfatıyla temsil edemese de ticari temsilci/vekil/memur sıfatıyla atanabilir (TTK md. 318/2).', ar: 'يجوز تمثيل الموصي للشركة بصفته مساعداً للتاجر لا بصفته شريكاً [[TTK md. 318, f. 2]].' },
  ],
  maddeler: [
    { madde: 'TTK md. 304, f. 1 & f. 3', tr: 'Adi komandit şirketin tanımı (f. 1); komanditenin gerçek kişi, komanditerin gerçek/tüzel kişi olabilmesi (f. 3).', ar: 'تعريف شركة التوصية العادية وصفة الشريكين.' },
    { madde: 'TTK md. 307, f. 2', tr: 'Komanditerin emek ve ticari itibarını sermaye koyamaması.', ar: 'حظر تقديم العمل والسمعة التجارية من الموصي.' },
    { madde: 'TTK md. 309, f. 2-3', tr: 'Yönetimin yalnız komanditelere ait olması ve komanditerin itiraz hakkının bulunmaması.', ar: 'حصر الإدارة في المتضامنين ومنع اعتراض الموصي.' },
    { madde: 'TTK md. 311', tr: 'Komanditer ortakların rekabet yasağına tabi olmaması.', ar: 'إعفاء الشريك الموصي من حظر المنافسة.' },
    { madde: 'TTK md. 318, f. 1-2', tr: 'Temsilin komanditelere ait olması; komanditerin tacir yardımcısı atanabilmesi.', ar: 'التمثيل للمتضامنين وجواز تعيين الموصي مساعداً للتاجر.' },
    { madde: 'TTK md. 319, f. 1', tr: 'Komanditerin taahhüt ettiği sermaye ile sınırlı sorumluluğu.', ar: 'تحديد مسؤولية الموصي بمقدار حصته.' },
    { madde: 'TTK md. 320, f. 1', tr: 'Adı unvanda yer alan komanditerin 3. kişilere karşı komandite gibi sorumlu olması.', ar: 'مسؤولية الموصي كمتضامن عند إدراج اسمه في العنوان التجاري.' },
  ],
  karsilastirmalar: [
    { tr: 'Komandite vs. Komanditer: Gerçek kişi / Emek koyabilir / Yönetir ve temsil eder / Rekabet yasağı var / Sınırsız 2. derece sorumlu ↔ Gerçek veya tüzel kişi / Emek koyamaz / Yönetemez, itiraz edemez / Rekabet yasağı yok / Sermayesiyle sınırlı sorumlu.', ar: 'المقارنة الشاملة بين المتضامن والموصي في 5 أوجه أساسية.' },
  ],
  ezber: [
    { tr: 'Asgari ortak: 2 kişi (en az 1 komandite + en az 1 komanditer).', ar: 'الحد الأدنى: شريكان (متضامن واحد + موصٍ واحد على الأقل).' },
    { tr: 'Tüzel kişi ortak: Sadece komanditer olabilir (TTK md. 304/3).', ar: 'الشخص الاعتباري يجوز أن يكون **Komanditer** فقط.' },
    { tr: 'Rekabet yasağı: Komandite TABİ, Komanditer TABİ DEĞİL (TTK md. 311).', ar: 'الموصي غير خاضع لحظر المنافسة [[TTK md. 311]].' },
    { tr: 'Unvanda komanditer adı: Unvan GEÇERLİ, komanditer 3. kişilere karşı komandite gibi sorumlu (TTK md. 320/1).', ar: 'اسم الموصي في العنوان: العنوان صحيح والموصي يسأل كمتضامن.' },
    { tr: 'Komanditerin sorumluluğunun genişlediği 5 hal: Unvanda ad, sıfatını açıklamadan işlem, tescilden önce işlem, sermayeye fazla değer biçilmesi, daha fazla tutarda yazılı taahhüt.', ar: 'الحالات الخمس لتوسع مسؤولية الشريك الموصي.' },
  ],
  summaries: [
    { topicId: 'f4-t1', points: ['**Adi Komandit Şirket** [[TTK md. 304/1]] تشبه التضامن، والفارق الجوهري هو وجود **Komanditer Ortak** محدود المسؤولية.'] },
    { topicId: 'f4-t2', points: ['**Komandite**: طبيعي فقط، يقدم العمل، يدير ويمثل، يخضع للمنافسة.', '**Komanditer**: طبيعي أو اعتباري، لا يقدم عملاً، لا يدير، لا يخضع للمنافسة.'] },
    { topicId: 'f4-t3', points: ['العنوان التجاري يضم أسماء المتضامنين فقط؛ إدراج اسم الموصي لا يُبطل العنوان لكنه يُلزم الموصي كمتضامن [[TTK md. 320/1]].'] },
    { topicId: 'f4-t4', points: ['الإدارة للمتضامنين فقط [[md. 309/2]]، لا اعتراض للموصي [[md. 309/3]]، لكنه يصوت في القرارات الهيكلية.'] },
    { topicId: 'f4-t5', points: ['التمثيل للمتضامنين [[md. 318/1]]؛ يجوز تعيين الموصي **Ticari Temsilci / Vekil / Memur** بصفته مساعداً للتاجر [[md. 318/2]].'] },
    { topicId: 'f4-t6', points: ['المتضامن: مسؤولية غير محدودة وتضامنية ومن الدرجة الثانية.', 'الموصي: مسؤول بقدر حصته غير المدفوعة فقط [[md. 319/1]].'] },
    { topicId: 'f4-t7', points: ['تتسع مسؤولية الموصي في 5 حالات: اسمه في العنوان، التعاقد دون بيان صفته، معاملات قبل القيد، المبالغة في تقييم الحصة، والتعهد الكتابي بمبلغ أكبر.'] },
  ],
};
