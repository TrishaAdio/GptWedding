// Edit wedding content, colours and media paths here. No component edits are required.

export const weddingConfig = {
  meta: {
    titleBn: 'অর্ণব ও ঋতুপর্ণার শুভ বিবাহ',
    titleEn: 'Arnab & Rituparna · Wedding Invitation',
    descriptionBn: '৭ ফেব্রুয়ারি ২০২৭, শুভম ব্যাঙ্কোয়েট হল—অর্ণব ও ঋতুপর্ণার শুভ বিবাহে সাদর আমন্ত্রণ।',
    descriptionEn: 'You are warmly invited to celebrate the wedding of Arnab and Rituparna on 7 February 2027.',
    ogAltBn: 'অর্ণব ও ঋতুপর্ণার শুভ বিবাহের ডিজিটাল নিমন্ত্রণ',
    siteUrl: 'https://trishaadio.github.io/GptWedding/',
    ogImage: 'https://trishaadio.github.io/GptWedding/media/og-preview.jpg',
  },

  privacy: {
    noIndex: true,
    // Optional client-side gate; use host-level auth for confidential invitations.
    password: '',
  },

  locale: {
    default: 'bn',
    timezone: 'Asia/Kolkata',
    utcOffset: '+05:30',
  },

  theme: {
    defaultMode: 'light',
    allowToggle: true,
    colors: {
      shola: '#FFF8EC',
      milk: '#FFFDF7',
      alta: '#B3122C',
      maroon: '#5A0F1E',
      night: '#2A0A12',
      jori: '#C9A24B',
      rangta: '#E8D08A',
      oldGold: '#8A6A1F',
      rupo: '#D9D6CE',
      genda: '#F2B632',
      leaf: '#2F5D3A',
      ink: '#1A0F14',
      foil: 'linear-gradient(110deg,#8A6A1F,#E8C766 30%,#FFF1B8 50%,#C9A24B 70%,#7A5A14)',
    },
  },

  religion: {
    type: 'hindu',
    header: { bn: 'শ্রী শ্রী দুর্গা সহায়', en: 'With the blessings of Maa Durga' },
  },

  wedding: {
    title: { bn: 'শুভ বিবাহ', en: 'The Wedding' },
    dateTime: '2027-02-07T19:30:00+05:30',
    ceremonyWindowMinutes: 360,
    gregorianDate: { bn: 'রবিবার, ৭ ফেব্রুয়ারি ২০২৭', en: 'Sunday, 7 February 2027' },
    bengaliDate: { bn: '২৫শে মাঘ ১৪৩৩ বঙ্গাব্দ', en: '25 Magh 1433 Bangabda' },
    time: { bn: 'সন্ধ্যা ৭:৩০', en: '7:30 PM' },
    lagna: { bn: 'লগ্ন সন্ধ্যা ৭:৪২', en: 'Lagna at 7:42 PM' },
  },

  couple: {
    groom: {
      role: { bn: 'পাত্র', en: 'Groom' },
      name: { bn: 'অর্ণব সেনগুপ্ত', en: 'Arnab Sengupta' },
      profession: { bn: 'সফটওয়্যার ইঞ্জিনিয়ার, কলকাতা', en: 'Software Engineer, Kolkata' },
      parents: {
        bn: 'শ্রী অমিত সেনগুপ্ত ও শ্রীমতী মঞ্জুলিকা সেনগুপ্তের কনিষ্ঠ পুত্র',
        en: 'Younger son of Sri Amit Sengupta and Smt. Manjulika Sengupta',
      },
      address: { bn: '১২/এ, রাসবিহারী অ্যাভিনিউ, কলকাতা ৭০০০২৯', en: '12/A, Rashbehari Avenue, Kolkata 700029' },
      bio: {
        bn: 'গান আর ভ্রমণ যার নেশা, আর বইয়ের তাকে লুকিয়ে থাকা এক শান্ত মনের মানুষ।',
        en: 'A quiet soul found among books, with a deep love for music and travel.',
      },
      photo: './media/groom-portrait.jpg',
      photoWebp: './media/groom-portrait.webp',
      photoAvif: './media/groom-portrait.avif',
      photoWidth: 1000,
      photoHeight: 1300,
      photoResponsiveWidths: [480, 800],
      alt: { bn: 'পাত্র অর্ণব সেনগুপ্তের প্রতিকৃতি', en: 'Portrait of the groom, Arnab Sengupta' },
    },
    bride: {
      role: { bn: 'পাত্রী', en: 'Bride' },
      name: { bn: 'ঋতুপর্ণা দত্ত', en: 'Rituparna Dutta' },
      profession: { bn: 'এমবিবিএস চিকিৎসক, কলকাতা', en: 'MBBS Doctor, Kolkata' },
      parents: {
        bn: 'শ্রী সুব্রত দত্ত ও শ্রীমতী ইন্দ্রাণী দত্তের জ্যেষ্ঠা কন্যা',
        en: 'Eldest daughter of Sri Subrata Dutta and Smt. Indrani Dutta',
      },
      address: { bn: '৪৫, গড়িয়াহাট রোড, কলকাতা ৭০০০১৯', en: '45, Gariahat Road, Kolkata 700019' },
      bio: {
        bn: 'রবীন্দ্রসংগীত আর রান্নাঘরের এক্সপেরিমেন্টে যার সবচেয়ে বেশি আনন্দ।',
        en: 'She finds her greatest joy in Rabindra Sangeet and experiments in the kitchen.',
      },
      photo: './media/bride-portrait.jpg',
      photoWebp: './media/bride-portrait.webp',
      photoAvif: './media/bride-portrait.avif',
      photoWidth: 1000,
      photoHeight: 1300,
      photoResponsiveWidths: [480, 800],
      alt: { bn: 'পাত্রী ঋতুপর্ণা দত্তের প্রতিকৃতি', en: 'Portrait of the bride, Rituparna Dutta' },
    },
    heroPhoto: {
      src: './media/hero-couple.jpg',
      webp: './media/hero-couple.webp',
      avif: './media/hero-couple.avif',
      width: 1600,
      height: 2000,
      responsiveWidths: [640, 960, 1280],
      alt: { bn: 'অর্ণব ও ঋতুপর্ণার প্রি-ওয়েডিং প্রতিকৃতি', en: 'Pre-wedding portrait of Arnab and Rituparna' },
    },
  },

  family: {
    invitation: {
      bn: 'সবিনয় নিবেদন,\nআগামী ২৫শে মাঘ ১৪৩৩ বঙ্গাব্দ, ইংরেজি ৭ই ফেব্রুয়ারি ২০২৭, রবিবার,\nআমাদের স্নেহের অর্ণব ও ঋতুপর্ণার শুভ বিবাহ উপলক্ষে\nআপনার সপরিবারে উপস্থিত থেকে নবদম্পতিকে আশীর্বাদ করলে\nআমরা অত্যন্ত আনন্দিত ও কৃতজ্ঞ থাকব।',
      en: 'With warm regards,\non Sunday, 7 February 2027, corresponding to 25 Magh 1433 Bangabda,\nwe request the pleasure of your company with your family\nat the wedding of our beloved Arnab and Rituparna.\nYour blessings for the newlyweds will bring us great joy and gratitude.',
    },
    hosts: {
      bn: 'সেনগুপ্ত ও দত্ত পরিবার',
      en: 'The Sengupta and Dutta families',
    },
    // TODO: Add grandparents and siblings here when the families provide their names.
    extendedFamily: [],
  },

  story: [
    {
      date: { bn: '২০২২, জানুয়ারি', en: 'January 2022' },
      title: { bn: 'প্রথম দেখা', en: 'First meeting' },
      text: { bn: 'এক বন্ধুর বিয়েতে প্রথম দেখা', en: "We first met at a friend's wedding." },
    },
    {
      date: { bn: '২০২৩, অক্টোবর', en: 'October 2023' },
      title: { bn: 'প্রথম প্রস্তাব', en: 'The proposal' },
      text: { bn: 'পুজোর প্যান্ডেলে প্রথম প্রস্তাব', en: 'The first proposal, beneath the lights of a Puja pandal.' },
    },
    {
      date: { bn: '২০২৬, জুলাই', en: 'July 2026' },
      title: { bn: 'পাকা কথা', en: 'Families together' },
      text: { bn: 'দুই পরিবারের আশীর্বাদ ও পাকা কথা', en: 'Blessings from both families and the formal engagement.' },
    },
    {
      date: { bn: '২০২৭, ফেব্রুয়ারি', en: 'February 2027' },
      title: { bn: 'শুভ বিবাহ', en: 'The wedding' },
      text: { bn: 'শুভ বিবাহ', en: 'Our wedding celebration.' },
    },
  ],

  events: [
    {
      id: 'gaye-holud',
      title: { bn: 'গায়ে হলুদ', en: 'Gaye Holud' },
      date: { bn: 'শনিবার, ৬ ফেব্রুয়ারি ২০২৭', en: 'Saturday, 6 February 2027' },
      bengaliDate: { bn: '২৪শে মাঘ ১৪৩৩', en: '24 Magh 1433' },
      time: { bn: 'সকাল ১০:৩০', en: '10:30 AM' },
      start: '2027-02-06T10:30:00+05:30',
      durationMinutes: 180, // TODO: Adjust if the family sets a formal end time.
      venue: { bn: 'বধূর বাড়ি, ৪৫ গড়িয়াহাট রোড', en: "Bride's home, 45 Gariahat Road" },
      address: { bn: '৪৫, গড়িয়াহাট রোড, কলকাতা ৭০০০১৯', en: '45, Gariahat Road, Kolkata 700019' },
      coords: { lat: 22.5175, lng: 88.3658 }, // TODO: Confirm exact house coordinates.
      dressCode: { bn: 'হলুদ বা সাদা', en: 'Yellow or white' },
      note: { bn: 'হলুদের রঙে, হাসি আর গানে সকালটি রাঙিয়ে তুলুন।', en: 'Join us for a morning filled with turmeric hues, music and laughter.' },
      icon: 'turmeric',
    },
    {
      id: 'wedding',
      title: { bn: 'শুভ বিবাহ', en: 'Wedding Ceremony' },
      date: { bn: 'রবিবার, ৭ ফেব্রুয়ারি ২০২৭', en: 'Sunday, 7 February 2027' },
      bengaliDate: { bn: '২৫শে মাঘ ১৪৩৩', en: '25 Magh 1433' },
      time: { bn: 'সন্ধ্যা ৭:৩০ (লগ্ন সন্ধ্যা ৭:৪২)', en: '7:30 PM (Lagna at 7:42 PM)' },
      start: '2027-02-07T19:30:00+05:30',
      durationMinutes: 300, // TODO: Adjust if the venue confirms an end time.
      venue: { bn: 'শুভম ব্যাঙ্কোয়েট হল', en: 'Shubham Banquet Hall' },
      address: { bn: '৮৮, লেক গার্ডেনস রোড, কলকাতা ৭০০০৪৫', en: '88, Lake Gardens Road, Kolkata 700045' },
      coords: { lat: 22.5, lng: 88.36 },
      dressCode: { bn: 'লাল, মেরুন বা সোনালি, চেনা বিয়ের সাজ', en: 'Red, maroon or gold in traditional wedding attire' },
      note: { bn: 'চার হাত এক হওয়ার শুভক্ষণে আপনাদের উপস্থিতিই আমাদের আনন্দ।', en: 'Your presence will make the moment our lives come together complete.' },
      icon: 'topor',
    },
    {
      id: 'reception',
      title: { bn: 'বউভাত / রিসেপশন', en: 'Bou Bhat / Reception' },
      date: { bn: 'সোমবার, ৮ ফেব্রুয়ারি ২০২৭', en: 'Monday, 8 February 2027' },
      bengaliDate: { bn: '২৬শে মাঘ ১৪৩৩', en: '26 Magh 1433' },
      time: { bn: 'সন্ধ্যা ৭:০০', en: '7:00 PM' },
      start: '2027-02-08T19:00:00+05:30',
      durationMinutes: 240, // TODO: Adjust if the venue confirms an end time.
      venue: { bn: 'দ্য গ্র্যান্ড অঙ্গন, সল্টলেক', en: 'The Grand Angan, Salt Lake' },
      address: { bn: 'সল্টলেক, কলকাতা', en: 'Salt Lake, Kolkata' }, // TODO: Add the full venue address.
      coords: null, // TODO: Add confirmed coordinates.
      dressCode: { bn: 'ফর্মাল বা ঐতিহ্যবাহী', en: 'Formal or traditional' },
      note: { bn: 'নতুন জীবনের প্রথম ভোজে সপরিবারে পাশে থাকুন।', en: 'Celebrate the newlyweds with dinner and an evening together.' },
      icon: 'feast',
    },
  ],

  venue: {
    name: { bn: 'শুভম ব্যাঙ্কোয়েট হল', en: 'Shubham Banquet Hall' },
    address: { bn: '৮৮, লেক গার্ডেনস রোড, কলকাতা ৭০০০৪৫', en: '88, Lake Gardens Road, Kolkata 700045' },
    lat: 22.5,
    lng: 88.36,
    // Placeholder coordinates supplied in the brief. Replace after venue confirmation.
    coordinatesArePlaceholder: true,
    placeUrl: 'https://www.google.com/maps/dir/?api=1&destination=22.5000%2C88.3600',
    landmark: {
      bn: 'লেক গার্ডেনস মেট্রো/বাস স্ট্যান্ডের কাছে, সুইমিং পুলের উল্টো দিকে',
      en: 'Near Lake Gardens metro/bus stand, opposite the swimming pool',
    },
    parking: {
      bn: 'নিচতলায় ১২০টি গাড়ির পার্কিং, ভ্যালেট সার্ভিস আছে',
      en: 'Ground-floor parking for 120 cars with valet service',
    },
    transport: {
      bn: 'নেতাজি মেট্রো স্টেশন (প্রায় ২ কিমি), বিমানবন্দর থেকে প্রায় ২২ কিমি',
      en: 'Netaji Metro Station (about 2 km); about 22 km from the airport',
    },
    phone: '+91 90000 00001',
  },

  contacts: {
    groomFamily: { label: { bn: 'বরপক্ষ', en: "Groom's family" }, name: { bn: 'অমিত সেনগুপ্ত', en: 'Amit Sengupta' }, phone: '+91 90000 00002' },
    brideFamily: { label: { bn: 'কন্যাপক্ষ', en: "Bride's family" }, name: { bn: 'সুব্রত দত্ত', en: 'Subrata Dutta' }, phone: '+91 90000 00003' },
    whatsapp: '+91 90000 00004',
  },

  gallery: Array.from({ length: 8 }, (_, index) => {
    const n = String(index + 1).padStart(2, '0');
    return {
      src: `./media/pre-wedding-${n}.jpg`,
      webp: `./media/pre-wedding-${n}.webp`,
      avif: `./media/pre-wedding-${n}.avif`,
      lqip: `./media/pre-wedding-${n}-lqip.jpg`,
      width: index % 3 === 1 ? 1200 : 1000,
      height: index % 3 === 1 ? 1000 : 1400,
      responsiveWidths: [480, 800],
      alt: { bn: `অর্ণব ও ঋতুপর্ণার প্রি-ওয়েডিং ছবি ${toBengali(index + 1)}`, en: `Arnab and Rituparna pre-wedding photograph ${index + 1}` },
    };
  }),

  music: {
    src: './media/shehnai-instrumental.mp3',
    enabled: true,
    mutedByDefault: true,
    label: { bn: 'শেহনাই', en: 'Shehnai' },
    // Placeholder file: replace it with a licensed MP3 before launch.
    isPlaceholder: true,
  },

  rsvp: {
    // Add a Formspree, Apps Script or Supabase endpoint. Empty uses WhatsApp fallback.
    endpoint: '',
    method: 'POST',
    provider: 'whatsapp',
  },

  personalisation: {
    queryParam: 'guest',
    greeting: { bn: (name) => `প্রিয় ${name}, আপনাকে সাদর আমন্ত্রণ।`, en: (name) => `Dear ${name}, you are warmly invited.` },
  },

  closing: {
    bn: 'আপনাদের আশীর্বাদ ও উপস্থিতিই আমাদের সবচেয়ে বড় উপহার।',
    en: 'Your blessings and presence are the greatest gifts we could receive.',
  },

  ui: {
    open: { bn: 'খুলুন', en: 'Open invitation' },
    passwordLabel: { bn: 'নিমন্ত্রণের পাসওয়ার্ড', en: 'Invitation password' },
    passwordPlaceholder: { bn: 'পাসওয়ার্ড লিখুন', en: 'Enter password' },
    passwordError: { bn: 'পাসওয়ার্ডটি সঠিক নয়। আবার চেষ্টা করুন।', en: 'That password is not correct. Please try again.' },
    skipLink: { bn: 'মূল বিষয়বস্তুতে যান', en: 'Skip to main content' },
    javascriptRequired: { bn: 'এই ডিজিটাল নিমন্ত্রণের সব সুবিধা দেখতে JavaScript চালু করুন।', en: 'Enable JavaScript to use every feature of this digital invitation.' },
    tapToOpen: { bn: 'নিমন্ত্রণপত্র খুলতে স্পর্শ করুন', en: 'Tap to open the invitation' },
    openWithMusic: { bn: 'শেহনাই সহ খুলুন', en: 'Open with shehnai' },
    loading: { bn: 'আপনাদের জন্য সাজছে নিমন্ত্রণ…', en: 'Preparing your invitation…' },
    skipIntro: { bn: 'ভূমিকা এড়িয়ে যান', en: 'Skip intro' },
    scroll: { bn: 'নিচে দেখুন', en: 'Scroll to discover' },
    language: { bn: 'EN', en: 'বাংলা' },
    languageLabel: { bn: 'ইংরেজিতে দেখুন', en: 'বাংলায় দেখুন' },
    theme: { bn: 'রাত্রির রং', en: 'Royal night theme' },
    lightTheme: { bn: 'আলোর রং', en: 'Ivory theme' },
    autoTheme: { bn: 'ডিভাইসের রং অনুসরণ করুন', en: 'Follow device theme' },
    invitationHeading: { bn: 'সাদর নিমন্ত্রণ', en: 'A warm invitation' },
    invitationFront: { bn: 'শুভ বিবাহের নিমন্ত্রণ', en: 'Wedding invitation' },
    invitationHint: { bn: 'নিমন্ত্রণের পাতা খুলছে', en: 'The invitation unfolds' },
    downloadCard: { bn: 'কার্ড ডাউনলোড', en: 'Download card' },
    printCard: { bn: 'PDF / প্রিন্ট', en: 'PDF / Print' },
    shareWhatsApp: { bn: 'WhatsApp-এ শেয়ার', en: 'Share on WhatsApp' },
    countdownHeading: { bn: 'শুভক্ষণের অপেক্ষায়', en: 'Until the auspicious moment' },
    countdownLabels: {
      days: { bn: 'দিন', en: 'Days' },
      hours: { bn: 'ঘণ্টা', en: 'Hours' },
      minutes: { bn: 'মিনিট', en: 'Minutes' },
      seconds: { bn: 'সেকেন্ড', en: 'Seconds' },
    },
    ceremonyLive: { bn: 'শুভ বিবাহ চলছে', en: 'The wedding celebration is underway' },
    ceremonyComplete: { bn: 'শুভ বিবাহ সম্পন্ন হয়েছে — আপনাদের আশীর্বাদ চাই', en: 'The wedding is complete — we ask for your blessings' },
    addCalendar: { bn: 'ক্যালেন্ডারে রাখুন', en: 'Add to calendar' },
    googleCalendar: { bn: 'Google Calendar', en: 'Google Calendar' },
    meetCouple: { bn: 'পাত্র ও পাত্রী', en: 'Meet the couple' },
    ourStory: { bn: 'আমাদের গল্প', en: 'Our story' },
    eventsHeading: { bn: 'অনুষ্ঠানসূচি', en: 'Celebration schedule' },
    nextUp: { bn: 'পরবর্তী অনুষ্ঠান', en: 'Next up' },
    dressCode: { bn: 'সাজের রং', en: 'Dress code' },
    directions: { bn: 'পথনির্দেশ', en: 'Get directions' },
    venueHeading: { bn: 'অনুষ্ঠানস্থল', en: 'The venue' },
    showMap: { bn: 'ম্যাপ দেখুন', en: 'Show map' },
    openMaps: { bn: 'Google Maps-এ খুলুন', en: 'Open in Google Maps' },
    copyAddress: { bn: 'ঠিকানা কপি করুন', en: 'Copy address' },
    copied: { bn: 'ঠিকানা কপি হয়েছে', en: 'Address copied' },
    callVenue: { bn: 'ভেন্যুতে ফোন', en: 'Call venue' },
    landmark: { bn: 'চেনার উপায়', en: 'Landmark' },
    parking: { bn: 'পার্কিং', en: 'Parking' },
    transport: { bn: 'নিকটবর্তী যাতায়াত', en: 'Nearby transport' },
    mapPlaceholder: { bn: 'নিশ্চিত ঠিকানা পেলে ম্যাপের স্থানাঙ্ক বদলে দিন', en: 'Replace the placeholder coordinates after confirming the venue' },
    galleryHeading: { bn: 'স্মৃতির অ্যালবাম', en: 'Our album' },
    openPhoto: { bn: 'ছবিটি বড় করে দেখুন', en: 'Open photograph' },
    close: { bn: 'বন্ধ করুন', en: 'Close' },
    previous: { bn: 'আগের ছবি', en: 'Previous photograph' },
    next: { bn: 'পরের ছবি', en: 'Next photograph' },
    rsvpHeading: { bn: 'আসছেন তো?', en: 'Will you join us?' },
    rsvpIntro: { bn: 'আপনার উপস্থিতির খবরটি জানালে আয়োজন আরও সুন্দর হবে।', en: 'Let us know if you can join so we can welcome you well.' },
    name: { bn: 'আপনার নাম', en: 'Your name' },
    guestCount: { bn: 'কতজন আসবেন', en: 'Number of guests' },
    attendance: { bn: 'উপস্থিতি', en: 'Attendance' },
    attendingYes: { bn: 'আনন্দের সঙ্গে আসছি', en: 'Joyfully attending' },
    attendingNo: { bn: 'এবার আসতে পারছি না', en: 'Unable to attend' },
    message: { bn: 'আশীর্বাদ / বার্তা', en: 'Blessing / message' },
    submitRsvp: { bn: 'উত্তর পাঠান', en: 'Send response' },
    whatsappRsvp: { bn: 'WhatsApp-এ জানান', en: 'Reply on WhatsApp' },
    requiredName: { bn: 'অনুগ্রহ করে আপনার নাম লিখুন।', en: 'Please enter your name.' },
    invalidGuests: { bn: 'অতিথির সংখ্যা ১ থেকে ২০-এর মধ্যে দিন।', en: 'Enter a guest count between 1 and 20.' },
    rsvpSuccess: { bn: 'ধন্যবাদ—আপনার উত্তর পৌঁছে গেছে।', en: 'Thank you — your response has been received.' },
    rsvpFallback: { bn: 'WhatsApp-এ আপনার উত্তরটি পাঠিয়ে দিন।', en: 'Please send your response through WhatsApp.' },
    contacts: { bn: 'যোগাযোগ', en: 'Contact' },
    backToTop: { bn: 'উপরে ফিরুন', en: 'Back to top' },
    madeWith: { bn: 'কলকাতায় ভালোবাসা দিয়ে তৈরি', en: 'Made with love in Kolkata' },
    musicOn: { bn: 'শেহনাই বন্ধ করুন', en: 'Mute shehnai' },
    musicOff: { bn: 'শেহনাই চালু করুন', en: 'Play shehnai' },
    audioUnavailable: { bn: 'শেহনাইয়ের অডিও ফাইলটি এখনও যোগ করা হয়নি।', en: 'The shehnai audio file has not been added yet.' },
  },
};

function toBengali(value) {
  return String(value).replace(/\d/g, (digit) => '০১২৩৪৫৬৭৮৯'[Number(digit)]);
}

export { toBengali };
