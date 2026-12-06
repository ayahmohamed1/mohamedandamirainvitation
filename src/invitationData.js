/**
 * =========================================================================
 * ملف بيانات وتفاصيل دعوة الخطوبة (بيانات العروسين زين ومريم)
 * INVITATION CONFIGURATION FILE
 * =========================================================================
 * يمكنك تغيير أي صورة بكل سهولة إما:
 * 1) استبدال ملف الصورة مباشرة في مجلد public (مثل: gallery1.jpg أو couple.jpg أو children.png)
 * 2) أو تعديل المسار هنا في هذا الملف مباشرة.
 * =========================================================================
 */

export const INVITATION_DATA = {
  // =========================================================================
  // 📸 قسم الصور (جميع الصور موجودة في مجلد public ويمكن استبدالها وتغييرها بسهولة)
  // =========================================================================
  images: {
    // 1. صورة العروسين الرئيسية (الصورة 1 في معرض الصور)
    couple: "/couple.jpg",

    // 2. صور معرض الصور الإضافية (الصورة 2 و 3)
    gallery1: "/gallery1.jpg",

    // 3. صورة الأطفال في أسفل الدعوة
    children: "/children.png",

    // 4. صورة الظرف الملكي (شاشة البداية)
    envelope: "/envelope.png",

    // 5. صورة الستارة المخملية (أعلى البطاقة)
    curtain: "/curtain.png",

    // 6. صورة باقة الورد (أعلى اليمين)
    bouquet: "/bouquet.png",

    // 7. صورة الحمامة الطائرة
    dove: "/dove.png",
  },

  // ترويسة الغلاف والظرف
  envelopeHeader: "We're getting married",

  // الاسمان بالخط الإنجليزي المائل (مثل الصورة المرجعية تماماً)
  scriptNames: "Mohamed & Amira",

  // ترويسة الدعوة
  headerTitleEn: "THE WEDDING OF OUR CHILDREN",
  headerTitleAr: "حفل زفاف مبارك",

  // بيانات العريس
  groom: {
    name: "Mohamed",
    nameAr: "محمد",
    subtitle: "GROOM"
  },

  // بيانات العروس
  bride: {
    name: "Amira",
    nameAr: "أميرة",
    subtitle: "BRIDE"
  },

  // عبارة الدعوة الترحيبية بالإنجليزية
  welcomeMessage: "We would love to have you with us as we celebrate the beginning of our forever.",

  // معرض الصور (صورة واحدة مع العنوان PHOTO GALLERY)
  gallery: {
    title: "us",
    photos: [
      { id: 1, src: "/gallery1.jpg", fallback: "/couple.jpg", alt: "صورة العروسين الملكية" },
    ],
    photoMainPortrait: "/couple.jpg",
  },

  // تفاصيل الموعد والوقت (العد التنازلي)
  schedule: {
    headingEn: "THE WEDDING PARTY WILL TAKE PLACE AT:",
    timeDisplay: "7:30 PM",
    dateDayName: "MONDAY",
    dateDayNameAr: "الإثنين",
    dateDayNumber: "21",
    dateMonthYear: "DECEMBER 2026",
    dateMonthYearAr: "ديسمبر ٢٠٢٦",
    // تاريخ ووقت الحفل لحساب العد التنازلي: 21 ديسمبر 2026 الساعة 7:30 مساءً
    targetDateTime: "2026-12-21T19:30:00"
  },

  // تفاصيل المكان وخريطة Google Maps
  location: {
    title: "LOCATION",
    venueName: "ROYAL PALACE",
    venueNameAr: "قاعة ROYAL PALACE",
    hotelName: "",
    address: "CAPITAL PALACE GROUP",
    addressAr: "",
    // رابط خريطة Google Maps المرسل من المستخدم
    googleMapsUrl: "https://maps.app.goo.gl/Edg3tbf5yjMFnAyj9?g_st=iw",
    // تضمين خريطة Google Maps
    mapEmbedIframe: "https://maps.google.com/maps?q=30.054718,31.303536&z=15&output=embed"
  },

  // تأكيد الحضور ورسائل التهنئة للعروسين (RSVP)
  rsvp: {
    title: "RSVP",
    subtitle: "PLEASE CONFIRM YOUR ATTENDANCE",
    namePlaceholder: "Name",
    messagePlaceholder: "Leave a message for Mohamed & Amira...",
    submitText: "SEND RSVP",
    successHeading: "THANK YOU!",
    successMessage: "Your message has been received with love for Mohamed & Amira ❤️"
  },

  // مسار ملف الموسيقى الرومانسية
  audioTrack: "/song.mp3"
};

