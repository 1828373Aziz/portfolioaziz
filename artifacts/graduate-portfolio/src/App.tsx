import { type ReactNode, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import {
  Route,
  Switch,
  useLocation,
  Router as WouterRouter,
} from 'wouter';

const queryClient = new QueryClient();

type Language = 'ar' | 'en';

const copy = {
  ar: {
    nav: ['نبذة', 'المشاريع', 'المهارات', 'التعلّم', 'تواصل'],
    name: 'عبدالعزيز السعيد',
    heroEyebrow: 'خريج هندسة برمجيات · ٢٠٢٦',
    heroTitle: <>أبني برمجيات <span>تفيد الناس.</span></>,
    heroText: 'أنا عبدالعزيز، مهندس برمجيات حديث التخرج ومهتم بتحويل الأفكار إلى حلول رقمية واضحة وعملية. أستمتع بالتعلّم، والعمل على تفاصيل المنتج من الفكرة إلى التنفيذ.',
    projectsCta: 'استكشف المشاريع',
    cvCta: 'السيرة الذاتية',
    available: 'متاح لفرص مهنية مناسبة',
    monogramCaption: 'مهندس برمجيات',
    monogramLocation: 'دفعة ٢٠٢٦',
    index: 'ملف شخصي / ٢٠٢٦',
    aboutKicker: '01 — نبذة',
    aboutTitle: 'فضول تقني، وتركيز على ما ينفع.',
    aboutCallout: 'أحب أن تكون التقنية مفهومة، مدروسة، وقريبة من احتياج المستخدم.',
    aboutBody: [
      'اهتمامي يمتد من تطوير البرمجيات والتقنيات الحديثة إلى حل المشكلات العملية والتحول الرقمي. أؤمن أن الحل الجيد لا يكتفي بالعمل؛ بل يجعل المهمة أوضح وأسهل لمن يستخدمه.',
      'خلال دراستي في هندسة البرمجيات بنيت مشاريع متنوعة، من تطبيقات الويب وقواعد البيانات إلى النمذجة وتجربة المستخدم. وأكملت تدريباً تعاونياً في وزارة النقل والخدمات اللوجستية.',
    ],
    experienceTitle: 'الخبرات والتعليم',
    degree: 'بكالوريوس هندسة البرمجيات',
    university: 'جامعة حائل',
    graduate: 'تخرج ٢٠٢٦',
    trainee: 'متدرب تعاوني',
    ministry: 'وزارة النقل والخدمات اللوجستية',
    trainingDates: '٢٣ يونيو ٢٠٢٦ — ١٥ ديسمبر ٢٠٢٦',
    trainingStatus: 'مكتمل',
    ministryLogoAlt: 'شعار وزارة النقل والخدمات اللوجستية',
    experienceBullets: [
      'تابعتُ وعالجتُ تذاكر الدعم التقني الواردة عبر منصة «خدمتَك» لقسم تقنية المعلومات والاتصالات.',
      'شخّصتُ أعطال الشبكات والحاسب والبرامج، ورقيتُ أجهزة الموظفين إلى Windows 11 وعالجتُ مشكلاتها.',
      'صنتُ الطابعات وقستُ جودة إشارة الإنترنت، وشاركتُ في زيارات الصيانة لورشة النقل.',
      'شاركتُ في الاجتماعات اليومية واجتماعات القسم لمتابعة المهام وسير العمل.',
    ],
    hultDates: 'موسم ٢٠٢٦–٢٠٢٧',
    hultRole: 'نائب قائد التقنية — الفريق الوطني لـ Hult Prize Saudi Arabia',
    hultOrganization: 'متطوع · Hult Prize Saudi Arabia',
    hultType: 'تطوعي',
    hultDescription: 'أساهم في التطوير التقني لمنصات المبادرة الرقمية، وأتعاون مع فريق التقنية على تطوير الموقع وإعداد نظام إدارة المحتوى باستخدام Sanity وتخطيط حلول رقمية تدعم أنشطة البرنامج.',
    hultLogoAlt: 'شعار Hult Prize Saudi Arabia الأخضر',
    waiwimEntryLabel: 'عضوية جمعية',
    waiwimRole: 'عضو — قسم هندسة البرمجيات والمنتجات الرقمية',
    waiwimOrganization: 'جمعية WAIWIM',
    waiwimDescription: 'أساهم في رسالة الجمعية للنهوض بتطبيقات الذكاء الاصطناعي في الطب.',
    waiwimType: 'عضو',
    waiwimLogoAlt: 'شعار WAIWIM الأزرق',
    projectsKicker: '02 — أعمال مختارة',
    projectsTitle: 'أفكار تحولت إلى أنظمة.',
    projectsIntro: 'مشاريع أكاديمية وتطبيقية ساعدتني على ممارسة هندسة البرمجيات من زوايا مختلفة، إلى جانب مشروع تتبع الشحنات الذي طوّرته خلال التدريب.',
    projectLabel: 'مشروع',
    viewProject: 'عرض التفاصيل',
    featured: 'الأبرز',
    projectFlowLabel: 'مشروع جامعي',
    projectFlowTitle: 'ProjectFlow — إدارة المشاريع والمهام',
    projectFlowFocusTitle: 'مجالات المشروع',
    projectFlowImageAlt: 'واجهة لوحة ProjectFlow لإدارة المشاريع والمهام',
    projectFlowImageCaption: 'لوحة إدارة المشاريع',
    projectFlowLink: 'عرض المشروع',
    gaptrackLabel: 'مشروع التدريب التعاوني',
    gaptrackTitle: 'GapTrack — نظام سد الفجوات في تتبع الشحنات',
    gaptrackSummary: 'نظام يتوقع مناطق ضعف التغطية، ويتعامل مع لحظة انقطاع الإشارة، ويحوّل بيانات الانقطاعات إلى رؤية تساعد على تحسين التغطية.',
    gaptrackProblemTitle: 'المشكلة',
    gaptrackProblem: 'أنظمة التتبع التقليدية تعرض الموقع اللحظي، لكنها لا تفسر فقدان الإشارة ولا تقدم صورة مجمعة عن المناطق التي تتكرر فيها المشكلة.',
    gaptrackSolutionTitle: 'الحل',
    gaptrackSolution: 'يتابع الشحنات على خريطة تفاعلية، ويميّز الانقطاع المتوقع في مناطق التغطية الضعيفة عن الانقطاع غير الطبيعي الذي يحتاج إلى متابعة.',
    gaptrackFeaturesTitle: 'ما يقدمه النظام',
    gaptrackFeatures: [
      'تتبع حي لمسار الشحنة ومحاكاة حركتها على الخريطة.',
      'تنبيه استباقي قبل دخول منطقة ضعف التغطية، مع آخر موقع معروف ووقت متوقع لعودة الإشارة.',
      'تمييز الانقطاع الطبيعي عن غير الطبيعي.',
      'خريطة حرارية وجدول لأكثر مناطق انقطاع الإشارة تكرارًا.',
    ],
    gaptrackTechTitle: 'المكدس التقني',
    gaptrackSnapshotTitle: 'لقطة من بيانات نسخة العرض',
    gaptrackMetrics: [
      ['13', 'شحنة مسجلة'],
      ['13', 'قيد النقل'],
      ['0', 'انقطاعات غير طبيعية مكتشفة'],
      ['2', 'منطقتا ضعف مسجلتان'],
    ],
    gaptrackImageAlt: 'لوحة GapTrack تعرض ملخص الشحنات ومناطق ضعف التغطية',
    gaptrackLink: 'الدخول إلى النظام',
    gaptrackMapCaption: 'الخريطة الحية',
    gaptrackZonesCaption: 'مناطق فجوات التغطية',
    majidLabel: 'مشروع تخرج جماعي',
    majidBrand: 'مُجيد',
    majidTitle: 'مُجيد — التخطيط الأكاديمي',
    majidSummary: 'نظام إرشاد أكاديمي وتخطيط ذكي لمسار التخرج، صُمم لكلية علوم وهندسة الحاسب بجامعة حائل لأتمتة الإرشاد وتقليل أخطاء التسجيل وتأخر التخرج.',
    majidTeamTitle: 'فريق المشروع',
    majidTeam: 'طُوّر مُجيد كمشروع تخرج جماعي مع: عبدالله، فيصل، ضاري، وعبدالمجيد.',
    majidApprovalTitle: 'الاعتماد الأولي',
    majidApproval: 'حصل مشروع تخرجنا على اعتماد أولي من قسم هندسة البرمجيات فقط، بكلية علوم وهندسة الحاسب الآلي بجامعة حائل.',
    majidHighlights: [
      { title: 'قراءة السجل الأكاديمي', text: 'يقرأ كشوف الدرجات بصيغة PDF ويستخرج المقررات والساعات تلقائياً، مع معاينة البيانات قبل حفظها (Preview-before-Apply).' },
      { title: 'التحقق وتخطيط الجدول', text: 'يتحقق من المتطلبات السابقة وقيود التدريب التعاوني والصيفي، ثم يقترح جدولاً من ١٢ إلى ١٩ ساعة باستخدام خوارزمية Depth-First Critical Path، ويصنف حالة الطالب إلى طبيعي أو تعافٍ أو حرج.' },
      { title: 'لوحات حسب الدور', text: 'يوفر لوحات تفاعلية للطالب والمرشد الأكاديمي ورئيس القسم، وواجهات تدعم العربية والإنجليزية.' },
    ],
    majidTechTitle: 'التقنيات المستخدمة',
    majidTechGroups: [
      { label: 'الواجهة الأمامية', items: ['React', 'JavaScript', 'HTML5', 'CSS3'] },
      { label: 'الخلفية والواجهات', items: ['FastAPI', 'Python', 'REST API', 'RBAC'] },
      { label: 'قاعدة البيانات والمصادقة', items: ['PostgreSQL', 'Supabase', 'Supabase Auth', 'JWT'] },
      { label: 'قراءة PDF وOCR', items: ['PyMuPDF', 'RapidOCR', 'معالجة داخل الذاكرة'] },
      { label: 'إدارة الكود', items: ['Git', 'GitHub'] },
    ],
    majidTestingTitle: 'الاختبارات المؤتمتة',
    majidTestCounts: [['٢٬٧٤٤', 'اختباراً للخلفية'], ['١٬٠٩٨', 'اختباراً للواجهة الأمامية']],
    majidImageAlt: 'مُجيد يعرض الجدول المقترح للفصل القادم',
    majidScheduleCaption: 'الجدول المقترح',
    majidStudyPlanCaption: 'الخطة والسجل الأكاديمي',
    majidCourseSearchCaption: 'البحث عن المقررات',
    majidLink: 'زيارة مُجيد',
    projectNames: ['ProjectFlow', 'نظام إدارة مهام الطلاب', 'نمذجة ومحاكاة البرمجيات', 'نظام مواقف السيارات', 'نظام المكتبة الإلكترونية', 'مشروع تصميم تجربة المستخدم', 'تحليل بيانات باستخدام R'],
    projectDescriptions: [
      'تطبيق ويب لإدارة المشاريع والمهام، يجمع بين تطوير الويب وتنظيم العمل وتصميم تجربة الاستخدام.',
      'نظام لإدارة المهام الطلابية مبني باستخدام FastAPI وSQLite وSQLModel.',
      'دراسة في نمذجة البرمجيات باستخدام CMMI وSPEM، مع محاكاة إحصائية.',
      'مشروع جامعي في هندسة البرمجيات لتصميم قاعدة بيانات لنظام مواقف السيارات. النظام غير متاح حاليًا؛ أرفقت تقرير المشروع.',
      'نظام مكتبة إلكترونية مطوّر بلغة Java مع تطبيق مفاهيم البرمجة كائنية التوجه.',
      'مشروع تجربة مستخدم يشمل تصميم الواجهات الأولية وبناء المخططات السلكية.',
      'تحليل بيانات إحصائي باستخدام لغة R.',
    ],
    report: 'التقرير / المشروع',
    parkingReport: 'التقرير فقط — النظام غير متاح',
    skillsKicker: '03 — أدواتي',
    skillsTitle: 'أساس متين، واستعداد للتعلّم.',
    skillsIntro: 'أتعامل مع التقنية كأدوات لحل المشكلة. هذه المجالات واللغات التي بنيت بها أساسًا عمليًا خلال الدراسة والتدريب والمشاريع.',
    skillGroups: [
      ['تطوير الويب', ['HTML5', 'CSS3', 'JavaScript']],
      ['البرمجة والبيانات', ['Python', 'Java', 'PHP', 'SQL', 'MySQL', 'R']],
      ['الأدوات والتشغيل', ['Git', 'GitHub', 'Docker', 'Nginx']],
      ['هندسة البرمجيات', ['OOP', 'Clean Code', 'SOLID', 'SDLC', 'Agile']],
      ['التصميم والدعم التقني', ['Figma', 'Wireframing', 'Windows 11', 'تشخيص الأعطال', 'أنظمة التذاكر']],
    ],
    learnKicker: '04 — تعلّم مستمر',
    learnTitle: 'معرفة أبني عليها.',
    learnIntro: 'شهادات وورش ساعدتني على توسيع معرفتي في تطوير البرمجيات، البيانات، التصميم، والأمن.',
    certificates: 'الشهادات',
    workshops: 'ورش العمل والدورات',
    certificateProviders: ['معهد تصميم الإنفوجرافيك', 'وزارة الاتصالات وتقنية المعلومات', 'JA Worldwide', 'IBM', 'Huawei', 'Cisco', 'NEON'],
    certificateNames: ['معسكر تصميم الإنفوجرافيك', 'مبادئ هندسة البرمجيات', 'بناء مشاريع أعمال مستدامة', 'أساسيات البيانات', 'أساسيات البرمجة بلغة Python', 'مقدمة في الأمن السيبراني', 'معسكر AI ERA'],
    workshopNames: ['الذكاء الاصطناعي التوليدي — مهارات Google', 'قواعد البيانات والنشر الرقمي — AskZad', 'Clean Code ومبادئ SOLID', 'التصميم بذكاء: الذكاء الاصطناعي في التعليم', 'الأمن السيبراني: بناء تطبيقات آمنة', 'الحاويات باستخدام Nginx وDocker'],
    cvTitle: 'السيرة الذاتية',
    cvText: 'السيرة الذاتية المحدّثة متاحة للتنزيل بصيغة PDF.',
    cvSlot: 'تنزيل السيرة الذاتية',
    contactKicker: '05 — تواصل',
    contactTitle: <>لنبنِ شيئًا <span>مفيدًا.</span></>,
    contactText: 'يسعدني التواصل بشأن فرص العمل، المشاريع، أو الحديث عن التقنية وهندسة البرمجيات.',
    email: 'البريد الإلكتروني',
    linkedin: 'لينكدإن',
    footerNote: 'واجهة شخصية · آخر تحديث ٢٠٢٦',
    footerTop: 'العودة للأعلى',
  },
  en: {
    nav: ['About', 'Projects', 'Skills', 'Learning', 'Contact'],
    name: 'Abdulaziz Alsaeed',
    heroEyebrow: 'Software Engineering Graduate · 2026',
    heroTitle: <>I build software <span>that helps.</span></>,
    heroText: 'I’m Abdulaziz, an early-career software engineer interested in turning ideas into clear, practical digital solutions. I enjoy learning and caring for the details of a product, from first thought to implementation.',
    projectsCta: 'Explore projects',
    cvCta: 'Curriculum vitae',
    available: 'Open to the right opportunity',
    monogramCaption: 'Software Engineer',
    monogramLocation: 'Class of 2026',
    index: 'PROFILE / 2026',
    aboutKicker: '01 — About',
    aboutTitle: 'Curious about technology. Focused on what helps.',
    aboutCallout: 'I like technology to be understandable, considered, and close to the user’s needs.',
    aboutBody: [
      'My interests span software development and modern technology, practical problem-solving, and digital transformation. A good solution does more than work; it makes a task clearer and easier for the person using it.',
      'During my Software Engineering degree, I built a range of projects—from web applications and databases to modelling and user experience. I also completed cooperative training at the Ministry of Transport and Logistic Services.',
    ],
    experienceTitle: 'Experience & education',
    degree: 'BSc Software Engineering',
    university: 'University of Hail',
    graduate: 'Graduated 2026',
    trainee: 'Cooperative Trainee',
    ministry: 'Ministry of Transport and Logistic Services',
    trainingDates: '23 June 2026 — 15 December 2026',
    trainingStatus: 'Completed',
    ministryLogoAlt: 'Ministry of Transport and Logistic Services logo',
    experienceBullets: [
      'Followed and resolved technical support tickets submitted through the Khedmatak platform for the IT and Communications Department.',
      'Diagnosed network, hardware, and software issues; upgraded employee computers to Windows 11 and resolved post-upgrade issues.',
      'Repaired printers, measured internet signal quality, and joined maintenance visits to the Transport Workshop.',
      'Attended daily and department meetings to track tasks and workflow.',
    ],
    hultDates: '2026–2027 Season',
    hultRole: 'Deputy Tech Lead — Hult Prize Saudi Arabia National Team',
    hultOrganization: 'Volunteer · Hult Prize Saudi Arabia',
    hultType: 'Volunteer',
    hultDescription: 'Contributing to the technical development of the initiative’s digital platforms. Collaborating with the technology team on website development, CMS setup using Sanity, and digital solutions that support program activities.',
    hultLogoAlt: 'Green Hult Prize Saudi Arabia logo',
    waiwimEntryLabel: 'Association',
    waiwimRole: 'Member — Software Engineering & Digital Products Department',
    waiwimOrganization: 'WAIWIM Association',
    waiwimDescription: 'Contributing to the association’s mission of advancing artificial intelligence in medicine.',
    waiwimType: 'Member',
    waiwimLogoAlt: 'Blue WAIWIM logo',
    projectsKicker: '02 — Selected work',
    projectsTitle: 'Ideas, made into systems.',
    projectsIntro: 'Academic and applied projects let me practice software engineering from different angles, alongside the shipment-tracking system I built during my cooperative training.',
    projectLabel: 'Project',
    viewProject: 'View details',
    featured: 'Featured',
    projectFlowLabel: 'Academic project',
    projectFlowTitle: 'ProjectFlow — Project & Task Management',
    projectFlowFocusTitle: 'Project focus',
    projectFlowImageAlt: 'ProjectFlow project and task management dashboard interface',
    projectFlowImageCaption: 'Project management dashboard',
    projectFlowLink: 'View the project',
    gaptrackLabel: 'Cooperative training project',
    gaptrackTitle: 'GapTrack — Shipment Tracking with Signal-Loss Detection',
    gaptrackSummary: 'A system that anticipates weak-coverage areas, responds to signal loss, and turns outage data into insight for improving coverage infrastructure.',
    gaptrackProblemTitle: 'The challenge',
    gaptrackProblem: 'Traditional tracking systems show a shipment’s latest position but do not explain signal loss or reveal the areas where it happens repeatedly.',
    gaptrackSolutionTitle: 'The approach',
    gaptrackSolution: 'GapTrack follows shipments on an interactive map and distinguishes expected signal loss in known weak-coverage zones from abnormal outages that need follow-up.',
    gaptrackFeaturesTitle: 'What the system does',
    gaptrackFeatures: [
      'Live shipment routes with step-by-step movement simulation on a map.',
      'Early alerts before a shipment enters a weak-coverage area, including last known location and estimated signal return.',
      'Automatic distinction between expected and abnormal signal loss.',
      'A heat map and table of the areas where signal loss occurs most often.',
    ],
    gaptrackTechTitle: 'Technology stack',
    gaptrackSnapshotTitle: 'Sample dashboard snapshot',
    gaptrackMetrics: [
      ['13', 'Shipments registered'],
      ['13', 'In transit'],
      ['0', 'Abnormal outages detected'],
      ['2', 'Weak-coverage zones'],
    ],
    gaptrackImageAlt: 'GapTrack dashboard showing shipment totals and weak-coverage areas',
    gaptrackLink: 'Open the system',
    gaptrackMapCaption: 'Live map',
    gaptrackZonesCaption: 'Coverage gap zones',
    majidLabel: 'Collaborative graduation project',
    majidBrand: 'Moujeed',
    majidTitle: 'Moujeed — Academic Planning',
    majidSummary: 'A smart academic advising and graduation-path planning system designed for the College of Computer Science and Engineering at the University of Hail. It aims to automate advising and reduce registration errors and delayed graduation.',
    majidTeamTitle: 'Graduation project team',
    majidTeam: 'Moujeed was co-developed as a graduation project with Abdullah, Faisal, Dhari, and Abdulmajeed.',
    majidApprovalTitle: 'Preliminary approval',
    majidApproval: 'Our graduation project received preliminary approval from the Software Engineering Department only, within the College of Computer Science and Engineering at the University of Hail.',
    majidImageAlt: 'Moujeed showing a suggested schedule for the upcoming semester',
    majidHighlights: [
      { title: 'Academic record import', text: 'Reads PDF transcripts and extracts courses and credit hours automatically, with a review step before changes are saved (Preview-before-Apply).' },
      { title: 'Validation and planning', text: 'Checks prerequisites and cooperative or summer training constraints, then suggests a 12–19 credit-hour schedule using a Depth-First Critical Path algorithm. It classifies student status as on track, recovery, or critical.' },
      { title: 'Role-specific dashboards', text: 'Provides interactive dashboards for students, academic advisors, and department heads, with Arabic and English interfaces.' },
    ],
    majidTechTitle: 'Technology stack',
    majidTechGroups: [
      { label: 'Frontend', items: ['React', 'JavaScript', 'HTML5', 'CSS3'] },
      { label: 'Backend and APIs', items: ['FastAPI', 'Python', 'REST API', 'RBAC'] },
      { label: 'Database and auth', items: ['PostgreSQL', 'Supabase', 'Supabase Auth', 'JWT'] },
      { label: 'PDF and OCR', items: ['PyMuPDF', 'RapidOCR', 'In-memory processing'] },
      { label: 'Code management', items: ['Git', 'GitHub'] },
    ],
    majidTestingTitle: 'Automated tests',
    majidTestCounts: [['2,744', 'backend tests'], ['1,098', 'frontend tests']],
    majidScheduleCaption: 'Suggested schedule',
    majidStudyPlanCaption: 'Study plan & academic record',
    majidCourseSearchCaption: 'Course search',
    majidLink: 'Visit Moujeed',
    projectNames: ['ProjectFlow', 'Student Task Management System', 'Software Modelling & Simulation', 'Car Parking System', 'Electronic Library System', 'UX Design Project', 'R Data Analysis'],
    projectDescriptions: [
      'A project and task management web app bringing together web development, project management, and user experience.',
      'A student task management system built with FastAPI, SQLite, and SQLModel.',
      'A study of software modelling using CMMI and SPEM, alongside statistical simulation.',
      'A university software engineering project for a parking-system database. The application is currently unavailable; the project report is linked here.',
      'An electronic library system developed in Java using object-oriented programming.',
      'A user experience project covering interface design and wireframing.',
      'Statistical data analysis using R.',
    ],
    report: 'Project / report',
    parkingReport: 'Report only — demo unavailable',
    skillsKicker: '03 — Toolkit',
    skillsTitle: 'A solid foundation, ready to grow.',
    skillsIntro: 'I see technology as a set of tools for solving problems. These are the languages and areas where I have built a practical foundation through study, training, and projects.',
    skillGroups: [
      ['Web development', ['HTML5', 'CSS3', 'JavaScript']],
      ['Programming & data', ['Python', 'Java', 'PHP', 'SQL', 'MySQL', 'R']],
      ['Tools & operations', ['Git', 'GitHub', 'Docker', 'Nginx']],
      ['Software engineering', ['OOP', 'Clean Code', 'SOLID', 'SDLC', 'Agile']],
      ['Design & technical support', ['Figma', 'Wireframing', 'Windows 11', 'Troubleshooting', 'Ticketing systems']],
    ],
    learnKicker: '04 — Always learning',
    learnTitle: 'Knowledge to build on.',
    learnIntro: 'Certificates and workshops that helped broaden my understanding of software, data, design, and security.',
    certificates: 'Certificates',
    workshops: 'Workshops & courses',
    certificateProviders: ['Infographic Design Bootcamp', 'Ministry of Communications and IT', 'JA Worldwide', 'IBM', 'Huawei', 'Cisco', 'NEON'],
    certificateNames: ['Infographic Design Bootcamp', 'Software Engineering Principles', 'Building Sustainable Business Ventures', 'IBM Data Fundamentals', 'Python Programming Basics', 'Introduction to Cybersecurity', 'AI ERA NEON Bootcamp'],
    workshopNames: ['Generative AI Course — Google Maharat', 'AskZad Database & Digital Publishing — Saudi Digital Library', 'Clean Code & SOLID Principles', 'Design with Intelligence: AI in Education', 'Cybersecurity: Building Secure Applications', 'Containerization with Nginx & Docker'],
    cvTitle: 'Curriculum vitae',
    cvText: 'My updated CV is available to download as a PDF.',
    cvSlot: 'Download CV',
    contactKicker: '05 — Get in touch',
    contactTitle: <>Let’s build something <span>useful.</span></>,
    contactText: 'I’d be glad to connect about roles, projects, or a conversation about technology and software engineering.',
    email: 'Email',
    linkedin: 'LinkedIn',
    footerNote: 'Personal portfolio · Updated 2026',
    footerTop: 'Back to top',
  },
} as const;

const projectLinks = [
  'https://lnkd.in/eXT6fCnt',
  'https://drive.google.com/file/d/17LkcJVqsYHIGAdAtY175ecEyFlvUpwg7/view?usp=drivesdk',
  'https://drive.google.com/file/d/1MPMOcqoRm5mEgKCDjnGhybIdTTcgGSPa/view?usp=drivesdk',
  'https://drive.google.com/file/d/14GukNOMr4v9wi3agzNZYz8eFwZC_WAii/view?usp=drivesdk',
  'https://drive.google.com/file/d/19AHZ64wLFMrnyQumYhO2cOwQ3kqw2aqU/view?usp=drivesdk',
  'https://drive.google.com/file/d/1dzkxvCI4eR9qlDi7eu5P0tU3UZ1vpuhT/view?usp=drivesdk',
  'https://drive.google.com/file/d/1G81hfaSla5OnzxKiY_ivuAImdfZpVpKK/view?usp=drivesdk',
];

const certificateLinks = [
  'https://drive.google.com/file/d/1GLzJfHUDKylINrQ3uX5mXljTUJwOq6GT/view?usp=drivesdk',
  'https://drive.google.com/file/d/1CB14CgSm2iUdLzQRJ7j1rbZ4aHav4U6A/view?usp=drivesdk',
  'https://certificate.edapp.com/6580b692e0fb4f000c82217f/courses/675110033e19f33fe7e5d809/Abdulaziz%20Omar-2025-05-05T07%3A37%3A02.pdf',
  'https://drive.google.com/file/d/1kowL8z0bpVb733P6abynWOK5fy3Rsemx/view?usp=drivesdk',
  'https://drive.google.com/file/d/1lsXus19NQYi7f3oOQbOJMO0dNJHfi7fx/view?usp=drivesdk',
  'https://drive.google.com/file/d/1eJZeX_2_64gbqYNHqI4c2mFzLyB4sA-2/view?usp=drivesdk',
  'https://drive.google.com/file/d/1BP-t3MEo3ergBBVNSvd0HLjUVdORpF7z/view?usp=drivesdk',
];

const workshopLinks = [
  'https://drive.google.com/file/d/12wbi_jPSkVf6YDxw3WpL_sB1DzEdiIz3/view?usp=drivesdk',
  'https://drive.google.com/file/d/1saJbKCK6Phd1ep0p9Ma0Z3kjndByxETg/view?usp=drivesdk',
  'https://drive.google.com/file/d/1MFm34EUhuWQlpYDpSa3399zfBsh-pcl-/view?usp=drivesdk',
  'https://drive.google.com/file/d/1NLxjMCzIUg0DrGQIO_oAsvwqn1_qZEOm/view?usp=drivesdk',
  'https://drive.google.com/file/d/1DMVEPPQcJHcpTziBdgw4JgDbn4ybHz_e/view?usp=drivesdk',
  'https://drive.google.com/file/d/1oZCNp3W15zVmBXrVF9VxWxUxDYTOkvGP/view?usp=drivesdk',
];

function Home() {
  const [language, setLanguage] = useState<Language>('ar');
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[language];
  const rtl = language === 'ar';
  const cvUrl = `${import.meta.env.BASE_URL}assets/abdulaziz-alsaeed-cv.pdf`;
  const projectFlowImage = `${import.meta.env.BASE_URL}assets/projectflow-dashboard.png`;
  const hultLogo = `${import.meta.env.BASE_URL}assets/companies/hult-prize-saudi-arabia.png`;
  const waiwimLogo = `${import.meta.env.BASE_URL}assets/companies/company-w.png`;
  const ministryLogo = `${import.meta.env.BASE_URL}assets/companies/ministry-of-transport.png`;
  const bayyinahImage = `${import.meta.env.BASE_URL}assets/projects/bayyinah-dashboard.png`;
  const bayyinahWorkspacesImage = `${import.meta.env.BASE_URL}assets/projects/bayyinah-workspaces.png`;
  const bayyinahReportsImage = `${import.meta.env.BASE_URL}assets/projects/bayyinah-reports.png`;
  const bayyinahSettingsImage = `${import.meta.env.BASE_URL}assets/projects/bayyinah-settings.png`;
  const gaptrackImage = `${import.meta.env.BASE_URL}assets/projects/gaptrack-overview.png`;
  const gaptrackMapImage = `${import.meta.env.BASE_URL}assets/projects/gaptrack-live-map.png`;
  const gaptrackZonesImage = `${import.meta.env.BASE_URL}assets/projects/gaptrack-coverage-zones.png`;
  const majidScheduleImage = `${import.meta.env.BASE_URL}assets/projects/majid-schedule.png`;
  const majidStudyPlanImage = `${import.meta.env.BASE_URL}assets/projects/majid-study-plan.png`;
  const majidCourseSearchImage = `${import.meta.env.BASE_URL}assets/projects/majid-course-search.png`;
  const DirectionIcon = rtl ? ArrowLeft : ArrowRight;
  const anchorIds = ['about', 'projects', 'skills', 'learning', 'contact'];

  return (
    <main className="portfolio" dir={rtl ? 'rtl' : 'ltr'} lang={language}>
      <header className="topbar">
        <div className="shell nav-inner">
          <a className="brand" href="#top" aria-label={t.name} data-testid="link-home">
            <span className="brand-mark">AA</span>
            <span>{t.name}</span>
          </a>
          <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label={rtl ? 'التنقل الرئيسي' : 'Main navigation'}>
            {t.nav.map((item, index) => <a key={item} href={`#${anchorIds[index]}`} onClick={() => setMenuOpen(false)} data-testid={`link-nav-${anchorIds[index]}`}>{item}</a>)}
          </nav>
          <div className="nav-actions">
            <button className="lang-button" type="button" onClick={() => setLanguage(rtl ? 'en' : 'ar')} aria-label={rtl ? 'Switch to English' : 'التبديل إلى العربية'} data-testid="button-language">{rtl ? 'EN' : 'عربي'}</button>
            <button className="menu-button" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} data-testid="button-menu">{menuOpen ? <X size={18} /> : <Menu size={18} />}</button>
          </div>
        </div>
      </header>
      <div id="top" />
      <section className="hero">
        <div className="shell hero-grid">
          <div className="reveal">
            <div className="eyebrow">{t.heroEyebrow}</div>
            <h1>{t.heroTitle}</h1>
            <p className="hero-copy">{t.heroText}</p>
            <div className="hero-cta">
              <a className="button-primary" href="#projects" data-testid="link-hero-projects">{t.projectsCta}<DirectionIcon size={15} /></a>
              <a className="button-quiet" href="#cv" data-testid="link-hero-cv">{t.cvCta}<ArrowDown size={14} /></a>
            </div>
            <div className="hero-note"><span className="availability-dot" />{t.available}</div>
          </div>
          <div className="portrait-composition reveal delay-2" aria-label={rtl ? 'تكوين بصري بحرفي عبدالعزيز' : 'Initials-led visual for Abdulaziz'}>
            <div className="orbit-label">SE · 2026</div>
            <div className="portrait-card">
              <div className="initials">AA</div>
              <div className="portrait-caption"><span>{t.monogramCaption}</span><span>{t.monogramLocation}</span></div>
            </div>
            <div className="portrait-index">{t.index}</div>
          </div>
        </div>
      </section>
      <section className="section" id="about">
        <div className="shell">
          <div className="section-head">
            <div className="section-kicker">{t.aboutKicker}</div>
            <div><h2 className="section-title">{t.aboutTitle}</h2></div>
          </div>
          <div className="about-grid">
            <div className="about-callout">{t.aboutCallout}</div>
            <div className="about-text">{t.aboutBody.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          </div>
        </div>
      </section>
      <section className="section section-dark">
        <div className="shell">
          <div className="section-head">
            <div className="section-kicker">{rtl ? 'خبرات' : 'EXPERIENCE'}</div>
            <div><h2 className="section-title">{t.experienceTitle}</h2></div>
          </div>
          <div className="timeline">
            <article className="timeline-item" data-testid="experience-hult-prize">
              <div className="timeline-date">{t.hultDates}</div>
              <div className="timeline-main">
                <div className="timeline-brand">
                  <img src={hultLogo} alt={t.hultLogoAlt} width="64" height="64" loading="lazy" decoding="async" />
                  <div><h3>{t.hultRole}</h3><p>{t.hultOrganization}</p></div>
                </div>
                <p className="timeline-description">{t.hultDescription}</p>
              </div>
              <div className="timeline-place">{t.hultType}</div>
            </article>
            <article className="timeline-item" data-testid="experience-waiwim">
              <div className="timeline-date">{t.waiwimEntryLabel}</div>
              <div className="timeline-main">
                <div className="timeline-brand">
                  <img src={waiwimLogo} alt={t.waiwimLogoAlt} width="64" height="64" loading="lazy" decoding="async" />
                  <div><h3>{t.waiwimRole}</h3><p>{t.waiwimOrganization}</p></div>
                </div>
                <p className="timeline-description">{t.waiwimDescription}</p>
              </div>
              <div className="timeline-place">{t.waiwimType}</div>
            </article>
            <article className="timeline-item" data-testid="experience-cooperative-training">
              <div className="timeline-date">{t.trainingDates}</div>
              <div className="timeline-main">
                <div className="timeline-brand">
                  <img src={ministryLogo} alt={t.ministryLogoAlt} width="64" height="64" loading="lazy" decoding="async" />
                  <div><h3>{t.trainee}</h3><p>{t.ministry}</p></div>
                </div>
                <ul className="timeline-bullets" data-testid="list-experience-highlights">{t.experienceBullets.map((bullet, index) => <li key={bullet} data-testid={`text-experience-highlight-${index}`}>{bullet}</li>)}</ul>
              </div>
              <div className="timeline-place">{t.trainingStatus}</div>
            </article>
            <article className="timeline-item" data-testid="experience-education">
              <div className="timeline-date">{t.graduate}</div>
              <div className="timeline-main"><h3>{t.degree}</h3><p>{t.university}</p></div>
            </article>
          </div>
        </div>
      </section>
      <section className="section" id="projects">
        <div className="shell">
          <div className="section-head">
            <div className="section-kicker">{t.projectsKicker}</div>
            <div><h2 className="section-title">{t.projectsTitle}</h2><p className="section-intro">{t.projectsIntro}</p></div>
          </div>
          <article className="gaptrack-feature projectflow-feature" data-testid="card-project-projectflow">
            <div className="gaptrack-visual">
              <a href={projectLinks[0]} target="_blank" rel="noopener noreferrer" aria-label={t.projectFlowLink} data-testid="link-projectflow-preview">
                <img src={projectFlowImage} alt={t.projectFlowImageAlt} width="1255" height="562" loading="eager" decoding="async" />
              </a>
              <div className="gaptrack-preview-caption"><span>PROJECTFLOW</span><span>{t.projectFlowImageCaption}</span></div>
            </div>
            <div className="gaptrack-content">
              <div className="project-meta"><span>{t.projectFlowLabel}</span><span>{t.featured}</span></div>
              <h3>{t.projectFlowTitle}</h3>
              <p className="gaptrack-summary">{t.projectDescriptions[0]}</p>
              <div className="gaptrack-stack projectflow-focus">
                <h4>{t.projectFlowFocusTitle}</h4>
                <div className="tag-list">{['Web development', 'Project management', 'UI/UX'].map((focus) => <span className="tag" key={focus}>{focus}</span>)}</div>
              </div>
              <a className="project-link gaptrack-link" href={projectLinks[0]} target="_blank" rel="noopener noreferrer" data-testid="link-projectflow-live">{t.projectFlowLink}<ArrowUpRight size={14} /></a>
            </div>
          </article>
          <article className="gaptrack-feature" data-testid="card-project-bayyinah">
            <div className="gaptrack-visual">
              <a href="https://bayyinah-d0s0.onrender.com" target="_blank" rel="noopener noreferrer" aria-label={rtl ? 'فتح بَيّنة' : 'Open BAYYINAH'} data-testid="link-bayyinah-preview">
                <img src={bayyinahImage} alt={rtl ? 'لوحة قيادة بَيّنة' : 'BAYYINAH dashboard'} width="1255" height="562" loading="eager" decoding="async" />
              </a>
              <div className="gaptrack-preview-caption"><span>BAYYINAH</span><span>{rtl ? 'لوحة القيادة' : 'Dashboard'}</span></div>
              <div className="project-screen-gallery" aria-label={rtl ? 'شاشات إضافية من بَيّنة' : 'Additional BAYYINAH screens'}>
                <a href={bayyinahWorkspacesImage} target="_blank" rel="noopener noreferrer" aria-label={rtl ? 'مساحات العمل' : 'Workspaces'} data-testid="link-bayyinah-workspaces-image">
                  <img src={bayyinahWorkspacesImage} alt={rtl ? 'مساحات العمل في بَيّنة' : 'BAYYINAH workspaces'} loading="lazy" decoding="async" />
                  <span>{rtl ? 'مساحات العمل' : 'Workspaces'}<ArrowUpRight size={12} /></span>
                </a>
                <a href={bayyinahReportsImage} target="_blank" rel="noopener noreferrer" aria-label={rtl ? 'إنشاء التقارير' : 'Report builder'} data-testid="link-bayyinah-reports-image">
                  <img src={bayyinahReportsImage} alt={rtl ? 'إنشاء التقارير في بَيّنة' : 'BAYYINAH report builder'} loading="lazy" decoding="async" />
                  <span>{rtl ? 'إنشاء التقارير' : 'Report builder'}<ArrowUpRight size={12} /></span>
                </a>
                <a href={bayyinahSettingsImage} target="_blank" rel="noopener noreferrer" aria-label={rtl ? 'الإعدادات' : 'Settings'} data-testid="link-bayyinah-settings-image">
                  <img src={bayyinahSettingsImage} alt={rtl ? 'إعدادات الحساب في بَيّنة' : 'BAYYINAH account settings'} loading="lazy" decoding="async" />
                  <span>{rtl ? 'الإعدادات' : 'Settings'}<ArrowUpRight size={12} /></span>
                </a>
              </div>
            </div>
            <div className="gaptrack-content">
              <div className="project-meta"><span>{rtl ? 'مشروع شخصي' : 'Personal project'}</span><span>{t.featured}</span></div>
              <h3>{rtl ? 'بَيّنة — منصة تحليل بيانات ومستندات مدعومة بالذكاء الاصطناعي' : 'BAYYINAH — AI-Powered Data & Document Intelligence Platform'}</h3>
              <p className="gaptrack-summary">{rtl ? 'منصة ثنائية اللغة تساعد الأفراد والفرق على تحليل الملفات والمستندات، وطرح أسئلة مبنية على الأدلة، وتصدير تقارير احترافية جاهزة للمشاركة.' : 'A bilingual platform that helps individuals and teams analyze spreadsheets and documents, ask evidence-grounded questions, and export polished, shareable reports.'}</p>
              <div className="gaptrack-story">
                <div><h4>{rtl ? 'المشكلة' : 'The challenge'}</h4><p>{rtl ? 'تحليل البيانات والمستندات يتطلب عادة أدوات متفرقة وخبرة تقنية، مما يبطئ اتخاذ القرار خصوصاً للفرق الصغيرة.' : 'Analyzing data and documents usually requires scattered tools and technical expertise, slowing down decisions for small teams.'}</p></div>
                <div><h4>{rtl ? 'الحل' : 'The approach'}</h4><p>{rtl ? 'مساحة عمل واحدة ترفع فيها الملفات، تسأل أسئلة بالعربي أو الإنجليزي، وتحصل على تحليلات وتقارير مبنية على بياناتك الفعلية.' : 'One workspace where you upload files, ask questions in Arabic or English, and get analysis and reports grounded in your real data.'}</p></div>
              </div>
              <div className="gaptrack-features">
                <h4>{rtl ? 'ما يقدمه النظام' : 'What the system does'}</h4>
                <ul data-testid="list-bayyinah-features">
                  <li>{rtl ? 'تحليل ملفات Excel وCSV ومستندات PDF وWord' : 'Analyzes Excel/CSV files and PDF/Word documents'}</li>
                  <li>{rtl ? 'محادثات ذكاء اصطناعي بالعربي والإنجليزي مبنية على بياناتك' : 'Bilingual AI conversations grounded in your own data'}</li>
                  <li>{rtl ? 'مساحات عمل للفرق مع صلاحيات وأدوار' : 'Team workspaces with role-based access'}</li>
                  <li>{rtl ? 'رسوم بيانية تفاعلية وتصدير تقارير PDF وWord وPowerPoint' : 'Interactive charts with PDF/Word/PowerPoint export'}</li>
                </ul>
              </div>
              <div className="gaptrack-stack">
                <h4>{rtl ? 'المكدس التقني' : 'Technology stack'}</h4>
                <div className="tag-list">{['React', 'TypeScript', 'Vite', 'Express', 'PostgreSQL', 'Drizzle ORM', 'OpenAI API', 'Tailwind CSS'].map((tool) => <span className="tag" key={tool}>{tool}</span>)}</div>
              </div>
              <a className="project-link gaptrack-link" href="https://bayyinah-d0s0.onrender.com" target="_blank" rel="noopener noreferrer" data-testid="link-bayyinah-live">{rtl ? 'الدخول إلى النظام' : 'Open the system'}<ArrowUpRight size={14} /></a>
            </div>
          </article>
          <article className="gaptrack-feature" data-testid="card-project-gaptrack">
            <div className="gaptrack-visual">
              <a href="https://gaptrack.infinityfreeapp.com/overview.php?i=1" target="_blank" rel="noopener noreferrer" aria-label={t.gaptrackLink} data-testid="link-gaptrack-preview">
                <img src={gaptrackImage} alt={t.gaptrackImageAlt} width="1227" height="583" loading="eager" decoding="async" />
              </a>
              <div className="gaptrack-preview-caption"><span>GAPTRACK</span><span>{rtl ? 'لوحة متابعة الشحنات' : 'Shipment overview'}</span></div>
              <div className="project-screen-gallery" aria-label={rtl ? 'شاشات إضافية من GapTrack' : 'Additional GapTrack screens'}>
                <a href={gaptrackMapImage} target="_blank" rel="noopener noreferrer" aria-label={t.gaptrackMapCaption} data-testid="link-gaptrack-live-map-image">
                  <img src={gaptrackMapImage} alt={rtl ? 'خريطة GapTrack الحية ومسار الشحنة' : 'GapTrack live map and shipment route'} loading="lazy" decoding="async" />
                  <span>{t.gaptrackMapCaption}<ArrowUpRight size={12} /></span>
                </a>
                <a href={gaptrackZonesImage} target="_blank" rel="noopener noreferrer" aria-label={t.gaptrackZonesCaption} data-testid="link-gaptrack-coverage-zones-image">
                  <img src={gaptrackZonesImage} alt={rtl ? 'خريطة مناطق فجوات التغطية في GapTrack' : 'GapTrack coverage gap zones map'} loading="lazy" decoding="async" />
                  <span>{t.gaptrackZonesCaption}<ArrowUpRight size={12} /></span>
                </a>
              </div>
            </div>
            <div className="gaptrack-content">
              <div className="project-meta"><span>{t.gaptrackLabel}</span><span>{t.featured}</span></div>
              <h3>{t.gaptrackTitle}</h3>
              <p className="gaptrack-summary">{t.gaptrackSummary}</p>
              <div className="gaptrack-story">
                <div><h4>{t.gaptrackProblemTitle}</h4><p>{t.gaptrackProblem}</p></div>
                <div><h4>{t.gaptrackSolutionTitle}</h4><p>{t.gaptrackSolution}</p></div>
              </div>
              <div className="gaptrack-features">
                <h4>{t.gaptrackFeaturesTitle}</h4>
                <ul data-testid="list-gaptrack-features">{t.gaptrackFeatures.map((feature, index) => <li key={feature} data-testid={`text-gaptrack-feature-${index}`}>{feature}</li>)}</ul>
              </div>
              <div className="gaptrack-stack">
                <h4>{t.gaptrackTechTitle}</h4>
                <div className="tag-list">{['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'Leaflet.js', 'XAMPP'].map((tool) => <span className="tag" key={tool}>{tool}</span>)}</div>
              </div>
              <div className="gaptrack-snapshot">
                <h4>{t.gaptrackSnapshotTitle}</h4>
                <div className="gaptrack-metrics">{t.gaptrackMetrics.map(([value, label], index) => <div className="gaptrack-metric" key={label} data-testid={`text-gaptrack-metric-${index}`}><strong>{value}</strong><span>{label}</span></div>)}</div>
              </div>
              <a className="project-link gaptrack-link" href="https://gaptrack.infinityfreeapp.com/overview.php?i=1" target="_blank" rel="noopener noreferrer" data-testid="link-gaptrack-live">{t.gaptrackLink}<ArrowUpRight size={14} /></a>
            </div>
          </article>
          <article className="gaptrack-feature majid-feature" data-testid="card-project-majid">
            <div className="gaptrack-visual majid-visual">
              <a href={majidScheduleImage} target="_blank" rel="noopener noreferrer" aria-label={t.majidScheduleCaption} data-testid="link-majid-schedule-image">
                <img src={majidScheduleImage} alt={t.majidImageAlt} width="1249" height="573" loading="lazy" decoding="async" />
              </a>
              <div className="gaptrack-preview-caption"><span>{t.majidBrand}</span><span>{t.majidScheduleCaption}</span></div>
              <div className="project-screen-gallery majid-gallery" aria-label={rtl ? 'شاشات مُجيد الإضافية' : 'Additional مُجيد screens'}>
                <a href={majidStudyPlanImage} target="_blank" rel="noopener noreferrer" aria-label={t.majidStudyPlanCaption} data-testid="link-majid-study-plan-image">
                  <img src={majidStudyPlanImage} alt={rtl ? 'الخطة الدراسية والسجل الأكاديمي في مُجيد' : 'مُجيد study plan and academic record'} loading="lazy" decoding="async" />
                  <span>{t.majidStudyPlanCaption}<ArrowUpRight size={12} /></span>
                </a>
                <a href={majidCourseSearchImage} target="_blank" rel="noopener noreferrer" aria-label={t.majidCourseSearchCaption} data-testid="link-majid-course-search-image">
                  <img src={majidCourseSearchImage} alt={rtl ? 'واجهة البحث عن المقررات في مُجيد' : 'مُجيد course search interface'} loading="lazy" decoding="async" />
                  <span>{t.majidCourseSearchCaption}<ArrowUpRight size={12} /></span>
                </a>
              </div>
            </div>
            <div className="gaptrack-content">
              <div className="project-meta"><span>{t.majidLabel}</span><span>{t.majidBrand}</span></div>
              <h3>{t.majidTitle}</h3>
              <p className="gaptrack-summary">{t.majidSummary}</p>
              <div className="majid-team-credit" data-testid="majid-team-credit">
                <h4>{t.majidTeamTitle}</h4>
                <p>{t.majidTeam}</p>
              </div>
              <div className="majid-approval" data-testid="majid-approval">
                <h4>{t.majidApprovalTitle}</h4>
                <p>{t.majidApproval}</p>
              </div>
              <div className="majid-detail-grid">
                {t.majidHighlights.map((highlight) => (
                  <div className="majid-detail-item" key={highlight.title}>
                    <h4>{highlight.title}</h4>
                    <p>{highlight.text}</p>
                  </div>
                ))}
              </div>
              <div className="majid-tech-stack">
                <h4>{t.majidTechTitle}</h4>
                <div className="majid-tech-groups">
                  {t.majidTechGroups.map((group) => (
                    <div className="majid-tech-group" key={group.label}>
                      <span className="majid-tech-label">{group.label}</span>
                      <div className="majid-tech-tags">{group.items.map((tool) => <span key={tool}>{tool}</span>)}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="majid-testing" aria-label={t.majidTestingTitle} data-testid="majid-test-counts">
                <h4>{t.majidTestingTitle}</h4>
                <div>{t.majidTestCounts.map(([count, label]) => <span key={label}><strong>{count}</strong> {label}</span>)}</div>
              </div>
              <a className="project-link gaptrack-link" href="https://moujeed.app/" target="_blank" rel="noopener noreferrer" data-testid="link-majid-live">{t.majidLink}<ArrowUpRight size={14} /></a>
            </div>
          </article>
          <div className="projects-grid">
            {t.projectNames.slice(1).map((name, index) => {
              const projectIndex = index + 1;
              return (
              <article className="project-card" key={name} data-testid={`card-project-${projectIndex}`}>
                <div className="project-meta"><span>{t.projectLabel} 0{projectIndex + 1}</span></div>
                <h3>{name}</h3>
                <p>{t.projectDescriptions[projectIndex]}</p>
                <div className="tag-list">
                  {(projectIndex === 1 ? ['FastAPI', 'SQLite', 'SQLModel'] :
                    projectIndex === 2 ? ['CMMI', 'SPEM', rtl ? 'محاكاة إحصائية' : 'Statistical simulation'] :
                    projectIndex === 3 ? [rtl ? 'هندسة البرمجيات' : 'Software engineering', rtl ? 'تصميم قواعد البيانات' : 'Database design'] :
                    projectIndex === 4 ? ['Java', 'OOP'] :
                    projectIndex === 5 ? ['UI/UX', rtl ? 'مخططات أولية' : 'Wireframing'] : ['R', rtl ? 'تحليل إحصائي' : 'Statistical analysis']).map(tag => <span className="tag" key={tag}>{tag}</span>)}
                </div>
                <a className="project-link" href={projectLinks[projectIndex]} target="_blank" rel="noopener noreferrer" data-testid={`link-project-${projectIndex}`}>{projectIndex === 3 ? t.parkingReport : t.report}<ArrowUpRight size={14} /></a>
              </article>
            )})}
          </div>
        </div>
      </section>
      <section className="section section-dark" id="skills">
        <div className="shell skill-layout">
          <div>
            <div className="section-kicker">{t.skillsKicker}</div>
            <h2 className="section-title">{t.skillsTitle}</h2>
            <p className="skill-intro">{t.skillsIntro}</p>
          </div>
          <div className="skill-groups">
            {t.skillGroups.map(([title, skills]) => <div className="skill-group" key={title}>
              <h3>{title}</h3>
              <div className="skill-pills">{skills.map(skill => <span key={skill}>{skill}</span>)}</div>
            </div>)}
          </div>
        </div>
      </section>
      <section className="section" id="learning">
        <div className="shell">
          <div className="section-head">
            <div className="section-kicker">{t.learnKicker}</div>
            <div><h2 className="section-title">{t.learnTitle}</h2><p className="section-intro">{t.learnIntro}</p></div>
          </div>
          <div className="credentials">
            <div className="credential-col">
              <h3>{t.certificates}</h3>
              <ul className="credential-list">{t.certificateNames.map((name, index) => <li key={name}><a className="credential-link" href={certificateLinks[index]} target="_blank" rel="noopener noreferrer" data-testid={`link-certificate-${index}`}><span>{name}<small>{t.certificateProviders[index]}</small></span><ArrowUpRight size={13} aria-hidden="true" /></a></li>)}</ul>
            </div>
            <div className="credential-col">
              <h3>{t.workshops}</h3>
              <ul className="credential-list">{t.workshopNames.map((name, index) => <li key={name}><a className="credential-link" href={workshopLinks[index]} target="_blank" rel="noopener noreferrer" data-testid={`link-workshop-${index}`}><span>{name}</span><ArrowUpRight size={13} aria-hidden="true" /></a></li>)}</ul>
            </div>
          </div>
          <div className="cv-panel" id="cv" data-testid="panel-cv">
            <div><h3>{t.cvTitle}</h3><p>{t.cvText}</p></div>
            <a className="cv-download" href={cvUrl} download="Abdulaziz-Alsaeed-CV.pdf" data-testid="link-cv-download">{t.cvSlot}<ArrowDown size={14} /></a>
          </div>
        </div>
      </section>
      <section className="section section-dark" id="contact">
        <div className="shell contact-wrap">
          <div>
            <div className="section-kicker">{t.contactKicker}</div>
            <h2 className="contact-title">{t.contactTitle}</h2>
            <p className="section-intro">{t.contactText}</p>
          </div>
          <div className="contact-links">
            <a className="contact-row" href="mailto:azizom555723@gmail.com" data-testid="link-email"><span>{t.email}</span><span>azizom555723@gmail.com</span><ArrowUpRight size={15} /></a>
            <a className="contact-row" href="https://www.linkedin.com/in/abdulaziz-alsaed-a28b8a34a" target="_blank" rel="noopener noreferrer" data-testid="link-linkedin"><span>{t.linkedin}</span><span>abdulaziz-alsaed</span><ArrowUpRight size={15} /></a>
            <a className="contact-row" href="https://github.com/1828373Aziz" target="_blank" rel="noopener noreferrer" data-testid="link-github"><span>GitHub</span><span>1828373Aziz</span><ArrowUpRight size={15} /></a>
          </div>
        </div>
      </section>
      <footer className="shell footer">
        <span><strong>{t.name}</strong> · {t.footerNote}</span>
        <a href="#top" data-testid="link-back-top">{t.footerTop}<ArrowUpRight size={13} /></a>
      </footer>
    </main>
  );
}

function Router() {
  return (
    // Keep a shared shell (sidebar, navbar) outside the boundary so it
    // survives a page crash.
    <RoutedErrorBoundary>
      <Switch>
        <Route path="/" component={Home} />
        <Route component={NotFound} />
      </Switch>
    </RoutedErrorBoundary>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
