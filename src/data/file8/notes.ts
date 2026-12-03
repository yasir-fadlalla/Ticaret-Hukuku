import type { ExamNotes } from '../types';

// STAGE 3 – Sınav Notları · File 8 (Slayt 17)
export const file8Notes: ExamNotes = {
  tanimlar: [
    { tr: 'Menkul kıymet (eski SPK md. 3/2): Ortaklık veya alacaklılık hakkı sağlayan, seri halinde çıkarılan, misli nitelikte yatırım aracı kıymetli evraktır.', ar: '**Menkul Kıymet**: ورقة مالية استثمارية مثلية تصدر في سلاسل.' },
    { tr: 'Bağlı nama yazılı senet (md. 492/1): Esas sözleşmeyle devrinin pay defterine kaydı şirket onayına bağlanan nama yazılı pay senedidir.', ar: '**Bağlı Nama Yazılı Senet**: سهم اسمي مقيد التداول بنص في النظام الأساسي.' },
    { tr: 'İbra (md. 558/2): Menfi borç ikrarı niteliğinde olup yapılan işlemlerin hukuka ve işin gereğine uygun olduğunun genel kurulca beyanıdır.', ar: '**İbra**: إقرار سلبي بعدم المديونية يصدر من الجمعية العامة.' },
  ],
  kavramlar: [
    { tr: 'Çıplak pay: Henüz pay senedine bağlanmamış ve kaydi sisteme girmemiş paydır.', ar: '**Çıplak Pay**: الحصة التي لم يصدر بها صك سهم بعد.' },
    { tr: 'Kanuni bağlam (md. 491/2): Bedeli tamamen ödenmemiş nama yazılı payların devrinin şirket onayına tabi olmasıdır.', ar: '**Kanuni Bağlam**: القيد القانوني على تداول السهم الاسمي غير المسدد بالكامل.' },
    { tr: 'Ciro (tam / beyaz): Nama yazılı pay senedi üzerine yapılan devir açıklamasıdır.', ar: '**Ciro**: التظهير التام أو على بياض على صك السهم الاسمي.' },
  ],
  sartlar: [
    { tr: 'Hamiline yazılı pay senedi çıkarılabilmesi için pay bedellerinin tamamen ödenmiş olması şarttır (md. 484/1).', ar: 'يشترط تمام سداد القيمة لإصدار السهم لحامله [[md. 484, f. 1]].' },
    { tr: 'Nama yazılı pay devrinin şirkete karşı hüküm ifade etmesi için ciro + teslim + pay defterine kayıt gerekir.', ar: 'يلزم لنفاذ تداول السهم الاسمي تجاه الشركة القيد في **Pay Defteri**.' },
    { tr: 'Kuruluş ve sermaye artırımından doğan sorumlulukta sulh ve ibra için tescilden itibaren 4 yıl geçmesi şarttır (md. 559).', ar: 'شرط مضي 4 سنوات من القيد لجواز الصلح والإبراء [[md. 559]].' },
  ],
  sonuclar: [
    { tr: 'Bedeli tamamen ödenmeden çıkarılan hamiline yazılı pay senetleri geçersizdir.', ar: 'يبطل السهم لحامله الصادر قبل سداد كامل قيمته.' },
    { tr: 'İbra kararı genel kurul kararıyla kaldırılamaz; diğer pay sahiplerinin dava hakkı 6 ay geçmekle düşer (md. 558/2).', ar: 'لا يُلغى الإبراء بقرار جمعية لاحق، ويسقط حق باقي المساهمين بعد 6 أشهر.' },
  ],
  istisnalar: [
    { tr: 'Hamiline yazılı pay senetlerinde bağlam kuralı öngörülemez ve pay defterine kaydedilmezler.', ar: 'لا قيود تداول ولا قيد في دفتر الأسهم بالنسبة للأسهم لحاملها.' },
    { tr: 'Sorumluluk fiili cezayı gerektiriyor ve TCK’da daha uzun dava zamanaşımı varsa, 2/5 yıl yerine ceza zamanaşımı uygulanır (md. 560).', ar: 'سريان التقادم الجنائي الأطول في دعوى المسؤولية [[md. 560]].' },
  ],
  maddeler: [
    { madde: 'TTK md. 484, f. 1 & 485', tr: 'Nama/hamiline pay senetleri, bedeli ödenmeden hamiline yasağı ve tür dönüştürme.', ar: 'أنواع صكوك الأسهم وتحويلها وحظر إصدار السهم لحامله قبل تمام السداد.' },
    { madde: 'TTK md. 486, f. 2-3', tr: 'Hamiline senetlerin 3 ay içinde basımı; nama senetlerin %10 azınlık istemiyle basımı.', ar: 'مواعيد وشروط إلزامية طباعة صكوك الأسهم.' },
    { madde: 'TTK md. 489 & 490, f. 2', tr: 'Hamiline senetlerin yalnız zilyetliğin nakliyle, nama senetlerin ciro ve teslimle devri.', ar: 'طرق تداول الأسهم لحاملها والأسهم الاسمية.' },
    { madde: 'TTK md. 491, f. 1-2 & 492, f. 1', tr: 'Ödenmemiş pay devri (kanuni bağlam) ve esas sözleşmesel bağlam kuralları.', ar: 'القيد القانوني والقيد النظامي على تداول الأسهم.' },
    { madde: 'TTK md. 558, f. 2', tr: 'İbra kararının geri alınamaması ve diğer pay sahiplerinin 6 aylık hak düşürücü süresi.', ar: 'آثار قرار الإبراء وسقوط حق الدعوى بعد 6 أشهر.' },
    { madde: 'TTK md. 559', tr: 'Tescilden 4 yıl geçmedikçe kuruluş/artırım sorumluluğunda sulh ve ibra yasağı + azınlık vetosu.', ar: 'حظر الإبراء لمدة 4 سنوات وحق الأقلية في منعه.' },
    { madde: 'TTK md. 560', tr: 'Sorumluluk davasında 2 yıl / 5 yıl ve uzamış ceza zamanaşımı.', ar: 'تقادم دعوى المسؤولية.' },
  ],
  karsilastirmalar: [
    { tr: 'Hamiline vs. Nama: 3 ay içinde basım / yalnız teslimle devir / pay defteri ve bağlam yok ↔ %10 azınlık isterse basım / ciro + teslim + pay defteri / kanuni ve sözleşmesel bağlam var.', ar: 'مقارنة شاملة بين السهم لحامله والسهم الاسمي.' },
  ],
  ezber: [
    { tr: 'Hamiline pay basım süresi: Bedelin tamamen ödenmesinden itibaren 3 ay (md. 486/2).', ar: 'طباعة الأسهم لحاملها خلال **3 أشهر** من تمام السداد.' },
    { tr: 'Nama pay basım şartı: %10 azınlık talebi (md. 486/3).', ar: 'طباعة الأسهم الاسمية بطلب **10%** أقلية.' },
    { tr: 'İbra sonrası diğer pay sahiplerinin dava süresi: 6 ay (md. 558/2).', ar: 'سقوط حق باقي المساهمين بعد **6 أشهر** من الإبراء.' },
    { tr: 'Kuruluş/sermaye artırımı sulh ve ibra yasağı: Tescilden itibaren 4 yıl (md. 559).', ar: 'حظر الإبراء والصلح لمدة **4 سنوات** من القيد.' },
    { tr: 'Sorumluluk davası zamanaşımı: Öğrenmeden 2 yıl, her halde fiilden 5 yıl veya daha uzun ceza zamanaşımı (md. 560).', ar: 'تقادم دعوى المسؤولية: **سنتان / 5 سنوات / الجنائي الأطول**.' },
  ],
  summaries: [
    { topicId: 'f8-t1', points: ['الأسهم إما **Nama** أو **Hamiline** [[md. 484/1]]، ويبطل إصدار **Hamiline** قبل سداد كامل القيمة، والتحويل بينهما بتعديل النظام الأساسي [[md. 485]].'] },
    { topicId: 'f8-t2', points: ['طباعة **Hamiline** إلزامية خلال **3 أشهر** من تمام السداد [[md. 486/2]]؛ وطباعة **Nama** إلزامية بطلب **10%** أقلية [[md. 486/3]].'] },
    { topicId: 'f8-t3', points: ['المجردة المدفوعة: حوالة مكتوبة؛ غير المدفوعة: + موافقة الشركة؛ **Hamiline**: تسليم فقط [[md. 489]]؛ **Nama**: تظهير + تسليم [[md. 490/2]].'] },
    { topicId: 'f8-t4', points: ['تداول **Nama** يسري تجاه الشركة بالقيد في **Pay Defteri** ويقبل **Kanuni Bağlam** [[md. 491/2]] و**Sözleşmesel Bağlam** [[md. 492/1]]؛ ولا bağlam ولا دفتر للـ**Hamiline**.'] },
    { topicId: 'f8-t5', points: ['**İbra** إقرار سلبي لا يُلغى بقرار جمعية لاحق [[md. 558/2]]؛ يسقط حق الباقين بعد **6 أشهر**.'] },
    { topicId: 'f8-t6', points: ['تقادم المسؤولية **2 / 5 سنوات** أو الجنائي الأطول [[md. 560]]؛ ويُحظر الصلح والإبراء في التأسيس وزيادة رأس المال **4 سنوات** من القيد [[md. 559]].'] },
  ],
};
