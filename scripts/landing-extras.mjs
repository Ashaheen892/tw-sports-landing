const SPEC = {
  schemeMode: "after",
  waMessage: ["أبي أسأل عن الجرعة وتقرير المختبر", "I want to ask about the dose and the lab report"],
  phone: "01153958512",
  email: "",
  partnerMark: false,
  stat: {
    key: "df8ae246-37d1-4efc-8d0d-0bc5e713c5d4",
    kicker: ["المختبر", "The lab"],
    title: ["أرقام الدفعة", "Batch numbers"],
    items: [
      [["١٠٠٪", "100%"], ["دفعات مفحوصة", "Tested batches"]],
      [["١٤ يوم", "14 days"], ["استرجاع", "Returns"]],
      [["٣ نكهات", "3 flavors"], ["في الخطة", "In the plan"]],
    ],
  },
  brand: {
    key: "e09bf357-48e2-4f0d-9e1e-1cd6f824d6e5",
    kicker: ["الفحص", "Testing"],
    title: ["اعتمادات الدفعة", "Batch marks"],
    items: [
      [["آيزو ١٧٠٢٥", "ISO 17025"], ["مختبر معتمد", "Accredited lab"]],
      [["فحص المعادن", "Heavy metals"], ["كل دفعة", "Every batch"]],
      [["خالٍ من المنشطات", "Banned-substance free"], ["تقرير معلن", "Published report"]],
      [["تحليل الدفعة", "Batch analysis"], ["رقم ظاهر", "A visible number"]],
    ],
  },
  partner: {
    key: "f1ac0468-59f3-4a1e-8f2f-2de7a935e7f6",
    kicker: ["الخطة", "The plan"],
    title: ["شركاء النجاح", "Partners"],
    items: [
      [["نادي القوة", "Quwa club"], ["برامج التمرين", "Training programs"]],
      [["مختبر الدفعة", "Batch lab"], ["تقارير التحليل", "Analysis reports"]],
      [["مدرب الخطة", "Plan coach"], ["حساب الجرعة", "Dose calculation"]],
    ],
  },
  contact: {
    key: "02bd1579-6a04-4b2f-9a30-3ef8ba46f807",
    kicker: ["الجرعة", "The dose"],
    title: ["تواصل سريع", "Quick contact"],
    text: ["اسأل عن الجرعة أو تقرير المختبر قبل الاشتراك.", "Ask about the dose or the lab report before you subscribe."],
    phoneText: ["اتصل بالمختبر", "Call the lab"],
    waText: ["اسأل عن الجرعة", "Ask about the dose"],
  },
};

export function applyLandingExtras(ctx) {
  const { components, catalog, templates, L, text, color, sw, drop, line, collection, image, url, scheme, KEY } = ctx;
  const spec = SPEC;

  if (!components.some((item) => item.name === "volt-stats")) {
    const made = blocks({ L, text, color, collection, image, url, scheme, sw, spec });
    components.push(...made);
    if (spec.schemeMode === "after") made.forEach((item) => item.fields.push(scheme()));
  }

  if (Array.isArray(catalog)) {
    const names = ["volt-stats", "proof-marks", "team-board", "lab-line"];
    names.slice().forEach((name) => {
      if (!catalog.includes(name)) catalog.push(name);
    });
  }

  const required = ["volt-stats", "proof-marks", "team-board", "lab-line"];
  for (const template of templates) {
    template.order = [...template.order, ...required];
  }
}

function blocks({ L, text, color, collection, image, url, scheme, sw, spec }) {
  const end = (fields) => {
    fields.push(color("bg_color", "لون الخلفية"));
    if (spec.schemeMode === "field") fields.push(scheme());
    return fields;
  };
  const partnerFields = [
    ...(spec.partnerMark ? [text("mark", "العلامة", L("٢٤", "24"))] : []),
    text("name", "الاسم", L("الشريك", "Partner")),
    text("note", "السطر", L("الدور", "Role")),
  ];
  return [
    {
      title: "لوحة الأرقام (إحصائيات)",
      icon: "sicon-calculator",
      name: "volt-stats",
      key: spec.stat.key,
      image: "",
      props: { "min-height": "180px" },
      fields: end([
        text("kicker", "السطر الصغير", L(...spec.stat.kicker)),
        text("title", "العنوان", L(...spec.stat.title)),
        text("subtitle", "السطر تحت العنوان", L("", "")),
        sw("count_up", "حركة العد", true, "الأرقام تعدّ من الصفر أول ما يظهر القسم. النص حول الرقم يبقى كما هو."),
        collection("items", "رقم", [
          text("value", "الرقم", L("١٢", "12")),
          text("label", "الوصف", L("وصف الرقم", "What the number means")),
        ], spec.stat.items.map(([value, label]) => ({ value: L(...value), label: L(...label) })), 1, 4),
      ]),
    },
    {
      title: "شارات الاعتماد (الماركات)",
      icon: "sicon-star2",
      name: "proof-marks",
      key: spec.brand.key,
      image: "",
      props: { "min-height": "160px" },
      fields: end([
        text("kicker", "السطر الصغير", L(...spec.brand.kicker)),
        text("title", "العنوان", L(...spec.brand.title)),
        text("subtitle", "السطر تحت العنوان", L("", "")),
        collection("items", "ماركة", [
          image("image", "الشعار", "اختياري. المقاس المقترح 240×80 بكسل بخلفية شفافة."),
          text("name", "الاسم", L("الماركة", "Brand")),
          text("note", "السطر", L("الخامة", "Material")),
          url("url", "الرابط", ""),
        ], spec.brand.items.map(([name, note]) => ({ image: "", name: L(...name), note: L(...note), url: "" })), 1, 8),
      ]),
    },
    {
      title: "لوحة الفريق (شركاء النجاح)",
      icon: "sicon-store",
      name: "team-board",
      key: spec.partner.key,
      image: "",
      props: { "min-height": "180px" },
      fields: end([
        text("kicker", "السطر الصغير", L(...spec.partner.kicker)),
        text("title", "العنوان", L(...spec.partner.title)),
        text("subtitle", "السطر تحت العنوان", L("", "")),
        collection("items", "شريك", partnerFields, spec.partner.items.map((row) => (
          spec.partnerMark
            ? { mark: L(...row[0]), name: L(...row[1]), note: L(...row[2]) }
            : { name: L(...row[0]), note: L(...row[1]) }
        )), 1, 8),
      ]),
    },
    {
      title: "خط المختبر (تواصل سريع)",
      icon: "sicon-link",
      name: "lab-line",
      key: spec.contact.key,
      image: "",
      props: { "min-height": "160px" },
      fields: end([
        text("kicker", "السطر الصغير", L(...spec.contact.kicker)),
        text("title", "العنوان", L(...spec.contact.title)),
        text("subtitle", "السطر تحت العنوان", L(...(spec.contact.text || ["", ""]))),
        text("text", "جملة القسم", L(...(spec.contact.text || ["", ""]))),
        text("phone_label", "عنوان الاتصال", L("اتصال", "Call")),
        text("phone", "رقم الاتصال", spec.phone, { multilang: false }),
        text("phone_text", "نص الاتصال", L(...spec.contact.phoneText)),
        text("whatsapp_label", "عنوان واتساب", L("واتساب", "WhatsApp")),
        text("whatsapp", "رقم واتساب", "201153958512", { multilang: false }),
        text("whatsapp_text", "نص واتساب", L(...spec.contact.waText)),
        text("whatsapp_message", "الرسالة الجاهزة", L(...spec.waMessage)),
        text("email_label", "عنوان البريد", L("البريد", "Email")),
        text("email", "البريد", spec.email, { multilang: false }),
      ]),
    },
  ];
}
