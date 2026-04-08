export const SUPPORTED_LANGUAGES = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी" },
  { code: "te", label: "తెలుగు" },
];

export const translations = {
  en: {
    nav: { home: "Home", predict: "Start Prediction", admin: "Admin Login" },
    common: {
      continue: "I Understand, Continue",
      logout: "Logout",
      refresh: "Refresh donor list",
      previous: "Previous",
      next: "Next",
      searchHistory: "Search history",
      emptyHistory: "No prediction history matches the current search.",
    },
    app: {
      title: "Deep Blood Identifier",
      subtitle: "Deep Learning-Based Blood Group Identification Using Fingerprint Patterns",
    },
    disclaimer: {
      badge: "Medical Notice",
      title: "This application is for predictive support only",
      intro:
        "Deep Blood Identifier estimates a possible blood group from fingerprint patterns using image preprocessing and deep learning. It is meant for research, prototyping, and educational demonstration.",
      importantTitle: "Important",
      importantBody:
        "Do not use this application as a substitute for certified laboratory blood typing, clinical diagnosis, transfusion decisions, or emergency treatment planning.",
      beforeContinue: "Before You Continue",
      points: [
        "The prediction shown by this system is an algorithmic estimate and can be wrong even when confidence looks high.",
        "Fingerprint quality, dataset bias, class imbalance, and model limitations can affect the result.",
        "Donor suggestions in this app are informational and must be verified against actual laboratory blood group reports before any real-world use.",
        "By continuing, you acknowledge that this project is a preliminary decision-support demo and not a medical device.",
      ],
      cards: {
        use: "Research and demo only",
        confirm: "Certified lab testing",
        safe: "Treat output as provisional",
      },
    },
    home: {
      badge: "AI-enabled healthcare support tool",
      heroTitle:
        "Deep Learning-Based Blood Group Identification Using Fingerprint Patterns",
      heroText:
        "A polished full-stack system for fingerprint upload, image preprocessing, CNN-ready prediction flow, blood group probability visualization, donor matching, and admin analytics.",
      workflow: "Workflow",
      ctaPredict: "Start Prediction",
      ctaAdmin: "Admin Login",
      features: [
        {
          title: "Fingerprint preprocessing",
          description:
            "Resize, grayscale conversion, denoising, contrast enhancement, and edge detection prepare the image for model inference.",
        },
        {
          title: "Prediction pipeline",
          description:
            "A mock CNN predictor is included now, with a clean integration point for a trained TensorFlow or PyTorch model later.",
        },
        {
          title: "Emergency donor matching",
          description:
            "Compatible donors are selected from the local database using centralized ABO/Rh compatibility rules and availability filters.",
        },
      ],
      howBadge: "How it works",
      howTitle: "Designed for clarity in a clinical-style workflow",
      howText:
        "Each stage is built to be understandable for demos, academic presentation, and future extension into a stronger real-model workflow.",
      stepLabel: "Step",
      steps: [
        "Upload fingerprint",
        "Preprocess image",
        "Predict blood group",
        "View probability distribution",
        "Find compatible donors",
      ],
    },
    prediction: {
      badge: "Prediction Lab",
      title: "Upload a fingerprint and generate an AI-assisted blood group estimate",
      description:
        "The response includes processed preview, top prediction, full probability distribution, and compatible donor matches.",
      requestFailed: "Prediction request failed.",
    },
    adminLogin: {
      badge: "Admin Access",
      title: "Secure dashboard login",
      text:
        "Authorized administrators can sign in here to manage donors, review prediction history, and monitor analytics.",
      email: "Email",
      password: "Password",
      submit: "Login",
      loading: "Logging in...",
      failed: "Login failed.",
    },
    admin: {
      eyebrow: "Admin Dashboard",
      welcome: "Welcome",
      description:
        "Track prediction activity, explore blood group trends, and manage donors from one place.",
      predictionSessions: "Prediction Sessions",
      totalPredictions: "Total Predictions",
      totalDonors: "Total Donors",
      availableDonors: "Available Donors",
      loading: "Loading dashboard data...",
      dataFailed: "Dashboard data could not be loaded.",
      charts: {
        predictionDistribution: "Prediction Distribution",
        donorsByGroup: "Donors by Blood Group",
        donorAvailability: "Donor Availability",
        predictionTrend: "Prediction Trend",
      },
      donorManagement: "Donor Management",
      donorSearchPlaceholder: "Search donor by name, city, or blood group",
      recentHistory: "Recent Prediction History",
      historyPlaceholder: "Search prediction history by blood group",
      table: {
        file: "File",
        predictedGroup: "Predicted Group",
        confidence: "Confidence",
        model: "Model",
        timestamp: "Timestamp",
      },
    },
  },
  hi: {
    nav: { home: "होम", predict: "पूर्वानुमान शुरू करें", admin: "एडमिन लॉगिन" },
    common: {
      continue: "मैं समझता/समझती हूँ, आगे बढ़ें",
      logout: "लॉगआउट",
      refresh: "दाता सूची रीफ्रेश करें",
      previous: "पिछला",
      next: "अगला",
      searchHistory: "इतिहास खोजें",
      emptyHistory: "मौजूदा खोज से कोई पूर्वानुमान इतिहास नहीं मिला।",
    },
    app: {
      title: "डीप ब्लड आइडेंटिफ़ायर",
      subtitle: "फिंगरप्रिंट पैटर्न द्वारा डीप लर्निंग आधारित ब्लड ग्रुप पहचान",
    },
    disclaimer: {
      badge: "चिकित्सीय सूचना",
      title: "यह एप्लिकेशन केवल पूर्वानुमान सहायता के लिए है",
      intro:
        "डीप ब्लड आइडेंटिफ़ायर फिंगरप्रिंट पैटर्न, इमेज प्रीप्रोसेसिंग और डीप लर्निंग की मदद से संभावित ब्लड ग्रुप का अनुमान लगाता है। यह शोध, प्रोटोटाइप और शैक्षणिक प्रदर्शन के लिए है।",
      importantTitle: "महत्वपूर्ण",
      importantBody:
        "इस एप्लिकेशन का उपयोग प्रमाणित लैब ब्लड टाइपिंग, क्लिनिकल निदान, रक्ताधान निर्णय या आपातकालीन उपचार योजना के विकल्प के रूप में न करें।",
      beforeContinue: "आगे बढ़ने से पहले",
      points: [
        "यह प्रणाली एक एल्गोरिथ्मिक अनुमान है और उच्च कॉन्फिडेंस पर भी गलत हो सकती है।",
        "फिंगरप्रिंट गुणवत्ता, डेटा बायस, क्लास असंतुलन और मॉडल सीमाएँ परिणाम को प्रभावित कर सकती हैं।",
        "दाता सुझाव केवल जानकारी हेतु हैं और वास्तविक उपयोग से पहले लैब रिपोर्ट से सत्यापित होने चाहिए।",
        "आगे बढ़कर आप स्वीकार करते हैं कि यह परियोजना एक प्रारंभिक निर्णय-सहायक डेमो है, चिकित्सा उपकरण नहीं।",
      ],
      cards: {
        use: "केवल शोध और डेमो",
        confirm: "प्रमाणित लैब परीक्षण",
        safe: "आउटपुट को अस्थायी मानें",
      },
    },
    home: {
      badge: "एआई सक्षम हेल्थकेयर सहायता उपकरण",
      heroTitle: "फिंगरप्रिंट पैटर्न द्वारा डीप लर्निंग आधारित ब्लड ग्रुप पहचान",
      heroText:
        "फिंगरप्रिंट अपलोड, इमेज प्रीप्रोसेसिंग, CNN-आधारित पूर्वानुमान, ब्लड ग्रुप विज़ुअलाइज़ेशन, दाता मिलान और एडमिन एनालिटिक्स वाला आधुनिक सिस्टम।",
      workflow: "वर्कफ़्लो",
      ctaPredict: "पूर्वानुमान शुरू करें",
      ctaAdmin: "एडमिन लॉगिन",
      features: [
        { title: "फिंगरप्रिंट प्रीप्रोसेसिंग", description: "रीसाइज़, ग्रेस्केल, डीनॉइज़, कॉन्ट्रास्ट एन्हांसमेंट और एज डिटेक्शन मॉडल इंफ़रेंस के लिए इमेज तैयार करते हैं।" },
        { title: "पूर्वानुमान पाइपलाइन", description: "अभी एक मॉक CNN प्रेडिक्टर है और बाद में प्रशिक्षित TensorFlow या PyTorch मॉडल जोड़ने के लिए साफ़ इंटीग्रेशन पॉइंट भी है।" },
        { title: "आपातकालीन दाता मिलान", description: "केंद्रीकृत ABO/Rh संगतता नियमों और उपलब्धता फ़िल्टर के आधार पर संगत दाता चुने जाते हैं।" },
      ],
      howBadge: "यह कैसे काम करता है",
      howTitle: "क्लिनिकल-शैली वर्कफ़्लो में स्पष्टता के लिए डिज़ाइन किया गया",
      howText: "हर चरण को डेमो और भविष्य के बेहतर वास्तविक मॉडल वर्कफ़्लो के लिए समझने योग्य बनाया गया है।",
      stepLabel: "चरण",
      steps: ["फिंगरप्रिंट अपलोड करें", "इमेज प्रीप्रोसेस करें", "ब्लड ग्रुप का पूर्वानुमान करें", "संभावना वितरण देखें", "संगत दाता खोजें"],
    },
    prediction: {
      badge: "पूर्वानुमान लैब",
      title: "फिंगरप्रिंट अपलोड करें और एआई-सहायता प्राप्त ब्लड ग्रुप अनुमान बनाएं",
      description: "उत्तर में प्रोसेस्ड प्रीव्यू, शीर्ष पूर्वानुमान, पूर्ण संभावना वितरण और संगत दाता मिलान शामिल हैं।",
      requestFailed: "पूर्वानुमान अनुरोध विफल हुआ।",
    },
    adminLogin: {
      badge: "एडमिन एक्सेस",
      title: "सुरक्षित डैशबोर्ड लॉगिन",
      text: "लोकल परीक्षण के लिए विकास क्रेडेंशियल पहले से भरे गए हैं। वास्तविक उपयोग से पहले इन्हें बैकएंड वातावरण में बदलें।",
      email: "ईमेल",
      password: "पासवर्ड",
      submit: "लॉगिन",
      loading: "लॉगिन हो रहा है...",
      failed: "लॉगिन विफल हुआ।",
    },
    admin: {
      eyebrow: "एडमिन डैशबोर्ड",
      welcome: "स्वागत है",
      description: "पूर्वानुमान गतिविधि ट्रैक करें, ब्लड ग्रुप ट्रेंड देखें और एक ही जगह से दाताओं का प्रबंधन करें।",
      predictionSessions: "पूर्वानुमान सत्र",
      totalPredictions: "कुल पूर्वानुमान",
      totalDonors: "कुल दाता",
      availableDonors: "उपलब्ध दाता",
      loading: "डैशबोर्ड डेटा लोड हो रहा है...",
      dataFailed: "डैशबोर्ड डेटा लोड नहीं हो सका।",
      charts: {
        predictionDistribution: "पूर्वानुमान वितरण",
        donorsByGroup: "ब्लड ग्रुप अनुसार दाता",
        donorAvailability: "दाता उपलब्धता",
        predictionTrend: "पूर्वानुमान ट्रेंड",
      },
      donorManagement: "दाता प्रबंधन",
      donorSearchPlaceholder: "नाम, शहर, या ब्लड ग्रुप से दाता खोजें",
      recentHistory: "हालिया पूर्वानुमान इतिहास",
      historyPlaceholder: "ब्लड ग्रुप द्वारा पूर्वानुमान इतिहास खोजें",
      table: { file: "फ़ाइल", predictedGroup: "पूर्वानुमानित ग्रुप", confidence: "कॉन्फिडेंस", model: "मॉडल", timestamp: "समय" },
    },
  },
  te: {
    nav: { home: "హోమ్", predict: "అంచనా ప్రారంభించండి", admin: "అడ్మిన్ లాగిన్" },
    common: {
      continue: "నాకు అర్థమైంది, కొనసాగించండి",
      logout: "లాగౌట్",
      refresh: "దాతల జాబితాను రిఫ్రెష్ చేయండి",
      previous: "మునుపటి",
      next: "తదుపరి",
      searchHistory: "చరిత్రను వెతకండి",
      emptyHistory: "ప్రస్తుత శోధనకు సరిపడే అంచనా చరిత్ర లేదు.",
    },
    app: {
      title: "డీప్ బ్లడ్ ఐడెంటిఫయర్",
      subtitle: "వేలిముద్ర నమూనాల ఆధారంగా డీప్ లెర్నింగ్‌తో రక్త గ్రూప్ గుర్తింపు",
    },
    disclaimer: {
      badge: "వైద్య సూచన",
      title: "ఈ అప్లికేషన్ కేవలం అంచనా సహాయానికి మాత్రమే",
      intro:
        "డీప్ బ్లడ్ ఐడెంటిఫయర్ వేలిముద్ర నమూనాలు, ఇమేజ్ ప్రీప్రాసెసింగ్ మరియు డీప్ లెర్నింగ్ సహాయంతో సంభావ్య రక్త గ్రూప్‌ను అంచనా వేస్తుంది. ఇది పరిశోధన, ప్రోటోటైపింగ్ మరియు విద్యాపరమైన ప్రదర్శన కోసం ఉద్దేశించబడింది.",
      importantTitle: "ముఖ్యమైనది",
      importantBody:
        "ఈ అప్లికేషన్‌ను ధృవీకరించిన ల్యాబ్ రక్త గ్రూప్ పరీక్ష, క్లినికల్ నిర్ధారణ లేదా అత్యవసర చికిత్సకు బదులుగా ఉపయోగించకండి.",
      beforeContinue: "కొనసాగించే ముందు",
      points: [
        "ఈ వ్యవస్థ ఒక అల్గోరిథమిక్ అంచనా మాత్రమే; అధిక విశ్వసనీయత ఉన్నా కూడా తప్పు కావచ్చు.",
        "వేలిముద్ర నాణ్యత, డేటా పక్షపాతం, క్లాస్ అసమతుల్యత మరియు మోడల్ పరిమితులు ఫలితాన్ని ప్రభావితం చేయవచ్చు.",
        "దాతల సూచనలు సమాచార పరమైనవి మాత్రమే; వాస్తవ వినియోగానికి ముందు ల్యాబ్ నివేదికలతో ధృవీకరించాలి.",
        "కొనసాగించడం ద్వారా, ఇది ఒక ప్రాథమిక నిర్ణయ-సహాయక డెమో మాత్రమే అని మీరు అంగీకరిస్తారు.",
      ],
      cards: {
        use: "పరిశోధన మరియు డెమో కోసం మాత్రమే",
        confirm: "ధృవీకరించిన ల్యాబ్ పరీక్ష",
        safe: "ఫలితాన్ని తాత్కాలికంగా చూడండి",
      },
    },
    home: {
      badge: "AI ఆధారిత ఆరోగ్య సహాయక సాధనం",
      heroTitle: "వేలిముద్ర నమూనాల ఆధారంగా డీప్ లెర్నింగ్‌తో రక్త గ్రూప్ గుర్తింపు",
      heroText:
        "వేలిముద్ర అప్లోడ్, ఇమేజ్ ప్రీప్రాసెసింగ్, CNN-ఆధారిత అంచనా, రక్త గ్రూప్ విజువలైజేషన్, దాతల సరిపోలిక మరియు అడ్మిన్ అనలిటిక్స్ కలిగిన ఆధునిక వ్యవస్థ.",
      workflow: "వర్క్‌ఫ్లో",
      ctaPredict: "అంచనా ప్రారంభించండి",
      ctaAdmin: "అడ్మిన్ లాగిన్",
      features: [
        { title: "వేలిముద్ర ప్రీప్రాసెసింగ్", description: "రీసైజ్, గ్రేస్కేల్, నాయిస్ తొలగింపు, కాంట్రాస్ట్ మెరుగుదల మరియు ఎడ్జ్ డిటెక్షన్ మోడల్ ఇన్‌ఫరెన్స్ కోసం చిత్రాన్ని సిద్ధం చేస్తాయి." },
        { title: "అంచనా పైప్‌లైన్", description: "ప్రస్తుతం మాక్ CNN ప్రెడిక్టర్ ఉంది; తరువాత శిక్షణ పొందిన TensorFlow లేదా PyTorch మోడల్‌ను జోడించడానికి ఇంటిగ్రేషన్ పాయింట్ కూడా ఉంది." },
        { title: "అత్యవసర దాతల సరిపోలిక", description: "కేంద్రీకృత ABO/Rh నియమాలు మరియు అందుబాటు ఫిల్టర్ల ఆధారంగా సరిపడే దాతలు ఎంపిక చేయబడతారు." },
      ],
      howBadge: "ఇది ఎలా పని చేస్తుంది",
      howTitle: "క్లినికల్-శైలి వర్క్‌ఫ్లోలో స్పష్టత కోసం రూపొందించబడింది",
      howText: "ప్రతి దశను డెమో మరియు భవిష్యత్తులో మెరుగైన మోడల్ వర్క్‌ఫ్లో కోసం సులభంగా అర్థమయ్యేలా నిర్మించారు.",
      stepLabel: "దశ",
      steps: ["వేలిముద్ర అప్లోడ్ చేయండి", "చిత్రాన్ని ప్రీప్రాసెస్ చేయండి", "రక్త గ్రూప్‌ను అంచనా వేయండి", "సంభావ్యత పంపిణీని చూడండి", "సరిపడే దాతలను కనుగొనండి"],
    },
    prediction: {
      badge: "అంచనా ల్యాబ్",
      title: "వేలిముద్రను అప్లోడ్ చేసి AI ఆధారిత రక్త గ్రూప్ అంచనాను పొందండి",
      description: "సమాధానంలో ప్రాసెస్ చేసిన ప్రివ్యూ, ప్రధాన అంచనా, పూర్తి సంభావ్యత పంపిణీ మరియు సరిపడే దాతల జాబితా ఉంటాయి.",
      requestFailed: "అంచనా అభ్యర్థన విఫలమైంది.",
    },
    adminLogin: {
      badge: "అడ్మిన్ యాక్సెస్",
      title: "సురక్షిత డ్యాష్‌బోర్డ్ లాగిన్",
      text: "లోకల్ టెస్టింగ్ కోసం డెవలప్‌మెంట్ క్రెడెన్షియల్స్ ముందుగానే నింపబడ్డాయి. వాస్తవ వినియోగానికి ముందు వాటిని మార్చండి.",
      email: "ఈమెయిల్",
      password: "పాస్‌వర్డ్",
      submit: "లాగిన్",
      loading: "లాగిన్ అవుతోంది...",
      failed: "లాగిన్ విఫలమైంది.",
    },
    admin: {
      eyebrow: "అడ్మిన్ డ్యాష్‌బోర్డ్",
      welcome: "స్వాగతం",
      description: "అంచనా కార్యకలాపాన్ని ట్రాక్ చేయండి, రక్త గ్రూప్ ధోరణులను పరిశీలించండి మరియు దాతలను నిర్వహించండి.",
      predictionSessions: "అంచనా సెషన్లు",
      totalPredictions: "మొత్తం అంచనాలు",
      totalDonors: "మొత్తం దాతలు",
      availableDonors: "అందుబాటు దాతలు",
      loading: "డ్యాష్‌బోర్డ్ డేటా లోడ్ అవుతోంది...",
      dataFailed: "డ్యాష్‌బోర్డ్ డేటా లోడ్ కాలేదు.",
      charts: {
        predictionDistribution: "అంచనా పంపిణీ",
        donorsByGroup: "రక్త గ్రూప్ ప్రకారం దాతలు",
        donorAvailability: "దాతల అందుబాటు",
        predictionTrend: "అంచనా ధోరణి",
      },
      donorManagement: "దాతల నిర్వహణ",
      donorSearchPlaceholder: "పేరు, నగరం, లేదా రక్త గ్రూప్ ద్వారా దాతలను వెతకండి",
      recentHistory: "ఇటీవలి అంచనా చరిత్ర",
      historyPlaceholder: "రక్త గ్రూప్ ద్వారా అంచనా చరిత్రను వెతకండి",
      table: { file: "ఫైల్", predictedGroup: "అంచనా గ్రూప్", confidence: "విశ్వసనీయత", model: "మోడల్", timestamp: "సమయం" },
    },
  },
};
