# مصادر القراءة والتحميل لكل كتاب (بعد التحقق من فتح كل رابط).
# النوع: pdf = تحميل/قراءة PDF ، read = قراءة أونلاين ، more = نسخ أخرى
IH='https://islamhouse.com/ar/books/%s/'
D1='https://d1.islamhouse.com/data/ar/'
T='https://turath.io/book/%s'
SH='https://shamela.ws/book/%s'
SN='https://sunnah.com/%s'
R_IH='قراءة أونلاين وتنزيل في دار الإسلام (IslamHouse)'
SRC={
 # ---- ملفات مستضافة هنا من دار الإسلام (نسخة مفتوحة للنشر مع ذكر المصدر) ----
 'tawhid':[('read',R_IH,IH%1898)],
 'qawaid4':[('read',R_IH,IH%497019),('read','قراءة أونلاين في تراث (ضمن مجموع الأصول الثلاثة والقواعد الأربع)',T%239)],
 'kashf':[('read',R_IH,IH%1875)],
 'nawaqid':[('read',R_IH,'https://islamhouse.com/ar/articles/497020/')],
 'wasitiyya':[('read',R_IH,IH%1880)],
 'lumah':[('read',R_IH,IH%111041)],
 'bayquniyya':[('read',R_IH,IH%2832483)],
 'waraqat':[('read',R_IH,IH%244320),('read','قراءة أونلاين في المكتبة الشاملة',SH%6297)],
 'alfiyya':[('read',R_IH,IH%2794460),('read','قراءة أونلاين في المكتبة الشاملة',SH%8522)],
 'umdah':[('read',R_IH,IH%2833499),('read','قراءة أونلاين في المكتبة الشاملة',SH%6075)],
 'bulugh':[('read',R_IH,IH%2827180),('read','قراءة أونلاين (sunnah.com)',SN%'bulugh'),('read','قراءة أونلاين في المكتبة الشاملة',SH%9111)],
 'zad_mustaqni':[('read',R_IH,IH%2832686),('read','قراءة أونلاين في المكتبة الشاملة',SH%11230),('more','صفحة الكتاب لدى إثراء المتون (النشرة التعليمية والمعاينة)','https://ithraa.sa/projects/zad-al-mustaqni')],
 'umdat_fiqh':[('read',R_IH,IH%2832689),('read','قراءة أونلاين في المكتبة الشاملة',SH%11315)],
 'usul3':[('read','قراءة أونلاين في تراث (ضمن مجموع الأصول الثلاثة والقواعد الأربع)',T%239)],
 'arbaeen':[('read','قراءة أونلاين (sunnah.com)',SN%'nawawi40')],
 'nukhba':[],'ajurrumiyya':[],
 # ---- روابط خارجية (لا نستضيف الملف) ----
 'tahawiyya':[('pdf','المتن مع تعليقات مختصرة (PDF) — دار الإسلام',D1+'ih_books/single_01/ar_Brief_Explaining_of_Altahaweia.pdf'),('read','المتن بتعليق الشيخ ابن باز (الموقع الرسمي)','BTAH'),('read','قراءة المتن في تراث',T%1002926)],
 'fathmajeed':[('pdf','قراءة وتحميل PDF في تراث',T%2386)],
 'tadmuriyya':[('pdf','التدمرية مع شرح «التحفة المهدية» (PDF) — دار الإسلام',D1+'ih_books/single3/ar_tadmorih_Mahdi.pdf'),('read','قراءة الرسالة في تراث',T%1002996)],
 'iman':[('pdf','قراءة وتحميل PDF في تراث',T%7564)],
 'hadi':[('pdf','الجزء الأول (PDF) — موقع الإمام ابن القيم','https://www.ibnalqayem.net/books/031-1.pdf'),('pdf','الجزء الثاني (PDF) — موقع الإمام ابن القيم','https://www.ibnalqayem.net/books/031-2.pdf'),('read','قراءة أونلاين في تراث',T%13652)],
 'bukhari':[('pdf','تحميل PDF كامل (39 م.ب) — دار الإسلام',D1+'ih_books/single_01/ar_Sahih_AlBukhari.pdf'),('read','قراءة أونلاين (sunnah.com)',SN%'bukhari'),('more','قراءة وتحميل في تراث (الطبعة السلطانية)',T%1681)],
 'muslim':[('pdf','قراءة وتحميل PDF في تراث',T%1727),('read','قراءة أونلاين (sunnah.com)',SN%'muslim')],
 'abudawud':[('pdf','تحميل PDF كامل (25 م.ب) — دار الإسلام',D1+'ih_books/single_01/ar_Sunan_Abi_Dawud.pdf'),('read','قراءة أونلاين (sunnah.com)',SN%'abudawud')],
 'tirmidhi':[('pdf','قراءة وتحميل PDF في تراث',T%7895),('read','قراءة أونلاين (sunnah.com)',SN%'tirmidhi')],
 'nasai':[('pdf','قراءة وتحميل PDF في تراث',T%1339),('read','قراءة أونلاين (sunnah.com)',SN%'nasai')],
 'ibnmajah':[('pdf','قراءة وتحميل PDF في تراث',T%98138),('read','قراءة أونلاين (sunnah.com)',SN%'ibnmajah')],
 'muwatta':[('read','قراءة أونلاين (sunnah.com)',SN%'malik'),('read','قراءة النسخة المصورة في تراث',T%1002083)],
 'riyad':[('pdf','تحميل PDF (12 م.ب) — دار الإسلام',D1+'ih_books/single_01/ar_Riyad_usSaliheen.pdf'),('read','قراءة أونلاين (sunnah.com)',SN%'riyadussalihin')],
 'ibnkathir':[('pdf','تحميل PDF (أجزاء) — دار الإسلام',IH%2458),('read','قراءة أونلاين في موقع التفاسير (quran.ksu.edu.sa)','https://quran.ksu.edu.sa/tafseer/katheer/sura1-aya1.html')],
 'saadi':[('pdf','تحميل PDF كامل (45 م.ب) — دار الإسلام',D1+'ih_books/single-03/ar-Tafseer-Alsedi.pdf'),('read','قراءة وتحميل في تراث',T%42)],
 'jalalayn':[('pdf','قراءة وتحميل PDF في تراث',T%12876),('read','قراءة أونلاين في موقع التفاسير (quran.ksu.edu.sa)','https://quran.ksu.edu.sa/tafseer/jalalayn/sura1-aya1.html')],
 'rawd':[('pdf','قراءة وتحميل PDF في تراث',T%1679),('read','قراءة أونلاين في المكتبة الشاملة',SH%1679),('more','صفحة الكتاب لدى إثراء المتون (معاينة)','https://ithraa.sa/projects/book-alrawd')],
 'mughni':[('pdf','قراءة وتحميل PDF (12 مجلدًا) في تراث',T%8463),('read','قراءة أونلاين في المكتبة الشاملة',SH%6910)],
 'zadmaad':[('pdf','تحميل PDF (أجزاء) — دار الإسلام',IH%35239),('read','قراءة أونلاين في تراث',T%197)],
 'wabil':[('pdf','تحميل PDF (13 م.ب) — دار الإسلام',D1+'ih_books/single2/ar-alwabil-alsiyb-min-alkalm-altayib.pdf'),('more','صفحة الكتاب في دار الإسلام',IH%2841143)],
 'jawab':[('pdf','تحميل PDF (10 م.ب) — موقع ابن القيم','https://www.ibnelqayem.com/ar/media/download/31'),('read','قراءة أونلاين في تراث',T%98093)],
 'madarij':[('pdf','تحميل PDF (أجزاء) — دار الإسلام',IH%2828127)],
 'adhkar':[('pdf','تحميل PDF (15 م.ب) — دار الإسلام',D1+'ih_books/single_01/ar_AnNawawia_Supplications.pdf'),('read','قراءة أونلاين في المكتبة الشاملة',SH%1956)],
 'hadi_note':[],
}
# ملفات دار الإسلام المستضافة (الأساس: سياسة الموقع)
IHPOL='https://d1.islamhouse.com/html/faq.htm'
IHBASIS='دار الإسلام IslamHouse تنشر المواد المفتوحة الحقوق ويحق للزائر نشرها بمختلف الوسائل دون تغيير المحتوى العلمي مع الإشارة إلى المصدر (الأسئلة المتكررة: '+IHPOL+'). الملف يُنشر كما هو دون تعديل ولا يحوي بيان حفظ حقوق.'
IHF={
 'tawhid':(1898,'ih_books/single-03/ar-the-book-of-tawheed1.pdf'),
 'qawaid4':(497019,'ih_articles/single-03/ar-alqawaeid-alarbae.pdf'),
 'kashf':(1875,'ih_books/single_01/ar_Kashf_Alshubuhat3.pdf'),
 'nawaqid':('articles/497020','ih_articles/single_02/ar-nawaqed-alislam.pdf'),
 'wasitiyya':(1880,'ih_books/single_010/ar-alaqidah-alwasetiyaa.pdf'),
 'lumah':(111041,'ih_books/single/ar_Lomat_AlAatakad_AlHady_Ela_Sabeel_AlRashad.pdf'),
 'bayquniyya':(2832483,'ih_articles/single2/ar-matn-albyqoniah.pdf'),
 'waraqat':(244320,'ih_books/single-03/ar-alwaraqat.pdf'),
 'alfiyya':(2794460,'ih_books/single_010/ar-2794460-haitham-ppp.pdf'),
 'umdah':(2833499,'ih_books/single_010/ar-al3omdah-fi-alahkaam.pdf'),
 'bulugh':(2827180,'ih_books/single-03/ar-bulugh-almaram.pdf'),
 'zad_mustaqni':(2832686,'ih_books/single_010/ar-zad-almustaqnae-2832686-first-pp.pdf'),
 'umdat_fiqh':(2832689,'ih_books/single-03/ar-eumdat-alfiqh.pdf'),
}
