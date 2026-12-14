/**
 * Rich content for service detail pages (bilingual EN/AR).
 * `{service}` inside shared strings is replaced with the localized service name.
 * Per-service `solutions` and `benefits` keep the copy relevant to each trade.
 */

export const sharedContent = {
  en: {
    whyTitle: 'Why choose Desert Rise for {service}?',
    whyLead:
      'One accountable team handles the planning, workmanship, and finishing, so your project stays on time, on budget, and stress-free.',
    badgeValue: '15+',
    badgeLabel: 'Years of experience',
    why: [
      {
        icon: 'userCheck',
        title: 'Experienced professionals',
        text: 'Skilled, vetted technicians with years of hands-on experience across Dubai homes and businesses.',
      },
      {
        icon: 'pen',
        title: 'Tailored solutions',
        text: 'Every plan is shaped around your space, your budget, and the way you actually use it.',
      },
      {
        icon: 'shield',
        title: 'Quality materials',
        text: 'Durable, premium-grade materials and fittings chosen for lasting performance and finish.',
      },
      {
        icon: 'clock',
        title: 'On-time delivery',
        text: 'Clear timelines, regular updates, and a tidy handover. We respect your time and property.',
      },
    ],
    solutionsTitle: 'Comprehensive {service} solutions',
    solutionsLead:
      'From the first visit to the final touch-up, here is how we cover every part of your {service} project.',
    benefitsTitle: 'Benefits of {service}',
    processTitle: 'How we work',
    processLead: 'A simple, transparent process so you always know what happens next.',
    faqTitle: 'Frequently asked questions',
    faq: [
      {
        q: 'How much does {service} cost in Dubai?',
        a: 'Every project is different. After a free site visit we provide a clear, itemised quote with no hidden costs, tailored to the scope and materials you choose.',
      },
      {
        q: 'How long will my {service} take?',
        a: 'Timelines depend on the size and scope of the work. We agree a realistic schedule up front and keep you updated at every stage until handover.',
      },
      {
        q: 'Do you handle permits and approvals?',
        a: 'Where municipality approvals are required, our team guides you through the process and coordinates the paperwork as part of the project.',
      },
      {
        q: 'Do you offer a free quote?',
        a: 'Yes. Book a free consultation and site visit, and we will assess the work and send a detailed quote with no obligation.',
      },
    ],
  },
  ar: {
    whyTitle: 'لماذا تختار ديزرت رايز لخدمة {service}؟',
    whyLead:
      'فريق واحد مسؤول يتولى التخطيط والتنفيذ والتشطيب، ليبقى مشروعك في الوقت والميزانية وبلا متاعب.',
    badgeValue: '+15',
    badgeLabel: 'سنة من الخبرة',
    why: [
      {
        icon: 'userCheck',
        title: 'فريق محترف',
        text: 'فنيون مهرة ومعتمدون بخبرة عملية طويلة في منازل وأعمال دبي.',
      },
      {
        icon: 'pen',
        title: 'حلول مخصصة',
        text: 'كل خطة تُصمم حول مساحتك وميزانيتك وطريقة استخدامك الفعلية.',
      },
      {
        icon: 'shield',
        title: 'مواد عالية الجودة',
        text: 'مواد وتجهيزات متينة بجودة عالية مختارة لأداء وتشطيب يدومان طويلاً.',
      },
      {
        icon: 'clock',
        title: 'تسليم في الموعد',
        text: 'مواعيد واضحة وتحديثات منتظمة وتسليم نظيف. نحترم وقتك وممتلكاتك.',
      },
    ],
    solutionsTitle: 'حلول {service} الشاملة',
    solutionsLead: 'من أول زيارة إلى آخر لمسة، هكذا نغطي كل جزء من مشروع {service}.',
    benefitsTitle: 'فوائد {service}',
    processTitle: 'كيف نعمل',
    processLead: 'عملية بسيطة وشفافة لتعرف دائماً ما الخطوة التالية.',
    faqTitle: 'الأسئلة الشائعة',
    faq: [
      {
        q: 'كم تكلفة {service} في دبي؟',
        a: 'كل مشروع مختلف. بعد زيارة موقع مجانية نقدم عرض سعر واضحاً ومفصلاً دون تكاليف خفية، حسب النطاق والمواد التي تختارها.',
      },
      {
        q: 'كم يستغرق {service}؟',
        a: 'تعتمد المدة على حجم العمل ونطاقه. نتفق على جدول واقعي مسبقاً ونبقيك على اطلاع في كل مرحلة حتى التسليم.',
      },
      {
        q: 'هل تتولون التصاريح والموافقات؟',
        a: 'عند الحاجة إلى موافقات البلدية، يرشدك فريقنا خلال الإجراءات وينسق الأوراق كجزء من المشروع.',
      },
      {
        q: 'هل تقدمون عرض سعر مجاني؟',
        a: 'نعم. احجز استشارة وزيارة موقع مجانية، وسنقيّم العمل ونرسل عرضاً مفصلاً دون أي التزام.',
      },
    ],
  },
}

export const serviceExtras = {
  villa: {
    en: {
      solutions: [
        {
          title: 'Interior renovation',
          text: 'Full interior upgrades across living areas, bedrooms, kitchens, and bathrooms with premium finishes.',
        },
        {
          title: 'Exterior and facade',
          text: 'Facade refreshes, cladding, painting, and landscaping that lift your villa’s curb appeal.',
        },
        {
          title: 'Extensions and layout',
          text: 'New rooms, majlis additions, and reworked layouts that add usable space without losing charm.',
        },
        {
          title: 'Kitchens and bathrooms',
          text: 'Modern, functional kitchens and serene bathrooms built with durable, easy-care materials.',
        },
      ],
      benefits: [
        {
          title: 'Increased property value',
          text: 'A well-renovated villa commands stronger resale and rental value.',
        },
        {
          title: 'Enhanced comfort',
          text: 'Layouts, light, and finishes tailored to everyday family life.',
        },
        {
          title: 'Energy efficiency',
          text: 'Modern fixtures and insulation that help reduce running costs.',
        },
      ],
    },
    ar: {
      solutions: [
        {
          title: 'التجديد الداخلي',
          text: 'ترقيات داخلية كاملة لغرف المعيشة والنوم والمطابخ والحمامات بتشطيبات فاخرة.',
        },
        {
          title: 'الواجهات الخارجية',
          text: 'تجديد الواجهات والكسوة والدهان والتنسيق الخارجي لرفع جاذبية الفيلا.',
        },
        {
          title: 'التوسعات والمخططات',
          text: 'غرف جديدة وإضافات مجلس ومخططات معاد تنظيمها تضيف مساحة عملية دون فقدان الطابع.',
        },
        {
          title: 'المطابخ والحمامات',
          text: 'مطابخ عصرية عملية وحمامات هادئة بمواد متينة سهلة العناية.',
        },
      ],
      benefits: [
        {
          title: 'زيادة قيمة العقار',
          text: 'الفيلا المجددة تحقق قيمة بيع وإيجار أقوى.',
        },
        {
          title: 'راحة أكبر',
          text: 'مخططات وإضاءة وتشطيبات مصممة للحياة اليومية للأسرة.',
        },
        {
          title: 'كفاءة الطاقة',
          text: 'تجهيزات حديثة وعزل يساعدان على خفض تكاليف التشغيل.',
        },
      ],
    },
  },
  apartment: {
    en: {
      solutions: [
        {
          title: 'Space-smart layouts',
          text: 'Open, efficient layouts that make compact apartments feel larger and brighter.',
        },
        {
          title: 'Kitchen and bath upgrades',
          text: 'Modern kitchens and bathrooms fitted to maximise storage and daily comfort.',
        },
        {
          title: 'Flooring, paint and lighting',
          text: 'Fresh floors, clean paintwork, and layered lighting that transform the look.',
        },
        {
          title: 'Storage solutions',
          text: 'Built-in wardrobes, shelving, and clever joinery that keep clutter out of sight.',
        },
      ],
      benefits: [
        {
          title: 'More usable space',
          text: 'Smarter layouts and storage free up room you did not know you had.',
        },
        {
          title: 'Higher rental appeal',
          text: 'Updated apartments attract better tenants and command higher rent.',
        },
        {
          title: 'Low-maintenance finish',
          text: 'Durable, easy-clean materials suited to busy city living.',
        },
      ],
    },
    ar: {
      solutions: [
        {
          title: 'مخططات ذكية للمساحة',
          text: 'مخططات مفتوحة وفعّالة تجعل الشقق الصغيرة تبدو أكبر وأكثر إشراقاً.',
        },
        {
          title: 'ترقية المطبخ والحمام',
          text: 'مطابخ وحمامات عصرية تزيد التخزين والراحة اليومية.',
        },
        {
          title: 'الأرضيات والدهان والإضاءة',
          text: 'أرضيات جديدة ودهان نظيف وإضاءة متعددة الطبقات تغيّر المظهر.',
        },
        {
          title: 'حلول التخزين',
          text: 'خزائن مدمجة وأرفف ونجارة ذكية تبقي الفوضى بعيدة عن الأنظار.',
        },
      ],
      benefits: [
        {
          title: 'مساحة أكبر',
          text: 'مخططات وتخزين أذكى يحرران مساحة لم تكن تتوقعها.',
        },
        {
          title: 'جاذبية إيجارية أعلى',
          text: 'الشقق المحدثة تجذب مستأجرين أفضل وبإيجار أعلى.',
        },
        {
          title: 'تشطيب قليل الصيانة',
          text: 'مواد متينة سهلة التنظيف تناسب الحياة المدينة المزدحمة.',
        },
      ],
    },
  },
  shops: {
    en: {
      solutions: [
        {
          title: 'Retail fit-out',
          text: 'Complete shop interiors designed around your brand, products, and customer flow.',
        },
        {
          title: 'Display and counters',
          text: 'Smart shelving, display units, and counters that showcase stock and boost sales.',
        },
        {
          title: 'Lighting and signage',
          text: 'Feature lighting and signage that draw customers in and guide them inside.',
        },
        {
          title: 'Fast openings',
          text: 'Tight, coordinated schedules so you can open on time and start trading sooner.',
        },
      ],
      benefits: [
        {
          title: 'Strong first impression',
          text: 'A polished storefront invites customers in and builds trust.',
        },
        {
          title: 'Better sales flow',
          text: 'Layouts that guide shoppers naturally toward purchase decisions.',
        },
        {
          title: 'Durable commercial finish',
          text: 'High-traffic materials that stay sharp under daily use.',
        },
      ],
    },
    ar: {
      solutions: [
        {
          title: 'تجهيز المتاجر',
          text: 'تصميم داخلي كامل للمتجر حول علامتك ومنتجاتك وحركة العملاء.',
        },
        {
          title: 'العرض والكاونترات',
          text: 'أرفف ووحدات عرض وكاونترات ذكية تُبرز البضاعة وتزيد المبيعات.',
        },
        {
          title: 'الإضاءة واللوحات',
          text: 'إضاءة مميزة ولوحات تجذب العملاء وتوجههم إلى الداخل.',
        },
        {
          title: 'افتتاح سريع',
          text: 'جداول منسقة بدقة لتفتتح في الموعد وتبدأ التجارة أسرع.',
        },
      ],
      benefits: [
        {
          title: 'انطباع أول قوي',
          text: 'واجهة متقنة تدعو العملاء للدخول وتبني الثقة.',
        },
        {
          title: 'تدفق بيع أفضل',
          text: 'مخططات توجه المتسوقين بسلاسة نحو قرار الشراء.',
        },
        {
          title: 'تشطيب تجاري متين',
          text: 'مواد تتحمل الحركة العالية وتبقى بمظهر لائق يومياً.',
        },
      ],
    },
  },
  offices: {
    en: {
      solutions: [
        {
          title: 'Office fit-out',
          text: 'Full workspace design and build that reflects your brand and supports your team.',
        },
        {
          title: 'Partitions and rooms',
          text: 'Glass partitions, meeting rooms, and quiet zones for focus and collaboration.',
        },
        {
          title: 'Electrical and data',
          text: 'Reliable power, structured cabling, and lighting planned for productivity.',
        },
        {
          title: 'Furniture and finishes',
          text: 'Practical layouts and durable finishes that balance comfort and professionalism.',
        },
      ],
      benefits: [
        {
          title: 'Productive environment',
          text: 'Well-planned spaces help your team focus and work efficiently.',
        },
        {
          title: 'Professional image',
          text: 'A clean, modern office makes the right impression on clients.',
        },
        {
          title: 'Flexible and scalable',
          text: 'Modular layouts that adapt as your business grows.',
        },
      ],
    },
    ar: {
      solutions: [
        {
          title: 'تجهيز المكاتب',
          text: 'تصميم وبناء مساحة عمل كاملة تعكس علامتك وتدعم فريقك.',
        },
        {
          title: 'القواطع والغرف',
          text: 'قواطع زجاجية وغرف اجتماعات ومناطق هادئة للتركيز والتعاون.',
        },
        {
          title: 'الكهرباء والشبكات',
          text: 'طاقة موثوقة وكابلات منظمة وإضاءة مخططة للإنتاجية.',
        },
        {
          title: 'الأثاث والتشطيبات',
          text: 'مخططات عملية وتشطيبات متينة توازن بين الراحة والمهنية.',
        },
      ],
      benefits: [
        {
          title: 'بيئة منتجة',
          text: 'مساحات مخططة جيداً تساعد فريقك على التركيز والعمل بكفاءة.',
        },
        {
          title: 'صورة مهنية',
          text: 'مكتب نظيف وعصري يترك الانطباع الصحيح لدى العملاء.',
        },
        {
          title: 'مرونة وتوسع',
          text: 'مخططات معيارية تتكيف مع نمو أعمالك.',
        },
      ],
    },
  },
  bedroom: {
    en: {
      solutions: [
        {
          title: 'Custom wardrobes',
          text: 'Made-to-measure wardrobes and storage that maximise every centimetre.',
        },
        {
          title: 'Flooring and paint',
          text: 'Warm flooring and calm colour schemes for a restful atmosphere.',
        },
        {
          title: 'Lighting and ceilings',
          text: 'Layered lighting and ceiling details that set the mood.',
        },
        {
          title: 'Built-in joinery',
          text: 'Headboards, side tables, and joinery crafted to fit your space.',
        },
      ],
      benefits: [
        {
          title: 'Better sleep and calm',
          text: 'Softer lighting and quiet finishes create a restful retreat.',
        },
        {
          title: 'More storage',
          text: 'Smart wardrobes keep the room tidy and clutter-free.',
        },
        {
          title: 'Personal style',
          text: 'Designs tailored to your taste, not a showroom template.',
        },
      ],
    },
    ar: {
      solutions: [
        {
          title: 'خزائن مخصصة',
          text: 'خزائن وتخزين مصممة حسب المقاس لاستغلال كل سنتيمتر.',
        },
        {
          title: 'الأرضيات والدهان',
          text: 'أرضيات دافئة وألوان هادئة لأجواء مريحة.',
        },
        {
          title: 'الإضاءة والأسقف',
          text: 'إضاءة متعددة الطبقات وتفاصيل أسقف تضبط الأجواء.',
        },
        {
          title: 'نجارة مدمجة',
          text: 'لوحات رأس السرير وطاولات جانبية ونجارة مصممة لمساحتك.',
        },
      ],
      benefits: [
        {
          title: 'نوم أفضل وهدوء',
          text: 'إضاءة أنعم وتشطيبات هادئة تصنع ملاذاً مريحاً.',
        },
        {
          title: 'تخزين أكبر',
          text: 'خزائن ذكية تحافظ على ترتيب الغرفة وخالية من الفوضى.',
        },
        {
          title: 'أسلوب شخصي',
          text: 'تصاميم حسب ذوقك لا قالب معرض جاهز.',
        },
      ],
    },
  },
  kitchen: {
    en: {
      solutions: [
        {
          title: 'Custom cabinetry',
          text: 'Bespoke cabinets with smart storage and soft-close hardware.',
        },
        {
          title: 'Countertops and backsplash',
          text: 'Durable quartz, porcelain, and stone surfaces that suit daily cooking.',
        },
        {
          title: 'Layout and islands',
          text: 'Efficient work triangles and islands that improve flow and hosting.',
        },
        {
          title: 'Appliances and services',
          text: 'Coordinated plumbing, electrical, and appliance installation.',
        },
      ],
      benefits: [
        {
          title: 'Joy of cooking',
          text: 'A well-planned kitchen makes daily cooking easier and safer.',
        },
        {
          title: 'Added home value',
          text: 'A modern kitchen is one of the strongest value upgrades.',
        },
        {
          title: 'Easy to maintain',
          text: 'Stain-resistant surfaces and hardware that stay beautiful.',
        },
      ],
    },
    ar: {
      solutions: [
        {
          title: 'خزائن مخصصة',
          text: 'خزائن حسب الطلب بتخزين ذكي ومفصلات إغلاق ناعم.',
        },
        {
          title: 'الأسطح والجدار',
          text: 'أسطح كوارتز وبورسلان وحجر متينة تناسب الطبخ اليومي.',
        },
        {
          title: 'المخططات والجزر',
          text: 'مثلثات عمل فعّالة وجزر تحسن الحركة والاستضافة.',
        },
        {
          title: 'الأجهزة والخدمات',
          text: 'تنسيق السباكة والكهرباء وتركيب الأجهزة.',
        },
      ],
      benefits: [
        {
          title: 'متعة الطبخ',
          text: 'مطبخ مخطط جيداً يجعل الطبخ اليومي أسهل وأكثر أماناً.',
        },
        {
          title: 'قيمة أعلى للمنزل',
          text: 'المطبخ العصري من أقوى ترقيات القيمة.',
        },
        {
          title: 'سهولة العناية',
          text: 'أسطح مقاومة للبقع وتجهيزات تبقى جميلة.',
        },
      ],
    },
  },
  bathroom: {
    en: {
      solutions: [
        {
          title: 'Waterproofing and tiling',
          text: 'Reliable waterproofing and precise tiling that prevent leaks and last for years.',
        },
        {
          title: 'Sanitary ware',
          text: 'Modern fixtures, fittings, and vanities chosen for comfort and durability.',
        },
        {
          title: 'Plumbing and drainage',
          text: 'Correct water pressure, drainage, and ventilation designed to work quietly.',
        },
        {
          title: 'Lighting and finish',
          text: 'Moisture-safe lighting and finishes that keep the room fresh and calm.',
        },
      ],
      benefits: [
        {
          title: 'Long-lasting protection',
          text: 'Proper waterproofing protects your home from costly water damage.',
        },
        {
          title: 'Daily comfort',
          text: 'Better ventilation and lighting keep the bathroom fresh and usable.',
        },
        {
          title: 'Premium look',
          text: 'Clean lines and quality fixtures deliver a hotel-like feel.',
        },
      ],
    },
    ar: {
      solutions: [
        {
          title: 'العزل والتبليط',
          text: 'عزل موثوق وتبليط دقيق يمنعان التسرب ويستمران لسنوات.',
        },
        {
          title: 'الأدوات الصحية',
          text: 'تجهيزات ومغاسل عصرية مختارة للراحة والمتانة.',
        },
        {
          title: 'السباكة والصرف',
          text: 'ضغط مياه وصرف وتهوية صحيحة تعمل بهدوء.',
        },
        {
          title: 'الإضاءة والتشطيب',
          text: 'إضاءة آمنة للرطوبة وتشطيبات تحافظ على انتعاش الغرفة وهدوئها.',
        },
      ],
      benefits: [
        {
          title: 'حماية تدوم',
          text: 'العزل الصحيح يحمي منزلك من أضرار المياه المكلفة.',
        },
        {
          title: 'راحة يومية',
          text: 'تهوية وإضاءة أفضل تحافظ على انتعاش الحمام وسهولة استخدامه.',
        },
        {
          title: 'مظهر فاخر',
          text: 'خطوط نظيفة وتجهيزات عالية الجودة تمنح إحساساً فندقياً.',
        },
      ],
    },
  },
  living: {
    en: {
      solutions: [
        {
          title: 'Feature walls and ceilings',
          text: 'Statement walls, coffers, and ceiling details that anchor the room.',
        },
        {
          title: 'Flooring and paint',
          text: 'Durable floors and fresh paint that set the tone for the whole home.',
        },
        {
          title: 'Lighting and TV units',
          text: 'Layered lighting and custom media walls that combine looks and function.',
        },
        {
          title: 'Furniture layout',
          text: 'Comfortable seating plans and built-ins that make the space work.',
        },
      ],
      benefits: [
        {
          title: 'Strong first impression',
          text: 'The living room sets the tone for your entire home.',
        },
        {
          title: 'Family comfort',
          text: 'Comfortable, well-lit layouts designed for relaxing and hosting.',
        },
        {
          title: 'Timeless style',
          text: 'Balanced, durable finishes that stay elegant for years.',
        },
      ],
    },
    ar: {
      solutions: [
        {
          title: 'الجدران والأسقف المميزة',
          text: 'جدران مميزة وتفاصيل أسقف تمنح الغرفة طابعها.',
        },
        {
          title: 'الأرضيات والدهان',
          text: 'أرضيات متينة ودهان جديد يحددان أجواء المنزل كله.',
        },
        {
          title: 'الإضاءة ووحدات التلفاز',
          text: 'إضاءة متعددة الطبقات وجدران إعلامية مخصصة تجمع المظهر والوظيفة.',
        },
        {
          title: 'توزيع الأثاث',
          text: 'مخططات جلوس مريحة ووحدات مدمجة تجعل المساحة عملية.',
        },
      ],
      benefits: [
        {
          title: 'انطباع أول قوي',
          text: 'غرفة المعيشة تحدد طابع منزلك بالكامل.',
        },
        {
          title: 'راحة العائلة',
          text: 'مخططات مريحة وجيدة الإضاءة للاسترخاء والاستضافة.',
        },
        {
          title: 'أسلوب خالد',
          text: 'تشطيبات متوازنة ومتينة تبقى أنيقة لسنوات.',
        },
      ],
    },
  },
  landscaping: {
    en: {
      solutions: [
        {
          title: 'Garden design',
          text: 'Planting schemes and layouts that thrive in Dubai’s climate.',
        },
        {
          title: 'Lawns and irrigation',
          text: 'Green lawns with efficient, water-wise irrigation systems.',
        },
        {
          title: 'Outdoor lighting',
          text: 'Path, deck, and feature lighting that extends evenings outdoors.',
        },
        {
          title: 'Maintenance plans',
          text: 'Regular care that keeps gardens healthy and tidy all year.',
        },
      ],
      benefits: [
        {
          title: 'Inviting outdoor space',
          text: 'A well-designed garden becomes an extra living area.',
        },
        {
          title: 'Lower water bills',
          text: 'Smart irrigation reduces waste while keeping plants healthy.',
        },
        {
          title: 'Kerb appeal',
          text: 'A tidy landscape lifts the look and value of your property.',
        },
      ],
    },
    ar: {
      solutions: [
        {
          title: 'تصميم الحدائق',
          text: 'مخططات وزراعة تزدهر في مناخ دبي.',
        },
        {
          title: 'المروج والري',
          text: 'مروج خضراء بأنظمة ري فعّالة وموفرة للمياه.',
        },
        {
          title: 'الإضاءة الخارجية',
          text: 'إضاءة للممرات والأسطح والعناصر تمدد الأمسيات في الهواء الطلق.',
        },
        {
          title: 'خطط الصيانة',
          text: 'عناية منتظمة تحافظ على الحدائق صحية ومرتبة طوال العام.',
        },
      ],
      benefits: [
        {
          title: 'مساحة خارجية جذابة',
          text: 'الحديقة المصممة جيداً تصبح مساحة معيشة إضافية.',
        },
        {
          title: 'فواتير مياه أقل',
          text: 'الري الذكي يقلل الهدر ويحافظ على صحة النباتات.',
        },
        {
          title: 'جاذبية خارجية',
          text: 'الحديقة المرتبة ترفع مظهر العقار وقيمته.',
        },
      ],
    },
  },
  ac: {
    en: {
      solutions: [
        {
          title: 'Diagnostics and repair',
          text: 'Accurate fault-finding and fast repairs for split and central systems.',
        },
        {
          title: 'Gas refill and leak fix',
          text: 'Safe gas top-ups and leak sealing that restore cooling power.',
        },
        {
          title: 'Deep cleaning',
          text: 'Coil, duct, and filter cleaning for cleaner air and lower bills.',
        },
        {
          title: 'Installation and upgrade',
          text: 'New unit supply, installation, and efficiency upgrades.',
        },
      ],
      benefits: [
        {
          title: 'Reliable cooling',
          text: 'Consistent comfort through the hottest Dubai months.',
        },
        {
          title: 'Cleaner air',
          text: 'Deep cleaning reduces dust, allergens, and odours.',
        },
        {
          title: 'Lower energy bills',
          text: 'Efficient systems use less power and last longer.',
        },
      ],
    },
    ar: {
      solutions: [
        {
          title: 'التشخيص والإصلاح',
          text: 'كشف دقيق للأعطال وإصلاح سريع للأنظمة المنفصلة والمركزية.',
        },
        {
          title: 'تعبئة الغاز وإصلاح التسرب',
          text: 'تعبئة غاز آمنة وإغلاق التسربات لاستعادة قوة التبريد.',
        },
        {
          title: 'التنظيف العميق',
          text: 'تنظيف الملفات والمجاري والفلاتر لهواء أنظف وفواتير أقل.',
        },
        {
          title: 'التركيب والترقية',
          text: 'توريد وتركيب وحدات جديدة وترقيات كفاءة.',
        },
      ],
      benefits: [
        {
          title: 'تبريد موثوق',
          text: 'راحة مستمرة خلال أشد أشهر دبي حرارة.',
        },
        {
          title: 'هواء أنظف',
          text: 'التنظيف العميق يقلل الغبار ومسببات الحساسية والروائح.',
        },
        {
          title: 'فواتير طاقة أقل',
          text: 'الأنظمة الفعّالة تستهلك أقل وتدوم أطول.',
        },
      ],
    },
  },
  electrical: {
    en: {
      solutions: [
        {
          title: 'Wiring and rewiring',
          text: 'Safe, code-compliant wiring for new builds and upgrades.',
        },
        {
          title: 'Lighting installation',
          text: 'Interior, exterior, and feature lighting fitted cleanly.',
        },
        {
          title: 'Fault finding',
          text: 'Fast tracing and repair of tripping, outages, and faults.',
        },
        {
          title: 'Safety inspections',
          text: 'Load checks and upgrades that keep your property compliant.',
        },
      ],
      benefits: [
        {
          title: 'Safety first',
          text: 'Correct wiring protects your family and property.',
        },
        {
          title: 'Fewer outages',
          text: 'Reliable circuits mean fewer trips and disruptions.',
        },
        {
          title: 'Modern convenience',
          text: 'Smart switches and lighting that fit today’s living.',
        },
      ],
    },
    ar: {
      solutions: [
        {
          title: 'التمديدات وإعادة التمديد',
          text: 'تمديدات آمنة مطابقة للكود للمباني الجديدة والترقيات.',
        },
        {
          title: 'تركيب الإضاءة',
          text: 'إضاءة داخلية وخارجية ومميزة تُركب بعناية.',
        },
        {
          title: 'كشف الأعطال',
          text: 'تتبع وإصلاح سريع للفصل والانقطاع والأعطال.',
        },
        {
          title: 'فحوصات السلامة',
          text: 'فحص الأحمال وترقيات تحافظ على مطابقة عقارك.',
        },
      ],
      benefits: [
        {
          title: 'السلامة أولاً',
          text: 'التمديدات الصحيحة تحمي عائلتك وممتلكاتك.',
        },
        {
          title: 'انقطاعات أقل',
          text: 'الدوائر الموثوقة تعني فصلات وإزعاجاً أقل.',
        },
        {
          title: 'راحة عصرية',
          text: 'مفاتيح وإضاءة ذكية تناسب الحياة الحديثة.',
        },
      ],
    },
  },
  handyman: {
    en: {
      solutions: [
        {
          title: 'Fixtures and fittings',
          text: 'Secure installation and repair of shelves, curtains, and fittings.',
        },
        {
          title: 'Minor repairs',
          text: 'Doors, locks, handles, and small fixes done neatly.',
        },
        {
          title: 'Furniture assembly',
          text: 'Flat-pack and custom furniture assembled and fixed safely.',
        },
        {
          title: 'Odd jobs',
          text: 'One visit to clear your whole to-do list professionally.',
        },
      ],
      benefits: [
        {
          title: 'Save time',
          text: 'Skip the DIY stress and get everything done in one visit.',
        },
        {
          title: 'Neat, safe work',
          text: 'Fittings and repairs done properly the first time.',
        },
        {
          title: 'Trusted hands',
          text: 'Reliable professionals you can welcome into your home.',
        },
      ],
    },
    ar: {
      solutions: [
        {
          title: 'التجهيزات والتركيبات',
          text: 'تركيب وإصلاح آمن للأرفف والستائر والتجهيزات.',
        },
        {
          title: 'إصلاحات بسيطة',
          text: 'أبواب وأقفال ومقابض وإصلاحات صغيرة بإتقان.',
        },
        {
          title: 'تجميع الأثاث',
          text: 'تجميع وتثبيت الأثاث الجاهز والمخصص بأمان.',
        },
        {
          title: 'مهام متفرقة',
          text: 'زيارة واحدة لإنجاز قائمة مهامك كاملة باحتراف.',
        },
      ],
      benefits: [
        {
          title: 'توفير الوقت',
          text: 'تجنب عناء الأعمال بنفسك وأنجز كل شيء في زيارة واحدة.',
        },
        {
          title: 'عمل نظيف وآمن',
          text: 'تركيبات وإصلاحات تُنجز بشكل صحيح من أول مرة.',
        },
        {
          title: 'أيدٍ موثوقة',
          text: 'محترفون موثوقون ترحب بهم في منزلك.',
        },
      ],
    },
  },
  plumbing: {
    en: {
      solutions: [
        {
          title: 'Leak detection',
          text: 'Accurate leak tracing and repair before damage spreads.',
        },
        {
          title: 'Drain clearing',
          text: 'Blocked sinks, showers, and drains cleared fast and cleanly.',
        },
        {
          title: 'Fixture replacement',
          text: 'Taps, mixers, and sanitary ware replaced and sealed properly.',
        },
        {
          title: 'Heaters and pumps',
          text: 'Water heater and pump repair, service, and installation.',
        },
      ],
      benefits: [
        {
          title: 'Prevent damage',
          text: 'Fixing leaks early saves walls, floors, and money.',
        },
        {
          title: 'Steady water flow',
          text: 'Correct pressure and drainage for daily comfort.',
        },
        {
          title: 'Lasting repairs',
          text: 'Proper seals and parts that stop repeat problems.',
        },
      ],
    },
    ar: {
      solutions: [
        {
          title: 'كشف التسربات',
          text: 'تتبع وإصلاح دقيق للتسربات قبل انتشار الأضرار.',
        },
        {
          title: 'تسليك المصارف',
          text: 'تسليك سريع ونظيف للأحواض والدشات والمصارف المسدودة.',
        },
        {
          title: 'استبدال التجهيزات',
          text: 'استبدال وإحكام الصنابير والخلاطات والأدوات الصحية.',
        },
        {
          title: 'السخانات والمضخات',
          text: 'إصلاح وصيانة وتركيب سخانات المياه والمضخات.',
        },
      ],
      benefits: [
        {
          title: 'منع الأضرار',
          text: 'إصلاح التسربات مبكراً يحمي الجدران والأرضيات والمال.',
        },
        {
          title: 'تدفق مياه ثابت',
          text: 'ضغط وصرف صحيحان لراحة يومية.',
        },
        {
          title: 'إصلاحات دائمة',
          text: 'أحكام وقطع مناسبة توقف تكرار المشاكل.',
        },
      ],
    },
  },
  painting: {
    en: {
      solutions: [
        {
          title: 'Interior painting',
          text: 'Smooth, even walls and ceilings with crisp edges.',
        },
        {
          title: 'Exterior painting',
          text: 'Weather-resistant coatings that protect and refresh facades.',
        },
        {
          title: 'Surface preparation',
          text: 'Cleaning, sanding, filling, and priming for a lasting finish.',
        },
        {
          title: 'Colour consultation',
          text: 'Guidance on palettes that suit your space and light.',
        },
      ],
      benefits: [
        {
          title: 'Instant refresh',
          text: 'A fresh coat transforms the look of any space.',
        },
        {
          title: 'Surface protection',
          text: 'Quality coatings shield walls from wear and weather.',
        },
        {
          title: 'Clean finish',
          text: 'Careful prep and tidy work for a professional result.',
        },
      ],
    },
    ar: {
      solutions: [
        {
          title: 'الدهان الداخلي',
          text: 'جدران وأسقف ناعمة ومتساوية بحواف دقيقة.',
        },
        {
          title: 'الدهان الخارجي',
          text: 'طلاءات مقاومة للطقس تحمي الواجهات وتجددها.',
        },
        {
          title: 'تحضير الأسطح',
          text: 'تنظيف وصنفرة وملء وتأسيس لتشطيب يدوم.',
        },
        {
          title: 'استشارة الألوان',
          text: 'إرشاد حول لوحات الألوان التي تناسب مساحتك وإضاءتك.',
        },
      ],
      benefits: [
        {
          title: 'تجديد فوري',
          text: 'طلاء جديد يغيّر مظهر أي مساحة.',
        },
        {
          title: 'حماية الأسطح',
          text: 'طلاءات عالية الجودة تحمي الجدران من التآكل والطقس.',
        },
        {
          title: 'تشطيب نظيف',
          text: 'تحضير دقيق وعمل مرتب لنتيجة احترافية.',
        },
      ],
    },
  },
  carpentry: {
    en: {
      solutions: [
        {
          title: 'Custom cabinets',
          text: 'Bespoke cabinets and joinery built to fit your space exactly.',
        },
        {
          title: 'Doors and frames',
          text: 'Door installation, repair, and finishing with clean joints.',
        },
        {
          title: 'Shelving and panels',
          text: 'Shelving, wall panels, and built-ins that add warmth and storage.',
        },
        {
          title: 'Repairs and restoration',
          text: 'Wood repairs, refinishing, and restoration done carefully.',
        },
      ],
      benefits: [
        {
          title: 'Perfect fit',
          text: 'Made-to-measure joinery uses every inch of your space.',
        },
        {
          title: 'Natural warmth',
          text: 'Quality woodwork adds character and comfort.',
        },
        {
          title: 'Built to last',
          text: 'Solid craftsmanship that stands up to daily use.',
        },
      ],
    },
    ar: {
      solutions: [
        {
          title: 'خزائن مخصصة',
          text: 'خزائن ونجارة حسب الطلب مصممة لتناسب مساحتك تماماً.',
        },
        {
          title: 'الأبواب والإطارات',
          text: 'تركيب وإصلاح وتشطيب الأبواب بوصلات نظيفة.',
        },
        {
          title: 'الأرفف والألواح',
          text: 'أرفف وألواح جدارية ووحدات مدمجة تضيف دفئاً وتخزيناً.',
        },
        {
          title: 'الإصلاح والترميم',
          text: 'إصلاح الخشب وإعادة التشطيب والترميم بعناية.',
        },
      ],
      benefits: [
        {
          title: 'ملاءمة تامة',
          text: 'النجارة بالمقاس تستغل كل بوصة من مساحتك.',
        },
        {
          title: 'دفء طبيعي',
          text: 'الأعمال الخشبية الجيدة تضيف طابعاً وراحة.',
        },
        {
          title: 'متانة تدوم',
          text: 'حرفية متينة تصمد أمام الاستخدام اليومي.',
        },
      ],
    },
  },
  pool: {
    en: {
      solutions: [
        {
          title: 'Tiling and grout',
          text: 'Pool retiling and regrouting that restores a fresh, safe finish.',
        },
        {
          title: 'Leak repair',
          text: 'Detection and repair of leaks in the shell, pipes, and fittings.',
        },
        {
          title: 'Pumps and filters',
          text: 'Pump, filter, and circulation service for clear, healthy water.',
        },
        {
          title: 'Cleaning and upkeep',
          text: 'Routine cleaning and maintenance plans for year-round use.',
        },
      ],
      benefits: [
        {
          title: 'Safe, clear water',
          text: 'Well-maintained systems keep water clean and safe to enjoy.',
        },
        {
          title: 'Protect your investment',
          text: 'Early repairs prevent costly structural damage.',
        },
        {
          title: 'Ready to enjoy',
          text: 'A pool that stays inviting with minimal hassle.',
        },
      ],
    },
    ar: {
      solutions: [
        {
          title: 'التبليط والفواصل',
          text: 'إعادة تبليط المسبح وتجديد الفواصل لاستعادة تشطيب نظيف وآمن.',
        },
        {
          title: 'إصلاح التسربات',
          text: 'كشف وإصلاح التسربات في الهيكل والأنابيب والتجهيزات.',
        },
        {
          title: 'المضخات والفلاتر',
          text: 'صيانة المضخات والفلاتر والدورة لمياه صافية وصحية.',
        },
        {
          title: 'التنظيف والصيانة',
          text: 'خطط تنظيف وصيانة دورية للاستخدام طوال العام.',
        },
      ],
      benefits: [
        {
          title: 'مياه صافية وآمنة',
          text: 'الأنظمة المصانة جيداً تحافظ على نظافة المياه وسلامتها للاستمتاع.',
        },
        {
          title: 'حماية استثمارك',
          text: 'الإصلاح المبكر يمنع أضراراً هيكلية مكلفة.',
        },
        {
          title: 'جاهز للاستمتاع',
          text: 'مسبح يبقى جاذباً بأقل عناء.',
        },
      ],
    },
  },
}
