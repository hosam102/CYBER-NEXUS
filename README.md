# CYBER-NEXUS | الأكاديمية والمختبر السيبراني الشامل

**Architected & Developed by Eng. Hosam Marzah | Free Cybersecurity Educational Initiative**

منصة تعليمية ومختبر تفاعلي مفتوح المصدر للأمن السيبراني باللغة العربية، مصمم للعمل بكفاءة عالية على الاستضافة السحابية المجانية (**Render 512MB RAM**) وعلى الأجهزة المحلية عبر تحميل البيانات المؤجل (`defer`) والتصيير عند الطلب (**On-Demand Lazy Rendering**).

## الركائز الست داخل المنصة

1. **10 مسارات تخصصية متكاملة (مبتدئ -> متوسط -> محترف)**:
   الشبكات وتحليل الحزم، تقوية نواة لينكس وأتمتة Bash، الفريق الأحمر واختبار الاختراق، الفريق الأزرق وSOC، التحقيق الجنائي الرقمي DFIR، أمن التطبيقات وOWASP Top 10، التشفير وPKI، أمن السحابة والذكاء الاصطناعي/LLM، تحليل البرمجيات الخبيثة والهندسة العكسية، وأمن Active Directory واصطياد التهديدات.
2. **اختبارات إتقان مرحلية (50 سؤالًا تقنيًا)**:
   اختبار تفاعلي من 5 أسئلة لكل مسار عبر زر **"اختبر إتقانك للمرحلة"** مع تصحيح فوري وشرح عربي وشارات إنجاز محفوظة في `localStorage`.
3. **موسوعة الأدوات والأكواد التطبيقية (21+ أداة مصنفة حسب القسم)**:
   مصنفة إلى `Forensics` و`Malware/RE` و`Red Team` و`Blue Team` مع شرح عربي متعمق، روابط التوثيق الرسمية، أوامر حديثة جاهزة للنسخ، وسكربتات Python/Bash عملية للتجربة في المختبر المنزلي.
4. **7 مختبرات سيبرانية حية داخل المتصفح**:
   - محاكي الطرفية السيبرانية (`nmap`, `whois`, `dig`, `volatility`, `exiftool`, `yara`, `grep`, `ls`, `cat`, `base64`, `help`).
   - ساحة ثغرات الويب OWASP (`SQLi`, `Reflected XSS`, `IDOR`, `Command Injection`) مع مقارنة الكود الضعيف بالمحصّن.
   - فاحص الأدلة الجنائية الرقمية وترويسات Hex (`Magic Bytes & Timestamps Inspector`).
   - مختبر اختبار قواعد `YARA` واصطياد التهديدات (`Regex & YARA Rule Tester`).
   - مختبر تحليل حوادث وسجلات `SOC`.
   - معمل التشفير والترميز وفحص `JWT` وحساب بصمات `SHA-256 / SHA-512`.
   - محلل إنتروبيا كلمات المرور وزمن الكسر بالقوة الغاشمة.
5. **قاموس المصطلحات السيبرانية (64+ مصطلحًا) ودليل MITRE ATT&CK**:
   بحث فوري بالعربية والإنجليزية مع تفكيك تكتيكات الهجوم وإشارات الرصد والضوابط الدفاعية.
6. **خارطة التوجيه المهني والميثاق الأخلاقي**:
   منهجية التعلم والانضباط القانوني من **Eng. Hosam Marzah**.

## التشغيل المحلي

```bash
python -m venv venv
source venv/bin/activate  # على ويندوز: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

افتح المتصفح على: `http://127.0.0.1:5000`

## النشر السحابي على Render

1. ارفع محتويات مجلد `CYBER-NEXUS` إلى مستودع GitHub.
2. أنشئ **Web Service** جديد على Render واربطه بالمستودع.
3. Build Command: `pip install -r requirements.txt`
4. Start Command: `gunicorn app:app --workers 2 --threads 4 --bind 0.0.0.0:$PORT`

---
Architected & Developed by Eng. Hosam Marzah | Free Cybersecurity Educational Initiative
