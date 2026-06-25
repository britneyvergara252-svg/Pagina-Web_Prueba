import React, { useState } from "react";
import {
  Compass,
  MapPin,
  Plane,
  Shield,
  Hotel,
  Users,
  Calendar,
  MessageSquare,
  Search,
  Star,
  BookOpen,
  HelpCircle,
  Mail,
  Send,
  Phone,
  Clock,
  ExternalLink,
  ChevronDown,
  Instagram,
  Facebook,
  Award,
  Sparkles,
  Heart,
  TrendingUp,
  Map,
  Filter,
  CheckCircle,
  Volume2,
  VolumeX,
} from "lucide-react";
import { Destination, Service, Package, Testimonial, BlogPost, FAQItem } from "./types";
import BubbleTrail from "./components/BubbleTrail";
import InteractiveMap from "./components/InteractiveMap";
import PanoramaViewer from "./components/PanoramaViewer";
import TravelCalculator from "./components/TravelCalculator";
import BookingWizard from "./components/BookingWizard";
import AIChatbot from "./components/AIChatbot";
import { useSound } from "./context/SoundContext";

// DICTIONARIES FOR MULTILINGUAL TRANSLATOR WIDGET (traductorIdiomas)
const TRANSLATIONS: Record<string, Record<string, string>> = {
  es: {
    tagline: "Explora el mundo con seguridad, comodidad y confianza",
    navInicio: "Inicio",
    navDestinos: "Destinos",
    navPaquetes: "Paquetes",
    navPromociones: "Promociones",
    navResenas: "Reseñas",
    navBlog: "Blog",
    navGaleria: "Galería",
    navFaq: "Preguntas Frecuentes",
    navContacto: "Contacto",
    heroTitle: "Descubre Japón y los mejores destinos del mundo",
    heroSubtitle: "Viajes seguros, experiencias inolvidables y atención personalizada.",
    btnReserve: "Reservar Ahora",
    btnViewDest: "Ver Destinos",
    searchPlaceholder: "Buscar por destino, país o actividades...",
    destTitle: "Destinos Destacados",
    destSub: "Los lugares más soñados con tarifas todo incluido garantizadas.",
    packagesTitle: "Paquetes Turísticos Especiales",
    packagesSub: "Planes con vuelos, hoteles de lujo y asistencia internacional.",
    reviewsTitle: "Opiniones de Nuestros Viajeros",
    reviewsSub: "Testimonios reales de clientes que exploraron el mundo con nosotros.",
    addReview: "Escribir una Reseña",
    reviewName: "Tu Nombre",
    reviewComment: "Escribe tu experiencia de viaje...",
    reviewSubmit: "Publicar Comentario",
    calculatorSectionTitle: "Cotiza tu Viaje en Segundos",
    statsTitle: "Cifras de ViajaSeguroLV",
    statsHappy: "Clientes Felices",
    statsDest: "Destinos en el Mundo",
    statsTrips: "Viajes Realizados",
    statsExp: "Años de Trayectoria",
    newsletterTitle: "Recibe promociones exclusivas",
    newsletterSub: "Suscríbete y recibe ofertas especiales directamente en tu correo.",
    newsletterBtn: "Suscribirse",
    faqTitle: "Preguntas Frecuentes",
    faqSub: "Todo lo que necesitas saber antes de iniciar tu aventura.",
    contactTitle: "Contacto y Oficinas",
    contactSub: "Estamos disponibles para ayudarte antes, durante y después de tu viaje.",
    mapTitle: "Mapa Interactivo de Destinos",
    mapSub: "Haz clic en los pines para explorar precios en tiempo real y reservar.",
    mapLive: "Tarifas actualizadas hoy",
    reserveBtn: "Reservar Ahora",
    panoTitle: "Galería 360° Interactiva",
    panoSub: "Arrastra horizontalmente con tu cursor para simular el giro de cámara en el destino.",
    dragHint: "Arrastra para girar la vista",
    selectSpotHint: "Haz clic en los puntos brillantes para descubrir datos turísticos e historia.",
    calcTitle: "Calculadora de Presupuesto",
    calcSub: "Diseña tu viaje a medida y estima el costo de inmediato.",
    calcDest: "Selecciona tu Destino",
    calcDays: "Duración",
    calcTravelers: "Pasajeros",
    calcHotel: "Tipo de Alojamiento",
    calcAddons: "Servicios Adicionales",
    calcBreakdown: "Desglose de Cotización",
    calcTotal: "PRESUPUESTO TOTAL ESTIMADO",
    calcBookNow: "Comprar con este Presupuesto",
    chatTooltip: "Asistente IA ViajaSeguroLV",
    chatPlaceholder: "Pregunta sobre Japón, París, métodos de pago...",
  },
  en: {
    tagline: "Explore the world with safety, comfort, and confidence",
    navInicio: "Home",
    navDestinos: "Destinations",
    navPaquetes: "Packages",
    navPromociones: "Promotions",
    navResenas: "Reviews",
    navBlog: "Blog",
    navGaleria: "Gallery",
    navFaq: "FAQ",
    navContacto: "Contact",
    heroTitle: "Discover Japan & the World's Best Destinations",
    heroSubtitle: "Safe travels, unforgettable experiences, and personalized care.",
    btnReserve: "Book Now",
    btnViewDest: "View Destinations",
    searchPlaceholder: "Search by destination, country, or activities...",
    destTitle: "Featured Destinations",
    destSub: "Dream destinations with guaranteed all-inclusive rates.",
    packagesTitle: "Special Tour Packages",
    packagesSub: "Plans with flights, luxury hotels, and international assistance.",
    reviewsTitle: "What Our Travelers Say",
    reviewsSub: "Real testimonials from clients who explored the world with us.",
    addReview: "Write a Review",
    reviewName: "Your Name",
    reviewComment: "Write your travel experience...",
    reviewSubmit: "Submit Comment",
    calculatorSectionTitle: "Quote Your Trip in Seconds",
    statsTitle: "ViajaSeguroLV Statistics",
    statsHappy: "Happy Clients",
    statsDest: "Global Destinations",
    statsTrips: "Completed Trips",
    statsExp: "Years of Experience",
    newsletterTitle: "Receive exclusive promotions",
    newsletterSub: "Subscribe and receive special offers directly to your inbox.",
    newsletterBtn: "Subscribe",
    faqTitle: "Frequently Asked Questions",
    faqSub: "Everything you need to know before starting your adventure.",
    contactTitle: "Contact & Offices",
    contactSub: "We are available to help you before, during, and after your trip.",
    mapTitle: "Interactive Destination Map",
    mapSub: "Click pins to explore live prices and book your trip.",
    mapLive: "Rates updated today",
    reserveBtn: "Book Now",
    panoTitle: "360° Interactive Gallery",
    panoSub: "Drag horizontally with your cursor to simulate camera tilt in the destination.",
    dragHint: "Drag to look around",
    selectSpotHint: "Click on glowing spots to discover tourism trivia and history.",
    calcTitle: "Budget Calculator",
    calcSub: "Design your custom trip and estimate the cost instantly.",
    calcDest: "Select your Destination",
    calcDays: "Duration",
    calcTravelers: "Passengers",
    calcHotel: "Accommodation Class",
    calcAddons: "Additional Services",
    calcBreakdown: "Quote Breakdown",
    calcTotal: "ESTIMATED TOTAL BUDGET",
    calcBookNow: "Buy with this Budget",
    chatTooltip: "AI Assistant ViajaSeguroLV",
    chatPlaceholder: "Ask about Japan, Paris, virtual payment methods...",
  },
  ja: {
    tagline: "安全、快適、そして信頼を胸に世界を探検しよう",
    navInicio: "ホーム",
    navDestinos: "目的地",
    navPaquetes: "パッケージ",
    navPromociones: "プロモーション",
    navResenas: "レビュー",
    navBlog: "ブログ",
    navGaleria: "ギャラリー",
    navFaq: "よくある質問",
    navContacto: "お問い合わせ",
    heroTitle: "日本と世界の素晴らしい目的地を発見する",
    heroSubtitle: "安全な旅、忘れられない体験、そしてパーソナライズされたケア。",
    btnReserve: "今すぐ予約",
    btnViewDest: "目的地を見る",
    searchPlaceholder: "目的地、国、またはアクティビティで検索...",
    destTitle: "おすすめの目的地",
    destSub: "オールインクルーシブ料金が保証された、夢のような場所。",
    packagesTitle: "スペシャルツアーパッケージ",
    packagesSub: "フライト、豪華ホテル、海外アシスタンス付きプラン。",
    reviewsTitle: "旅行者の声",
    reviewsSub: "私たちと一緒に世界を探検したお客様からの本物の体験談。",
    addReview: "レビューを書く",
    reviewName: "お名前",
    reviewComment: "旅行体験を書いてください...",
    reviewSubmit: "コメントを送信",
    calculatorSectionTitle: "数秒で旅行の見積もりを計算",
    statsTitle: "ViajaSeguroLV 実績数値",
    statsHappy: "幸せな顧客",
    statsDest: "世界の目的地",
    statsTrips: "実施された旅行",
    statsExp: "長年の歴史",
    newsletterTitle: "限定キャンペーンを受け取る",
    newsletterSub: "購読して、お得な特別オファーをメールに直接受信しましょう。",
    newsletterBtn: "購読する",
    faqTitle: "よくある質問",
    faqSub: "冒険を始める前に知っておくべきことすべて。",
    contactTitle: "連絡先＆オフィス",
    contactSub: "旅行前、旅行中、旅行後、いつでもサポートいたします。",
    mapTitle: "インタラクティブ目的地マップ",
    mapSub: "ピンをクリックして、リアルタイムの料金を確認し予約しましょう。",
    mapLive: "本日の最新料金",
    reserveBtn: "今すぐ予約",
    panoTitle: "360°インタラクティブギャラリー",
    panoSub: "カーソルを左右にドラッグして、目的地のカメラビューの傾きをシミュレートします。",
    dragHint: "ドラッグして見回す",
    selectSpotHint: "光るスポットをクリックして、観光情報や歴史を発見しましょう。",
    calcTitle: "予算シミュレーター",
    calcSub: "自分に合った旅行をデザインし、すぐに費用を見積もります。",
    calcDest: "目的地を選択",
    calcDays: "日数",
    calcTravelers: "乗客数",
    calcHotel: "宿泊クラス",
    calcAddons: "追加サービス",
    calcBreakdown: "見積内訳",
    calcTotal: "推定総予算",
    calcBookNow: "この予算で購入",
    chatTooltip: "AIアシスタント ViajaSeguroLV",
    chatPlaceholder: "日本、パリ、仮想決済方法について尋ねる...",
  },
  fr: {
    tagline: "Explorez le monde en toute sécurité, confort et confiance",
    navInicio: "Accueil",
    navDestinos: "Destinations",
    navPaquetes: "Forfaits",
    navPromociones: "Promotions",
    navResenas: "Avis",
    navBlog: "Blog",
    navGaleria: "Galerie",
    navFaq: "FAQ",
    navContacto: "Contact",
    heroTitle: "Découvrez le Japon et les plus belles destinations du monde",
    heroSubtitle: "Voyages sécurisés, expériences inoubliables et assistance personnalisée.",
    btnReserve: "Réserver maintenant",
    btnViewDest: "Voir les destinations",
    searchPlaceholder: "Rechercher par destination, pays, ou activités...",
    destTitle: "Destinations Vedettes",
    destSub: "Des endroits de rêve avec des tarifs tout compris garantis.",
    packagesTitle: "Forfaits Touristiques Spéciaux",
    packagesSub: "Forfaits comprenant vols, hôtels de luxe et assistance internationale.",
    reviewsTitle: "Ce Que Disent Nos Voyageurs",
    reviewsSub: "Témoignages réels de clients qui ont exploré le monde avec nous.",
    addReview: "Écrire un Avis",
    reviewName: "Votre Nom",
    reviewComment: "Racontez votre expérience de voyage...",
    reviewSubmit: "Publier le Commentaire",
    calculatorSectionTitle: "Estimez Votre Budget de Voyage en Quelques Secondes",
    statsTitle: "Chiffres de ViajaSeguroLV",
    statsHappy: "Clients Heureux",
    statsDest: "Destinations Mondiales",
    statsTrips: "Voyages Réalisés",
    statsExp: "Années d'Expérience",
    newsletterTitle: "Recevez des promotions exclusives",
    newsletterSub: "Abonnez-vous et recevez nos offres spéciales directement par e-mail.",
    newsletterBtn: "S'abonner",
    faqTitle: "Questions Fréquentes",
    faqSub: "Tout ce que vous devez savoir avant de commencer votre aventure.",
    contactTitle: "Contact & Bureaux",
    contactSub: "Nous sommes à votre disposition pour vous aider avant, pendant et après votre voyage.",
    mapTitle: "Carte Interactive des Destinations",
    mapSub: "Cliquez sur les épingles pour explorer les prix en temps réel et réserver.",
    mapLive: "Tarifs mis à jour aujourd'hui",
    reserveBtn: "Réserver Maintenant",
    panoTitle: "Galerie Interactive 360°",
    panoSub: "Faites glisser horizontalement avec votre curseur pour simuler l'inclinaison de la caméra dans la destination.",
    dragHint: "Faites glisser pour regarder autour",
    selectSpotHint: "Cliquez sur les points lumineux pour découvrir des anecdotes touristiques et l'histoire.",
    calcTitle: "Calculateur de Budget",
    calcSub: "Créez votre voyage sur mesure et estimez le coût immédiatement.",
    calcDest: "Sélectionnez votre Destination",
    calcDays: "Durée",
    calcTravelers: "Passagers",
    calcHotel: "Classe d'Hébergement",
    calcAddons: "Services Additionnels",
    calcBreakdown: "Détail du Devis",
    calcTotal: "BUDGET TOTAL ESTIMÉ",
    calcBookNow: "Acheter avec ce Budget",
    chatTooltip: "Assistant IA ViajaSeguroLV",
    chatPlaceholder: "Posez vos questions sur le Japon, Paris, les modes de paiement...",
  }
};

const DESTINATIONS: Destination[] = [
  {
    id: "japon",
    name: "Japón",
    image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80",
    description: "Visita los templos de Kioto, el majestuoso Monte Fuji, las luces de Tokio, Osaka y Nara.",
    price: 1968,
    rating: 5.0,
    country: "Japón",
    coordinates: { x: 86, y: 34 }
  },
  {
    id: "paris",
    name: "París",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
    description: "Explora la ciudad luz, la Torre Eiffel, paseos románticos por el Sena y la mejor gastronomía francesa.",
    price: 1750,
    rating: 4.9,
    country: "Francia",
    coordinates: { x: 48, y: 26 }
  },
  {
    id: "dubai",
    name: "Dubái",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
    description: "Disfruta de la arquitectura ultra moderna, rascacielos descomunales y safaris por dunas desérticas.",
    price: 2150,
    rating: 4.8,
    country: "EAU",
    coordinates: { x: 61, y: 40 }
  },
  {
    id: "cancun",
    name: "Cancún",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    description: "Relájate en playas caribeñas de arena blanca, aguas turquesas, zonas arqueológicas mayas y spas de lujo.",
    price: 980,
    rating: 4.7,
    country: "México",
    coordinates: { x: 26, y: 48 }
  }
];

const SERVICES: Service[] = [
  {
    title: "Paquetes Turísticos",
    icon: "🌍",
    description: "Planes nacionales e internacionales con todo cubierto."
  },
  {
    title: "Reserva de Hoteles",
    icon: "🏨",
    description: "Alojamiento boutique, ejecutivo o familiar adaptado a tu presupuesto."
  },
  {
    title: "Tiquetes Aéreos",
    icon: "✈️",
    description: "Tarifas aéreas con escalas optimizadas y maleta de cabina incluida."
  },
  {
    title: "Asistencia al Viajero",
    icon: "🛡️",
    description: "Soporte permanente multilingüe antes y durante tu estancia."
  },
  {
    title: "Seguros de Viaje",
    icon: "📋",
    description: "Respaldo médico total e indemnización por retrasos o equipaje perdido."
  },
  {
    title: "Tours Guiados",
    icon: "🗺️",
    description: "Guías nativos acreditados para experiencias culturales profundas."
  }
];

const PACKAGES: Package[] = [
  {
    title: "Japón Premium",
    duration: "7 Días / 6 Noches",
    price: "$1,968 USD",
    includes: ["Hotel 5★ de Diseño", "Desayunos Gourmet", "Transporte JR Pass de alta velocidad", "Guía turístico bilingüe"]
  },
  {
    title: "Europa Clásica",
    duration: "10 Días / 9 Noches",
    price: "$2,800 USD",
    includes: ["Hoteles Boutique en París e Italia", "Traslados Ejecutivos entre ciudades", "City Tours con pases preferenciales"]
  }
];

const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    name: "María González",
    rating: 5,
    comment: "Excelente servicio y atención personalizada. Los guías en Japón dominaban el español perfectamente y resolvieron todas nuestras dudas. ¡Comprar en la web fue súper ágil!",
    date: "Hace 1 semana"
  },
  {
    name: "Carlos Ramírez",
    rating: 5,
    comment: "Mi viaje a Japón fue una experiencia inolvidable. El seguro médico me cubrió de inmediato una pequeña eventualidad física. Volveré a comprar con ViajaSeguroLV sin dudarlo.",
    date: "Hace 2 semanas"
  },
  {
    name: "Laura Sánchez",
    rating: 4,
    comment: "Muy buena organización y acompañamiento permanente en París. Estuvieron pendientes por WhatsApp todos los días para verificar que estuviéramos cómodos.",
    date: "Hace 3 semanas"
  }
];

const GALLERY_PHOTOS = [
  { url: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=600&q=80", title: "Kioto Imperial, Japón" },
  { url: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80", title: "Monte Fuji Sagrado" },
  { url: "https://images.unsplash.com/photo-1499856871958-5b9647a61585?auto=format&fit=crop&w=600&q=80", title: "Catedral Sacré-Cœur, París" },
  { url: "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=600&q=80", title: "Dunas Doradas, Dubái" },
  { url: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=600&q=80", title: "Paraíso en Cancún" },
  { url: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=600&q=80", title: "Costa de Amalfi, Europa" }
];

const BLOG_POSTS: BlogPost[] = [
  {
    title: "10 lugares imperdibles en Japón",
    date: "2026-06-24",
    category: "Guía de Viaje",
    readTime: "6 min read",
    excerpt: "Desde el bullicio neón de Shibuya hasta los pacíficos templos dorados de Kioto. Descubre la ruta definitiva.",
    image: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=400&q=80"
  },
  {
    title: "Consejos para viajar seguro al extranjero",
    date: "2026-06-20",
    category: "Tips",
    readTime: "4 min read",
    excerpt: "Pasaportes, tarjetas de crédito sin comisiones internacionales y por qué nunca debes olvidar tu seguro de asistencia.",
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=400&q=80"
  },
  {
    title: "Cómo encontrar vuelos económicos",
    date: "2026-06-15",
    category: "Ahorro",
    readTime: "5 min read",
    excerpt: "El mito del modo incógnito desmentido y la verdad sobre las escalas autogestionadas para cruzar continentes.",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=400&q=80"
  }
];

const FAQS: FAQItem[] = [
  {
    question: "¿Cómo puedo reservar?",
    answer: "¡Es facilísimo! Puedes comprar en línea usando nuestro botón 'Reservar Ahora' con tarjeta de crédito, PSE, PayPal o Cripto, cotizar primero en la calculadora interactiva, o contactarnos directamente por WhatsApp para coordinar tu viaje con un agente humano."
  },
  {
    question: "¿Ofrecen financiación?",
    answer: "Sí, disponemos de planes de pago acumulado flexibles. Puedes reservar congelando la tarifa con el 20% del valor total y realizar cuotas mensuales sin intereses hasta 30 días antes del vuelo."
  },
  {
    question: "¿Incluyen seguro de viaje?",
    answer: "Todos nuestros paquetes Premium y clásicos incluyen póliza de Seguro de Asistencia Médica Internacional con coberturas de hasta $50,000 USD por accidente, enfermedades repentinas, demoras de equipaje y soporte COVID."
  }
];

export default function App() {
  const { soundEnabled, setSoundEnabled } = useSound();
  const [lang, setLang] = useState<string>("es");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isNewsletterSubscribed, setIsNewsletterSubscribed] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  
  // Reviews state
  const [testimonials, setTestimonials] = useState<Testimonial[]>(INITIAL_TESTIMONIALS);
  const [newReviewName, setNewReviewName] = useState("");
  const [newReviewComment, setNewReviewComment] = useState("");
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [reviewFilter, setReviewFilter] = useState<number>(0); // 0 means show all

  // Booking wizard modal trigger
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [wizardDestId, setWizardDestId] = useState<string | undefined>(undefined);
  const [wizardPrice, setWizardPrice] = useState<number | undefined>(undefined);
  const [wizardDetails, setWizardDetails] = useState<any | undefined>(undefined);

  // Translation helper function
  const t = (key: string) => {
    return TRANSLATIONS[lang]?.[key] || TRANSLATIONS["es"]?.[key] || key;
  };

  const handleBookDestination = (dest: Destination) => {
    setWizardDestId(dest.id);
    setWizardPrice(dest.price);
    setWizardDetails({
      travelers: 1,
      days: 7,
      accommodation: "comfort",
      insurance: true,
      meals: false,
      guide: false,
    });
    setIsBookingOpen(true);
  };

  const handleBookWithBudget = (budgetDetails: any) => {
    setWizardDestId(budgetDetails.destinationId);
    setWizardPrice(budgetDetails.totalPrice);
    setWizardDetails({
      travelers: budgetDetails.travelers,
      days: budgetDetails.days,
      accommodation: budgetDetails.accommodation,
      insurance: budgetDetails.insurance,
      meals: budgetDetails.meals,
      guide: budgetDetails.guide,
    });
    setIsBookingOpen(true);
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewName.trim() || !newReviewComment.trim()) return;

    const added: Testimonial = {
      name: newReviewName,
      comment: newReviewComment,
      rating: newReviewRating,
      date: "Hace un momento"
    };

    setTestimonials([added, ...testimonials]);
    setNewReviewName("");
    setNewReviewComment("");
    setNewReviewRating(5);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setIsNewsletterSubscribed(true);
    setTimeout(() => {
      setIsNewsletterSubscribed(false);
      setNewsletterEmail("");
    }, 4000);
  };

  // Filtered destinations
  const filteredDestinations = DESTINATIONS.filter((dest) => {
    const q = searchQuery.toLowerCase();
    return (
      dest.name.toLowerCase().includes(q) ||
      dest.country.toLowerCase().includes(q) ||
      dest.description.toLowerCase().includes(q)
    );
  });

  return (
    <div className="min-h-screen bg-[#F4F8FF] text-[#1A1A1A] font-sans antialiased relative">
      
      {/* 1. CURSOR BUBBLE TRAIL EFFECT (el mouse cada vez que se mueva salgan burbujas) */}
      <BubbleTrail />

      {/* 2. PROMOTIONAL FLOATING BAR OR LANGUAGE TRANSLATOR HEADER */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-blue-100/60 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo & Brand */}
          <a href="#inicio" className="flex items-center gap-2 group">
            <span className="text-3xl transition-transform group-hover:rotate-12 duration-300">🌎✈️</span>
            <div>
              <span className="font-black text-xl tracking-tight bg-gradient-to-r from-[#003B8E] to-[#005ED9] bg-clip-text text-transparent">
                ViajaSeguroLV
              </span>
              <span className="block text-[8px] text-blue-500 font-bold tracking-widest uppercase mt-0.5">
                Premium Travel
              </span>
            </div>
          </a>

          {/* Nav links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-700">
            <a href="#inicio" className="hover:text-[#005ED9] transition">{t("navInicio")}</a>
            <a href="#destinos" className="hover:text-[#005ED9] transition">{t("navDestinos")}</a>
            <a href="#paquetes" className="hover:text-[#005ED9] transition">{t("navPaquetes")}</a>
            <a href="#promociones" className="hover:text-[#005ED9] transition">{t("navPromociones")}</a>
            <a href="#resenas" className="hover:text-[#005ED9] transition">{t("navResenas")}</a>
            <a href="#galeria" className="hover:text-[#005ED9] transition">{t("navGaleria")}</a>
            <a href="#faq" className="hover:text-[#005ED9] transition">{t("navFaq")}</a>
            <a href="#contacto" className="hover:text-[#005ED9] transition">{t("navContacto")}</a>
          </nav>

          {/* Action and Language Picker */}
          <div className="flex items-center gap-3">
            {/* Sound Toggle Button */}
            <button
              type="button"
              onClick={() => setSoundEnabled(!soundEnabled)}
              title={soundEnabled ? "Desactivar sonidos de clic" : "Activar sonidos de clic"}
              className={`p-2 rounded-full border flex items-center justify-center transition active:scale-95 ${
                soundEnabled
                  ? "bg-[#00E1D9]/10 text-[#00E1D9] border-[#00E1D9]/30 hover:bg-[#00E1D9]/20"
                  : "bg-slate-50 text-slate-400 border-slate-200 hover:text-slate-600 hover:border-slate-300"
              }`}
            >
              {soundEnabled ? (
                <Volume2 className="w-4 h-4" />
              ) : (
                <VolumeX className="w-4 h-4" />
              )}
            </button>

            {/* Language dropdown (traductorIdiomas) */}
            <div className="relative group">
              <button
                type="button"
                className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 hover:border-blue-400 px-3 py-1.5 rounded-full text-xs font-bold text-slate-700 transition"
              >
                <span>{lang === "es" ? "🇨🇴 ES" : lang === "en" ? "🇺🇸 EN" : lang === "ja" ? "🇯🇵 JA" : "🇫🇷 FR"}</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              
              {/* Dropdown Options */}
              <div className="absolute right-0 mt-2 w-32 bg-white rounded-xl shadow-lg border border-slate-100 py-1 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition duration-200 z-50">
                <button
                  onClick={() => setLang("es")}
                  className="w-full text-left px-4 py-2 text-xs font-bold hover:bg-blue-50 hover:text-blue-900 flex items-center gap-2"
                >
                  <span>🇨🇴</span> Español
                </button>
                <button
                  onClick={() => setLang("en")}
                  className="w-full text-left px-4 py-2 text-xs font-bold hover:bg-blue-50 hover:text-blue-900 flex items-center gap-2"
                >
                  <span>🇺🇸</span> English
                </button>
                <button
                  onClick={() => setLang("ja")}
                  className="w-full text-left px-4 py-2 text-xs font-bold hover:bg-blue-50 hover:text-blue-900 flex items-center gap-2"
                >
                  <span>🇯🇵</span> 日本語
                </button>
                <button
                  onClick={() => setLang("fr")}
                  className="w-full text-left px-4 py-2 text-xs font-bold hover:bg-blue-50 hover:text-blue-900 flex items-center gap-2"
                >
                  <span>🇫🇷</span> Français
                </button>
              </div>
            </div>

            {/* Quick booking button */}
            <button
              onClick={() => {
                setWizardDestId(undefined);
                setWizardPrice(undefined);
                setWizardDetails(undefined);
                setIsBookingOpen(true);
              }}
              className="bg-gradient-to-r from-[#003B8E] to-[#005ED9] hover:from-[#005ED9] hover:to-[#003B8E] text-white text-xs font-bold px-4 py-2.5 rounded-full shadow-md shadow-blue-100 transition active:scale-95"
            >
              {t("btnReserve")}
            </button>
          </div>
        </div>
      </header>

      {/* 3. HERO SECTION (Japan Focus with Background Animation) */}
      <section id="inicio" className="relative bg-[#1A1C1E] text-white overflow-hidden py-16 md:py-24 min-h-[80vh] flex items-center">
        {/* Absolute Background Video Animation requested by user - Optimized for high clarity and sharpness */}
        <video
          autoPlay
          loop
          muted
          playsInline
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover z-0 opacity-75 contrast-110 brightness-105"
        >
          <source src="https://cjifcgdfcezuaoqozslp.supabase.co/storage/v1/object/sign/videos%20o%20imagenes/WhatsApp%20Video%202026-06-23%20at%207.18.32%20PM%20(1).mp4?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kYWFiZDA4OS0xMWM1LTQyNDItODVkMi1lNTVkZDUwZDYxZWMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJ2aWRlb3MgbyBpbWFnZW5lcy9XaGF0c0FwcCBWaWRlbyAyMDI2LTA2LTIzIGF0IDcuMTguMzIgUE0gKDEpLm1wNCIsInNjb3BlIjoiZG93bmxvYWQiLCJpYXQiOjE3ODIzNDUxMDAsImV4cCI6MTgxMzg4MTEwMH0.fkvNrMvcty1YsoTZAq4MOcHiX5CJNeNiJ93aKf50fwM" type="video/mp4" />
        </video>
        
        {/* Dark overlay gradients to ensure extreme readability and brand integration */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#121315] via-[#121315]/70 to-transparent z-0" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#121315]/30 to-[#121315] z-0" />
        
        {/* Elegant brand glow */}
        <div className="absolute -top-1/2 -right-1/4 w-[800px] h-[800px] bg-gradient-to-br from-[#00E1D9]/15 to-transparent rounded-full blur-3xl pointer-events-none z-0" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
          
          {/* Hero Left Texts */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md border border-white/20 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase text-[#00E1D9]">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Nuevos Cupos para Otoño en Japón 🍂</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
              {t("heroTitle")}
            </h1>
            <p className="text-base sm:text-lg text-blue-100 max-w-xl font-light leading-relaxed">
              {t("heroSubtitle")}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => {
                  setWizardDestId(undefined);
                  setWizardPrice(undefined);
                  setWizardDetails(undefined);
                  setIsBookingOpen(true);
                }}
                className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-teal-600 hover:to-emerald-500 text-white font-black text-sm px-7 py-3.5 rounded-xl shadow-lg shadow-blue-950/40 transition-all active:scale-95 flex items-center gap-2"
              >
                <Plane className="w-4 h-4" />
                <span>{t("btnReserve")}</span>
              </button>
              <a
                href="#destinos"
                className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm px-6 py-3.5 rounded-xl transition active:scale-95 flex items-center gap-1.5"
              >
                <span>{t("btnViewDest")}</span>
              </a>
            </div>

            {/* Mini Trust Badges */}
            <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6 mt-8 max-w-md">
              <div>
                <span className="block text-xl font-black text-emerald-400">100%</span>
                <span className="text-[10px] text-blue-200 font-medium block uppercase tracking-wide">Seguro Virtual</span>
              </div>
              <div>
                <span className="block text-xl font-black text-[#8EC5FF]">24/7</span>
                <span className="text-[10px] text-blue-200 font-medium block uppercase tracking-wide">Asistencia Médica</span>
              </div>
              <div>
                <span className="block text-xl font-black text-emerald-400">5.0 ★</span>
                <span className="text-[10px] text-blue-200 font-medium block uppercase tracking-wide">Calificación</span>
              </div>
            </div>
          </div>

          {/* Hero Right Visuals: Interactive Boarding Ticket Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative bg-white rounded-3xl p-6 shadow-2xl text-slate-800 border border-slate-100 flex flex-col justify-between h-80 max-w-sm mx-auto transform hover:rotate-2 hover:scale-[1.03] transition-all duration-500">
              <div className="absolute top-2 right-2 w-20 h-20 bg-blue-50/20 rounded-full blur-xl pointer-events-none" />
              
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-[#003B8E] tracking-widest">BOLETO EXCLUSIVO</span>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">CONFIRMADO</span>
              </div>

              {/* Flights Route detail */}
              <div className="my-4 flex justify-between items-center text-center">
                <div className="text-left">
                  <span className="text-3xl font-black text-slate-900 block">BOG</span>
                  <span className="text-[9px] text-slate-400 font-semibold uppercase">Colombia</span>
                </div>
                <div className="flex-1 flex flex-col items-center px-4">
                  <span className="text-[10px] font-mono text-blue-600 font-semibold">VS-323</span>
                  <span className="text-2xl my-1 animate-bounce">✈️</span>
                  <span className="text-[9px] text-slate-400">Vuelo Directo</span>
                </div>
                <div className="text-right">
                  <span className="text-3xl font-black text-slate-900 block">NRT</span>
                  <span className="text-[9px] text-slate-400 font-semibold uppercase">Tokio, Japón</span>
                </div>
              </div>

              {/* Passenger, Gate, Seat */}
              <div className="border-t border-slate-100 pt-4 grid grid-cols-3 gap-2 text-xs">
                <div>
                  <span className="text-[8px] text-slate-400 uppercase tracking-wide block">Pasajero</span>
                  <span className="font-bold text-slate-800 block truncate">Britney V.</span>
                </div>
                <div>
                  <span className="text-[8px] text-slate-400 uppercase tracking-wide block">Asiento</span>
                  <span className="font-bold text-slate-800 block">08A (Premium)</span>
                </div>
                <div>
                  <span className="text-[8px] text-slate-400 uppercase tracking-wide block">Precio Base</span>
                  <span className="font-extrabold text-blue-700 block">$1,968 USD</span>
                </div>
              </div>

              <div className="border-t border-dashed border-slate-200 pt-3 mt-1 flex justify-between items-center text-xs">
                <span className="text-[10px] text-slate-500">¿Quieres un pase oficial?</span>
                <button
                  onClick={() => {
                    setWizardDestId("japon");
                    setWizardPrice(1968);
                    setWizardDetails({
                      travelers: 1,
                      days: 7,
                      accommodation: "comfort",
                      insurance: true,
                      meals: false,
                      guide: false,
                    });
                    setIsBookingOpen(true);
                  }}
                  className="bg-[#003B8E] hover:bg-[#005ED9] text-white text-[10px] font-bold py-1.5 px-3 rounded-lg transition"
                >
                  Comprar Viaje
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. STATISTICS SECTION (statistics) */}
      <section className="bg-white border-y border-blue-100 py-8 relative z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="p-2">
            <span className="block text-3xl md:text-4xl font-black text-[#003B8E] mb-1">5000+</span>
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">{t("statsHappy")}</span>
          </div>
          <div className="p-2 border-l border-slate-100">
            <span className="block text-3xl md:text-4xl font-black text-[#003B8E] mb-1">120+</span>
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">{t("statsDest")}</span>
          </div>
          <div className="p-2 border-l border-slate-100">
            <span className="block text-3xl md:text-4xl font-black text-[#003B8E] mb-1">8500+</span>
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">{t("statsTrips")}</span>
          </div>
          <div className="p-2 border-l border-slate-100">
            <span className="block text-3xl md:text-4xl font-black text-[#003B8E] mb-1">10+</span>
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">{t("statsExp")}</span>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE MAP SEGMENT (mapaInteractivo requested) */}
      <section className="py-12 md:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <InteractiveMap
          destinations={DESTINATIONS}
          onSelectDestination={handleBookDestination}
          t={t}
        />
      </section>

      {/* 6. DESTINATIONS LIST & SEARCH (buscadorDestinos requested, places with prices and real images) */}
      <section id="destinos" className="py-12 md:py-16 bg-slate-50/50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
            <div className="inline-flex items-center gap-1.5 bg-blue-50 text-[#003B8E] font-bold text-[11px] px-3.5 py-1 rounded-full uppercase tracking-widest border border-blue-100">
              <Map className="w-3.5 h-3.5" />
              <span>{t("navDestinos")}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {t("destTitle")}
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm font-light">
              {t("destSub")}
            </p>

            {/* Search Bar (buscadorDestinos) */}
            <div className="relative max-w-md mx-auto mt-6">
              <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none">
                <Search className="w-4.5 h-4.5 text-slate-400" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t("searchPlaceholder")}
                className="w-full bg-white border border-slate-200 rounded-full pl-10 pr-4 py-3 text-xs focus:ring-[#005ED9] focus:border-[#005ED9] shadow-sm transition"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs px-2"
                >
                  Limpiar
                </button>
              )}
            </div>
          </div>

          {/* Destinations Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredDestinations.map((dest) => (
              <div
                key={dest.id}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200/60 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col group"
              >
                {/* Visual Image container */}
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm rounded-full py-0.5 px-3 text-[10px] font-bold text-blue-900 border border-slate-100 shadow flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-current" />
                    <span>{dest.rating.toFixed(1)}</span>
                  </div>
                  <div className="absolute bottom-3 right-3 bg-slate-900/80 backdrop-blur-sm rounded-lg px-2.5 py-1 text-white font-bold text-[11px] border border-slate-800 flex items-center">
                    <span>Desde ${dest.price} USD</span>
                  </div>
                </div>

                {/* Info and action */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <span className="text-[10px] text-blue-500 font-extrabold uppercase tracking-widest block mb-1">
                      {dest.country}
                    </span>
                    <h3 className="text-base font-bold text-slate-800 truncate leading-tight">
                      {dest.name}
                    </h3>
                    <p className="text-xs text-slate-500 font-light mt-1.5 line-clamp-2 leading-relaxed">
                      {dest.description}
                    </p>
                  </div>

                  <button
                    onClick={() => handleBookDestination(dest)}
                    className="w-full bg-slate-50 hover:bg-[#003B8E] hover:text-white border border-slate-200 text-[#003B8E] font-bold text-xs py-2 px-4 rounded-xl transition duration-200 flex items-center justify-center gap-1.5"
                  >
                    <Plane className="w-3.5 h-3.5" />
                    <span>{t("reserveBtn")}</span>
                  </button>
                </div>
              </div>
            ))}

            {filteredDestinations.length === 0 && (
              <div className="col-span-full py-12 text-center bg-white rounded-3xl border border-dashed border-slate-300">
                <span className="text-4xl mb-2 block">🔍</span>
                <h4 className="text-sm font-bold text-slate-700">No encontramos ningún destino que coincida</h4>
                <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">Prueba buscando palabras como "Japón", "París", "Playa" o "Lujo".</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 7. IMMERSIVE PANORAMIC 360 GALLERY VIEWER (galeria360 requested) */}
      <section id="galeria" className="py-12 md:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PanoramaViewer t={t} />
      </section>

      {/* 8. SERVICES SECTION (services) */}
      <section className="py-12 md:py-16 bg-white border-y border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <div className="inline-flex items-center gap-1.5 bg-blue-50 text-[#003B8E] font-bold text-[11px] px-3.5 py-1 rounded-full uppercase tracking-widest border border-blue-100">
              <Award className="w-3.5 h-3.5" />
              <span>Nuestros Servicios Premium</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Soporte Integral de Asistencia y Acompañamiento
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm font-light">
              Trazamos experiencias seguras y de calidad excepcional en todo tu recorrido.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((ser, idx) => (
              <div
                key={idx}
                className="bg-[#F4F8FF] border border-blue-100/50 p-5 rounded-2xl flex gap-4 hover:bg-white hover:border-blue-200 hover:shadow-md transition duration-300"
              >
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-2xl shrink-0 shadow-inner border border-blue-100/40">
                  {ser.icon}
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-slate-900 leading-tight">{ser.title}</h3>
                  <p className="text-xs text-slate-500 font-light mt-1.5 leading-relaxed">{ser.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. PACKAGES AND PROMOTIONS (packages, featured) */}
      <section id="paquetes" className="py-12 md:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 bg-blue-50 text-[#003B8E] font-bold text-[11px] px-3.5 py-1 rounded-full uppercase tracking-widest border border-blue-100">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Paquetes Destacados</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            {t("packagesTitle")}
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm font-light">
            {t("packagesSub")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {PACKAGES.map((pkg, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-md hover:shadow-lg transition p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start border-b border-slate-100 pb-3 mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{pkg.title}</h3>
                    <span className="text-xs text-blue-600 font-semibold">{pkg.duration}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-black text-slate-900 block">{pkg.price}</span>
                    <span className="text-[10px] text-slate-400 font-bold">Todo Incluido</span>
                  </div>
                </div>

                <ul className="space-y-2">
                  {pkg.includes.map((inc, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs text-slate-600">
                      <span className="text-emerald-500 font-bold shrink-0">✓</span>
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => {
                  const targetId = pkg.title.toLowerCase().includes("japón") ? "japon" : "paris";
                  setWizardDestId(targetId);
                  setWizardPrice(pkg.title.toLowerCase().includes("japón") ? 1968 : 2800);
                  setWizardDetails({
                    travelers: 1,
                    days: pkg.title.toLowerCase().includes("japón") ? 7 : 10,
                    accommodation: "comfort",
                    insurance: true,
                    meals: false,
                    guide: true,
                  });
                  setIsBookingOpen(true);
                }}
                className="mt-6 w-full bg-[#003B8E] hover:bg-[#005ED9] text-white font-bold text-xs py-2.5 px-4 rounded-xl transition shadow"
              >
                Comprar Paquete Premium
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 10. DYNAMIC TRAVEL ESTIMATOR CALCULATOR (calculadoraViaje requested) */}
      <section id="promociones" className="py-12 md:py-16 bg-slate-50/50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <TravelCalculator
            destinations={DESTINATIONS}
            onBookWithBudget={handleBookWithBudget}
            t={t}
          />
        </div>
      </section>

      {/* 11. BENTO MULTIMODAL PHOTO GALLERY & BLOG */}
      <section className="py-12 md:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Gallery block (col span 7) */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h3 className="text-xl md:text-2xl font-bold flex items-center gap-2 text-slate-900">
                <span>🎨</span> Galería de Aventuras Reales
              </h3>
              <p className="text-xs text-slate-500 mt-1">Imágenes tomadas por nuestros viajeros reales en sus destinos.</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
              {GALLERY_PHOTOS.map((ph, idx) => (
                <div key={idx} className="relative group rounded-2xl overflow-hidden aspect-square border border-slate-200/40 bg-slate-100 shadow-sm">
                  <img src={ph.url} alt={ph.title} referrerPolicy="no-referrer" className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end p-2.5">
                    <span className="text-[10px] font-semibold text-white truncate block">{ph.title}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Blog posts block (col span 5) */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h3 className="text-xl md:text-2xl font-bold flex items-center gap-2 text-slate-900">
                <span>📰</span> ViajaSeguroLV Blog
              </h3>
              <p className="text-xs text-slate-500 mt-1">Consejos, noticias de pasaportes y guías útiles redactadas por expertos.</p>
            </div>

            <div className="space-y-4">
              {BLOG_POSTS.map((post, idx) => (
                <a
                  key={idx}
                  href="#blog"
                  onClick={(e) => {
                    e.preventDefault();
                    alert(`Abriendo entrada: "${post.title}" (simulado)`);
                  }}
                  className="flex gap-3 bg-white p-3 rounded-2xl border border-slate-200/60 hover:border-blue-300 shadow-sm transition block text-left group"
                >
                  <img src={post.image} alt={post.title} referrerPolicy="no-referrer" className="w-16 h-16 object-cover rounded-xl shrink-0 bg-slate-100 border" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between text-[9px] font-bold uppercase text-blue-500">
                      <span>{post.category}</span>
                      <span className="text-slate-400 font-normal">{post.readTime}</span>
                    </div>
                    <h4 className="text-xs font-bold text-slate-900 truncate group-hover:text-blue-700 transition mt-1">{post.title}</h4>
                    <p className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">{post.excerpt}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 12. REVIEWS SECTION WITH DYNAMIC FILTER AND WRITING FORM (resenasDinamicas) */}
      <section id="resenas" className="py-12 md:py-16 bg-[#001F5B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Form and info Left (col span 5) */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="inline-flex items-center gap-1 bg-blue-900 text-[#8EC5FF] font-bold text-[10px] px-3 py-1 rounded-full uppercase tracking-wider border border-blue-800">
                <span>📝</span> {t("navResenas")}
              </div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight mt-2.5">
                {t("reviewsTitle")}
              </h2>
              <p className="text-xs text-blue-200 mt-1 font-light leading-relaxed">
                {t("reviewsSub")}
              </p>
            </div>

            {/* Quick rating summary */}
            <div className="bg-blue-950/40 border border-blue-900 p-4 rounded-2xl flex items-center gap-4">
              <div className="text-center shrink-0">
                <span className="text-4xl font-black text-amber-400 block leading-none">4.9</span>
                <span className="text-[9px] uppercase tracking-wide text-blue-300 font-semibold block mt-1.5">Promedio General</span>
              </div>
              <div className="flex-1 text-xs text-blue-200 space-y-1">
                <div className="flex items-center gap-1.5">
                  <span className="w-10">5 estrellas</span>
                  <div className="flex-1 h-1.5 bg-blue-900 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-400 rounded-full" style={{ width: "90%" }} />
                  </div>
                  <span className="text-[10px] text-slate-400 font-semibold">90%</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-10">4 estrellas</span>
                  <div className="flex-1 h-1.5 bg-blue-900 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-400 rounded-full" style={{ width: "10%" }} />
                  </div>
                  <span className="text-[10px] text-slate-400 font-semibold">10%</span>
                </div>
              </div>
            </div>

            {/* Submit form */}
            <form onSubmit={handleAddReview} className="bg-slate-950/80 p-5 rounded-2xl border border-slate-800 text-xs space-y-4 shadow-lg text-slate-200">
              <h3 className="font-bold text-white text-sm flex items-center gap-1">
                <span>💬</span> {t("addReview")}
              </h3>
              
              <div>
                <label className="block text-slate-400 font-bold uppercase tracking-wider text-[9px] mb-1">{t("reviewName")}</label>
                <input
                  type="text"
                  required
                  value={newReviewName}
                  onChange={(e) => setNewReviewName(e.target.value)}
                  placeholder="Ej: Britney"
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-bold uppercase tracking-wider text-[9px] mb-1">Calificación (1 a 5)</label>
                <div className="flex items-center gap-1 text-base">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setNewReviewRating(num)}
                      className="text-amber-400 hover:scale-110 transition"
                    >
                      <Star className={`w-5 h-5 ${num <= newReviewRating ? "fill-current" : ""}`} />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-bold uppercase tracking-wider text-[9px] mb-1">{t("reviewComment")}</label>
                <textarea
                  required
                  rows={3}
                  value={newReviewComment}
                  onChange={(e) => setNewReviewComment(e.target.value)}
                  placeholder="Excelente organización..."
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs focus:ring-blue-500"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#005ED9] to-[#003B8E] hover:from-[#003B8E] hover:to-[#005ED9] text-white font-bold py-2 px-4 rounded-xl transition shadow"
              >
                {t("reviewSubmit")}
              </button>
            </form>
          </div>

          {/* Review items and interactive filters Right (col span 7) */}
          <div className="lg:col-span-7 space-y-5">
            {/* Filter buttons */}
            <div className="flex items-center justify-between border-b border-blue-900 pb-3 mb-2 text-xs">
              <span className="text-blue-300 font-semibold flex items-center gap-1.5">
                <Filter className="w-3.5 h-3.5" /> Filtrar opiniones:
              </span>
              <div className="flex gap-1">
                {[0, 5, 4].map((f) => (
                  <button
                    key={f}
                    onClick={() => setReviewFilter(f)}
                    className={`py-1 px-2.5 rounded-full text-[10px] font-bold ${
                      reviewFilter === f ? "bg-amber-400 text-slate-950 shadow" : "bg-blue-950/60 text-blue-200 hover:bg-blue-900"
                    }`}
                  >
                    {f === 0 ? "Todas" : `${f}★`}
                  </button>
                ))}
              </div>
            </div>

            {/* List */}
            <div className="space-y-3.5 max-h-[480px] overflow-y-auto pr-1">
              {testimonials
                .filter((t) => reviewFilter === 0 || t.rating === reviewFilter)
                .map((tes, idx) => (
                  <div
                    key={idx}
                    className="bg-blue-950/30 border border-blue-900/40 rounded-2xl p-4 text-xs space-y-2.5 relative shadow-sm animate-fade-in"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-white uppercase text-xs tracking-wide">{tes.name}</h4>
                        <span className="text-[9px] text-blue-400 font-semibold">{tes.date}</span>
                      </div>
                      <div className="flex items-center gap-0.5 text-amber-400">
                        {Array.from({ length: tes.rating }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                    </div>
                    <p className="text-blue-100 font-light leading-relaxed select-none">{tes.comment}</p>
                  </div>
                ))}
            </div>
          </div>

        </div>
      </section>

      {/* 13. FAQ ACCORDION (faq) */}
      <section id="faq" className="py-12 md:py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 bg-blue-50 text-[#003B8E] font-bold text-[11px] px-3.5 py-1 rounded-full uppercase tracking-widest border border-blue-100">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{t("navFaq")}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            {t("faqTitle")}
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm font-light">
            {t("faqSub")}
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((f, idx) => {
            const [isFaqOpen, setIsFaqOpen] = useState(idx === 0);
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden transition"
              >
                <button
                  type="button"
                  onClick={() => setIsFaqOpen(!isFaqOpen)}
                  className="w-full text-left px-5 py-4 font-bold text-slate-800 text-sm flex justify-between items-center hover:bg-slate-50 transition"
                >
                  <span>{f.question}</span>
                  <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform ${isFaqOpen ? "rotate-180" : ""}`} />
                </button>
                {isFaqOpen && (
                  <div className="px-5 pb-4 text-xs text-slate-600 leading-relaxed font-light border-t border-slate-100 pt-3 animate-fade-in">
                    {f.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 14. NEWSLETTER FORM (newsletter) */}
      <section className="py-12 md:py-16 bg-gradient-to-br from-[#003B8E] to-[#001F5B] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mx-auto text-2xl shadow border border-white/10">
            ✉️
          </div>
          
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">{t("newsletterTitle")}</h2>
            <p className="text-xs sm:text-sm text-blue-200 max-w-md mx-auto leading-relaxed">{t("newsletterSub")}</p>
          </div>

          <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-2 relative">
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Ingresa tu correo aquí..."
              className="flex-1 bg-slate-950/40 border border-white/20 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#8EC5FF] w-full"
            />
            <button
              type="submit"
              className="bg-white hover:bg-[#8EC5FF] text-[#003B8E] font-bold text-xs py-2.5 px-6 rounded-xl transition shadow duration-200 flex items-center justify-center gap-1.5 shrink-0"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{t("newsletterBtn")}</span>
            </button>
          </form>

          {isNewsletterSubscribed && (
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 p-2.5 rounded-xl text-xs text-emerald-400 animate-pulse mt-4">
              <CheckCircle className="w-4.5 h-4.5" />
              <span>¡Te has suscrito correctamente! Recibirás promociones pronto en tu buzón.</span>
            </div>
          )}
        </div>
      </section>

      {/* 15. CONTACT AND ADDRESS (contact) */}
      <section id="contacto" className="py-12 md:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Contact Details Left */}
          <div className="lg:col-span-5 space-y-6 text-slate-800">
            <div>
              <div className="inline-flex items-center gap-1.5 bg-blue-50 text-[#003B8E] font-bold text-[10px] px-3.5 py-1 rounded-full uppercase tracking-widest border border-blue-100">
                <Phone className="w-3.5 h-3.5" />
                <span>Contacto Directo</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-3">
                {t("contactTitle")}
              </h2>
              <p className="text-xs text-slate-500 font-light mt-1.5">
                {t("contactSub")}
              </p>
            </div>

            <div className="space-y-4 text-xs font-medium">
              <div className="flex gap-3 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                <span className="text-2xl shrink-0">📍</span>
                <div>
                  <h4 className="font-bold text-slate-950">Oficina Principal</h4>
                  <p className="text-slate-500 mt-0.5">Cra 95A #138-65, Bogotá, Colombia</p>
                </div>
              </div>

              <div className="flex gap-3 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                <span className="text-2xl shrink-0">📲</span>
                <div>
                  <h4 className="font-bold text-slate-950">Atención WhatsApp Directa</h4>
                  <p className="text-slate-500 mt-0.5">+57 323 237 6999</p>
                  <a
                    href="https://wa.me/573232376999"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline font-bold flex items-center gap-1 text-[11px] mt-1"
                  >
                    Abrir en chat de WhatsApp <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="flex gap-3 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                <span className="text-2xl shrink-0">✉️</span>
                <div>
                  <h4 className="font-bold text-slate-950">Soporte por Correo</h4>
                  <p className="text-slate-500 mt-0.5">contacto@viajasegurolv.com</p>
                </div>
              </div>

              <div className="flex gap-3 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                <span className="text-2xl shrink-0">🕒</span>
                <div>
                  <h4 className="font-bold text-slate-950">Horarios de Operación</h4>
                  <p className="text-slate-500 mt-0.5">Lunes a Sábado 8:00 AM - 6:00 PM (Hora Colombia)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive contact message form Right */}
          <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-blue-100/60 shadow-xl text-slate-800 space-y-4">
            <h3 className="text-lg font-bold text-slate-950 flex items-center gap-1.5">
              <span>✉️</span> Envíanos un Mensaje
            </h3>
            <p className="text-xs text-slate-400 leading-normal">Resolveremos tus inquietudes de cupos, escalas o pasaportes en menos de 1 hora laboral.</p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Mensaje enviado con éxito. Te responderemos al correo proporcionado en minutos.");
                (e.target as HTMLFormElement).reset();
              }}
              className="space-y-4 text-xs font-semibold"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-500 uppercase tracking-wider text-[9px] mb-1.5">Nombre Completo</label>
                  <input required type="text" placeholder="Tu nombre" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs focus:ring-[#005ED9]" />
                </div>
                <div>
                  <label className="block text-slate-500 uppercase tracking-wider text-[9px] mb-1.5">Correo Electrónico</label>
                  <input required type="email" placeholder="correo@ejemplo.com" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs focus:ring-[#005ED9]" />
                </div>
              </div>

              <div>
                <label className="block text-slate-500 uppercase tracking-wider text-[9px] mb-1.5">Asunto de Consulta</label>
                <select required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs focus:ring-[#005ED9] font-medium">
                  <option value="cotizar">Cotización de Viaje a Medida</option>
                  <option value="soporte">Soporte sobre Boleto Comprado</option>
                  <option value="requisitos">Requisitos de Visa y Vacunas</option>
                  <option value="otros">Otras Consultas</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-500 uppercase tracking-wider text-[9px] mb-1.5">Mensaje o Detalles del Itinerario</label>
                <textarea required rows={4} placeholder="Escribe aquí tu consulta..." className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs focus:ring-[#005ED9]" />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#003B8E] to-[#005ED9] hover:from-[#005ED9] hover:to-[#003B8E] text-white font-bold py-3 px-4 rounded-xl shadow-lg transition duration-200 flex items-center justify-center gap-1.5"
              >
                <Send className="w-4 h-4" />
                <span>Enviar Mensaje de Consulta</span>
              </button>
            </form>
          </div>

        </div>
      </section>

      {/* 16. FOOTER */}
      <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Logo brand (col span 5) */}
          <div className="md:col-span-5 space-y-4 text-left">
            <div className="flex items-center gap-2">
              <span className="text-3xl">🌎✈️</span>
              <span className="font-extrabold text-white text-lg tracking-tight">ViajaSeguroLV</span>
            </div>
            <p className="max-w-xs leading-relaxed font-light">{t("tagline")}</p>
            <div className="flex gap-3 pt-2">
              <a href="https://facebook.com/viajasegurolv" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-[#003B8E] hover:text-white transition shadow-sm">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://instagram.com/viajasegurolv" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-[#003B8E] hover:text-white transition shadow-sm">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://tiktok.com/@viajasegurolv" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-[#003B8E] hover:text-white transition shadow-sm font-bold text-[10px]">
                T
              </a>
            </div>
          </div>

          {/* Quick navigations (col span 4) */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-bold text-white uppercase tracking-wider text-[10px]">Navegación Rápida</h4>
            <div className="grid grid-cols-2 gap-2 text-slate-500 font-light">
              <a href="#inicio" className="hover:text-white transition">Inicio</a>
              <a href="#destinos" className="hover:text-white transition">Destinos</a>
              <a href="#paquetes" className="hover:text-white transition">Paquetes</a>
              <a href="#promociones" className="hover:text-white transition">Promociones</a>
              <a href="#resenas" className="hover:text-white transition">Reseñas</a>
              <a href="#galeria" className="hover:text-white transition">Galería</a>
              <a href="#faq" className="hover:text-white transition">Preguntas Frecuentes</a>
              <a href="#contacto" className="hover:text-white transition">Contacto</a>
            </div>
          </div>

          {/* Contact (col span 3) */}
          <div className="md:col-span-3 space-y-3 font-light text-slate-500">
            <h4 className="font-bold text-white uppercase tracking-wider text-[10px]">Sede Colombia</h4>
            <p>Cra 95A #138-65</p>
            <p>contacto@viajasegurolv.com</p>
            <p className="font-bold text-slate-400">WhatsApp: +57 3232376999</p>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-900 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-light text-slate-600">
          <p>© 2026 ViajaSeguroLV. Todos los derechos reservados.</p>
          <div className="flex gap-4">
            <a href="#terminos" className="hover:underline">Términos y Condiciones</a>
            <a href="#privacidad" className="hover:underline">Políticas de Privacidad</a>
          </div>
        </div>
      </footer>

      {/* 17. FLOATING AI CHATBOT (chatbotIA requested) */}
      <AIChatbot t={t} />

      {/* 18. MULTI-STEP BOOKING WIZARD MODAL POPUP (reservasOnline requested with credit card and virtual payments) */}
      {isBookingOpen && (
        <BookingWizard
          destinations={DESTINATIONS}
          initialDestinationId={wizardDestId}
          initialCalculatedPrice={wizardPrice}
          initialDetails={wizardDetails}
          onClose={() => setIsBookingOpen(false)}
          t={t}
        />
      )}

    </div>
  );
}
