// MOBILE MENU

const cartStorageKey = "glamoraCart";
const menuIcon = document.getElementById("menu");
const navLinks = document.getElementById("navLinks");

function setMenuOpen(isOpen) {
    if (!menuIcon || !navLinks) return;
    navLinks.classList.toggle("active", isOpen);
    menuIcon.classList.toggle("fa-bars", !isOpen);
    menuIcon.classList.toggle("fa-xmark", isOpen);
    menuIcon.setAttribute("aria-expanded", String(isOpen));
}

if (menuIcon && navLinks) {
    menuIcon.setAttribute("role", "button");
    menuIcon.setAttribute("tabindex", "0");
    menuIcon.setAttribute("aria-controls", "navLinks");
    menuIcon.setAttribute("aria-expanded", "false");
    menuIcon.addEventListener("click", () => {
        setMenuOpen(!navLinks.classList.contains("active"));
    });
    menuIcon.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setMenuOpen(!navLinks.classList.contains("active"));
        }
    });
}


// LANGUAGE

const translations = {
    en: {
        tag: "Makeup Store", home: "Home", categories: "Categories", shop: "Shop",
        products: "Products", faq: "FAQ", menuLabel: "Toggle navigation menu",
        about: "About", contact: "Contact", subtitle: "BEAUTY, YOUR WAY",
        discover: "Discover Your", beauty: "Natural Beauty",
        description: "Premium makeup products for every occasion.",
        shopNow: "Shop Now", categoryTitle: "Shop by Category",
        featuredProducts: "Featured Products",
        categoryDesc: "Find your favorite makeup category", lipsticks: "Lipsticks",
        foundations: "Foundations", eyeshadow: "Eyeshadow", brushes: "Brushes",
        skincare: "Skincare", faceMakeup: "Face Makeup",
        footerDesc: "Enhance your beauty with the best makeup products.",
        quickLinks: "Quick Links", customerCare: "Customer Care",
        shipping: "Shipping Info", returns: "Returns & Exchanges",
        privacy: "Privacy Policy", terms: "Terms & Conditions", support: "Support",
        newsletter: "Newsletter",
        newsletterDesc: "Subscribe to our newsletter for exclusive offers!",
        emailPlaceholder: "Your email address", subscribe: "Subscribe",
        copyright: "© 2025 Glamora. All rights reserved.",
        collection: "GLAMORA COLLECTION", shopTitle: "Shop Makeup",
        shopIntro: "Discover your favorite beauty essentials.",
        lipstickProduct: "Velvet Lipstick", foundationProduct: "Silky Foundation",
        eyeshadowProduct: "Glow Eyeshadow", brushesProduct: "Luxury Brush Set",
        yslPalette: "Yves Saint Laurent Couture Mini Clutch Eyeshadow Palette",
        yslMakeMeBlush: "YVES SAINT LAURENT Women's Make Me Blush",
        yslLipstick: "Yves Saint Laurent Lipstick",
        productPageTitle: "Product details", productDetailsHeading: "About this product",
        productNotFound: "We couldn't find that product. Browse the shop to see available items.",
        lipstickDetails: "A classic velvet lipstick with rich color for polished everyday or evening looks.",
        foundationDetails: "A smooth foundation made to even the look of skin with a comfortable finish.",
        eyeshadowDetails: "A versatile eyeshadow palette for soft definition or more dramatic looks.",
        brushesDetails: "A makeup brush set designed for blending and precise application.",
        yslPaletteDetails: "A compact eyeshadow palette featuring coordinated shades for creating polished eye looks.",
        yslMakeMeBlushDetails: "A silky pressed blush that adds a soft wash of color to the cheeks.",
        yslLipstickDetails: "A statement lipstick with vibrant color and a comfortable finish.",
        addToCart: "Add to Cart", buyNow: "Checkout", ourStory: "OUR STORY",
        searchPlaceholder: "Search products...", noResults: "No products found. Try another search.",
        aboutTitle: "About Glamora", aboutIntro: "Beauty products made for every occasion.",
        aboutHeading: "Beauty, Your Way",
        aboutText1: "Glamora is a modern makeup store offering carefully selected products that help you express your natural beauty with confidence.",
        aboutText2: "From everyday essentials to glamorous looks, our collection brings together quality, comfort, and an elegant experience.",
        exploreShop: "Explore the Shop", contactEyebrow: "WE ARE HERE TO HELP",
        contactTitle: "Contact Us",
        contactIntro: "Send us a message and our team will reply soon.",
        getInTouch: "Get in Touch", namePlaceholder: "Your name",
        subjectPlaceholder: "Subject", messagePlaceholder: "Your message",
        sendMessage: "Send Message", checkoutEyebrow: "SECURE CHECKOUT",
        checkoutTitle: "Complete Your Order", orderSummary: "Order summary",
        subtotal: "Subtotal", delivery: "Delivery", total: "Total",
        shippingDetails: "Shipping details", addressPlaceholder: "Delivery address",
        cityPlaceholder: "City", paymentMethod: "Payment method",
        cashOnDelivery: "Cash on delivery", placeOrder: "Place order",
        emptyCheckout: "No product selected. Return to the shop to choose a product.",
        orderThanks: "Thank you! Your order has been received.",
        contactThanks: "Thank you for contacting Glamora! We will reply soon.",
        subscribeThanks: "Thank you for subscribing!",
        accountTitle: "My Account", accountEyebrow: "YOUR GLAMORA PROFILE",
        accountSignIn: "Sign in", accountSignInDescription: "Open a profile already saved in this browser using its email address.",
        accountCreate: "Create a profile", accountName: "Full name", accountEmail: "Email address",
        accountNamePlaceholder: "Full name", accountEmailPlaceholder: "Email address",
        accountSignInButton: "Sign in", accountCreateButton: "Create profile",
        accountProfileTitle: "Your information", accountSaveProfile: "Save information",
        accountLogout: "Sign out", accountAddressTitle: "Favorite addresses",
        accountAddAddress: "Add address", accountOrdersTitle: "Previous orders",
        accountNoAddresses: "No saved addresses yet.", accountNoOrders: "No previous orders found for this email.",
        accountRemove: "Remove", accountWelcome: "Welcome back!",
        accountNotFound: "No local profile found for this email. Create a profile first.",
        accountAlreadyExists: "A local profile already exists for this email.",
        accountProfileSaved: "Your information has been saved.", accountAddressAdded: "Address saved.",
        cartTitle: "Shopping Cart", cartEyebrow: "YOUR GLAMORA BAG",
        cartEmpty: "Your cart is empty. Browse the shop to find your favorites.",
        continueShopping: "Continue shopping", proceedCheckout: "Proceed to checkout",
        addedToCart: "Added to cart!", decreaseQuantity: "Decrease quantity",
        increaseQuantity: "Increase quantity", removeItem: "Remove item",
        priceEach: "Each",
        faqTitle: "Frequently Asked Questions", faqEyebrow: "HELP & SUPPORT",
        faqIntro: "Quick answers about shopping with Glamora.",
        faqCartQuestion: "How do I add products to my cart?",
        faqCartAnswer: "Choose Add to Cart on a product. The cart badge shows the total number of items.",
        faqEditQuestion: "Can I change quantities or remove items?",
        faqEditAnswer: "Open your cart to increase or decrease quantities, or remove a product before checkout.",
        faqDeliveryQuestion: "How much is delivery?",
        faqDeliveryAnswer: "Delivery is currently $5 per order.",
        faqPaymentQuestion: "Which payment method is available?",
        faqPaymentAnswer: "Cash on delivery is currently available at checkout.",
        faqAccountQuestion: "Where can I see my account and previous orders?",
        faqAccountAnswer: "Open My Account from the user icon. Use the same email address to view the profile and matching order history saved in this browser.",
        faqContactQuestion: "How can I contact Glamora?",
        faqContactAnswer: "Visit the Contact page and send us a message using the contact form."
    },
    fr: {
        tag: "Boutique de maquillage", home: "Accueil", categories: "Catégories",
        shop: "Boutique", products: "Produits", faq: "FAQ",
        menuLabel: "Ouvrir ou fermer le menu de navigation",
        about: "À propos", contact: "Contact",
        subtitle: "LA BEAUTÉ, À VOTRE FAÇON", discover: "Découvrez votre",
        beauty: "Beauté naturelle",
        description: "Des produits de maquillage haut de gamme pour chaque occasion.",
        shopNow: "Acheter", categoryTitle: "Acheter par catégorie",
        featuredProducts: "Produits à la une",
        categoryDesc: "Trouvez votre catégorie de maquillage préférée",
        lipsticks: "Rouges à lèvres", foundations: "Fonds de teint",
        eyeshadow: "Fards à paupières", brushes: "Pinceaux",
        skincare: "Soins de la peau", faceMakeup: "Maquillage du teint",
        footerDesc: "Sublimez votre beauté avec les meilleurs produits de maquillage.",
        quickLinks: "Liens rapides", customerCare: "Service client",
        shipping: "Informations de livraison", returns: "Retours et échanges",
        privacy: "Politique de confidentialité", terms: "Conditions générales",
        support: "Assistance", newsletter: "Newsletter",
        newsletterDesc: "Inscrivez-vous à notre newsletter pour profiter d'offres exclusives !",
        emailPlaceholder: "Votre adresse e-mail", subscribe: "S'inscrire",
        copyright: "© 2025 Glamora. Tous droits réservés.",
        collection: "COLLECTION GLAMORA", shopTitle: "Boutique maquillage",
        shopIntro: "Découvrez vos essentiels beauté préférés.",
        lipstickProduct: "Rouge à lèvres velours", foundationProduct: "Fond de teint soyeux",
        eyeshadowProduct: "Palette éclat", brushesProduct: "Set de pinceaux de luxe",
        yslPalette: "Palette de fards à paupières Yves Saint Laurent Couture Mini Clutch",
        yslMakeMeBlush: "Blush YVES SAINT LAURENT Make Me Blush pour femme",
        yslLipstick: "Rouge à lèvres Yves Saint Laurent",
        productPageTitle: "Détails du produit", productDetailsHeading: "À propos de ce produit",
        productNotFound: "Ce produit est introuvable. Parcourez la boutique pour découvrir les articles disponibles.",
        lipstickDetails: "Un rouge à lèvres velours classique aux couleurs intenses, pour un look soigné au quotidien ou en soirée.",
        foundationDetails: "Un fond de teint lisse qui unifie l'apparence du teint tout en restant confortable.",
        eyeshadowDetails: "Une palette polyvalente pour un regard subtilement défini ou plus intense.",
        brushesDetails: "Un ensemble de pinceaux conçu pour estomper et appliquer le maquillage avec précision.",
        yslPaletteDetails: "Une palette compacte aux teintes harmonisées pour créer des maquillages élégants.",
        yslMakeMeBlushDetails: "Un blush soyeux qui dépose une touche de couleur douce sur les joues.",
        yslLipstickDetails: "Un rouge à lèvres remarquable, à la couleur vibrante et au fini confortable.",
        addToCart: "Ajouter au panier", buyNow: "Commander",
        searchPlaceholder: "Rechercher des produits...", noResults: "Aucun produit trouvé. Essayez une autre recherche.",
        ourStory: "NOTRE HISTOIRE",
        aboutTitle: "À propos de Glamora",
        aboutIntro: "Des produits de beauté pour chaque occasion.",
        aboutHeading: "La beauté, à votre façon",
        aboutText1: "Glamora est une boutique de maquillage moderne qui propose une sélection soignée de produits pour révéler votre beauté naturelle en toute confiance.",
        aboutText2: "Des essentiels du quotidien aux looks glamour, notre collection allie qualité, confort et élégance.",
        exploreShop: "Découvrir la boutique", contactEyebrow: "NOUS SOMMES À VOTRE ÉCOUTE",
        contactTitle: "Contactez-nous",
        contactIntro: "Envoyez-nous un message, notre équipe vous répondra bientôt.",
        getInTouch: "Nous contacter", namePlaceholder: "Votre nom",
        subjectPlaceholder: "Sujet", messagePlaceholder: "Votre message",
        sendMessage: "Envoyer le message", checkoutEyebrow: "PAIEMENT SÉCURISÉ",
        checkoutTitle: "Finaliser votre commande", orderSummary: "Récapitulatif",
        subtotal: "Sous-total", delivery: "Livraison", total: "Total",
        shippingDetails: "Adresse de livraison",
        addressPlaceholder: "Adresse de livraison", cityPlaceholder: "Ville",
        paymentMethod: "Mode de paiement", cashOnDelivery: "Paiement à la livraison",
        placeOrder: "Confirmer la commande",
        emptyCheckout: "Aucun produit sélectionné. Retournez à la boutique pour choisir un produit.",
        orderThanks: "Merci ! Votre commande a bien été reçue.",
        contactThanks: "Merci d'avoir contacté Glamora ! Nous vous répondrons bientôt.",
        subscribeThanks: "Merci pour votre inscription !",
        accountTitle: "Mon compte", accountEyebrow: "VOTRE PROFIL GLAMORA",
        accountSignIn: "Se connecter", accountSignInDescription: "Ouvrez un profil déjà enregistré dans ce navigateur avec son adresse e-mail.",
        accountCreate: "Créer un profil", accountName: "Nom complet", accountEmail: "Adresse e-mail",
        accountNamePlaceholder: "Nom complet", accountEmailPlaceholder: "Adresse e-mail",
        accountSignInButton: "Se connecter", accountCreateButton: "Créer un profil",
        accountProfileTitle: "Vos informations", accountSaveProfile: "Enregistrer les informations",
        accountLogout: "Se déconnecter", accountAddressTitle: "Adresses favorites",
        accountAddAddress: "Ajouter une adresse", accountOrdersTitle: "Commandes précédentes",
        accountNoAddresses: "Aucune adresse enregistrée.", accountNoOrders: "Aucune commande trouvée pour cette adresse e-mail.",
        accountRemove: "Supprimer", accountWelcome: "Bon retour !",
        accountNotFound: "Aucun profil local trouvé pour cette adresse e-mail. Créez d'abord un profil.",
        accountAlreadyExists: "Un profil local existe déjà pour cette adresse e-mail.",
        accountProfileSaved: "Vos informations ont été enregistrées.", accountAddressAdded: "Adresse enregistrée.",
        cartTitle: "Panier", cartEyebrow: "VOTRE PANIER GLAMORA",
        cartEmpty: "Votre panier est vide. Parcourez la boutique pour découvrir vos favoris.",
        continueShopping: "Continuer vos achats", proceedCheckout: "Passer à la commande",
        addedToCart: "Ajouté au panier !", decreaseQuantity: "Diminuer la quantité",
        increaseQuantity: "Augmenter la quantité", removeItem: "Supprimer l'article",
        priceEach: "L'unité",
        faqTitle: "Questions fréquentes", faqEyebrow: "AIDE ET ASSISTANCE",
        faqIntro: "Des réponses rapides à vos questions sur la boutique Glamora.",
        faqCartQuestion: "Comment ajouter des produits à mon panier ?",
        faqCartAnswer: "Choisissez Ajouter au panier sur un produit. Le badge du panier indique le nombre total d'articles.",
        faqEditQuestion: "Puis-je modifier les quantités ou supprimer des articles ?",
        faqEditAnswer: "Ouvrez votre panier pour augmenter ou diminuer les quantités, ou supprimer un produit avant de commander.",
        faqDeliveryQuestion: "Combien coûte la livraison ?",
        faqDeliveryAnswer: "La livraison coûte actuellement 5 $ par commande.",
        faqPaymentQuestion: "Quel moyen de paiement est disponible ?",
        faqPaymentAnswer: "Le paiement à la livraison est actuellement proposé lors de la commande.",
        faqAccountQuestion: "Où consulter mon compte et mes commandes précédentes ?",
        faqAccountAnswer: "Ouvrez Mon compte depuis l'icône utilisateur. Utilisez la même adresse e-mail pour consulter le profil et l'historique correspondant enregistré dans ce navigateur.",
        faqContactQuestion: "Comment contacter Glamora ?",
        faqContactAnswer: "Rendez-vous sur la page Contact et envoyez-nous un message via le formulaire."
    },
    ar: {
        tag: "متجر المكياج", home: "الرئيسية", categories: "الفئات", shop: "تسوق",
        products: "المنتجات", faq: "الأسئلة الشائعة",
        menuLabel: "فتح أو إغلاق قائمة التنقل",
        about: "من نحن", contact: "اتصل بنا", subtitle: "الجمال بأسلوبك",
        discover: "اكتشفي", beauty: "جمالك الطبيعي",
        description: "مستحضرات مكياج فاخرة تناسب كل المناسبات.",
        shopNow: "تسوقي الآن", categoryTitle: "تسوقي حسب الفئة",
        featuredProducts: "منتجات مميزة",
        categoryDesc: "اكتشفي فئة المكياج المفضلة لديك", lipsticks: "أحمر الشفاه",
        foundations: "كريم الأساس", eyeshadow: "ظلال العيون", brushes: "فرش المكياج",
        skincare: "العناية بالبشرة", faceMakeup: "مكياج الوجه",
        footerDesc: "أبرزي جمالكِ مع أفضل منتجات المكياج.",
        quickLinks: "روابط سريعة", customerCare: "خدمة العملاء",
        shipping: "معلومات الشحن", returns: "الإرجاع والاستبدال",
        privacy: "سياسة الخصوصية", terms: "الشروط والأحكام", support: "الدعم",
        newsletter: "النشرة البريدية",
        newsletterDesc: "اشتركي في نشرتنا البريدية لتحصلي على عروض حصرية!",
        emailPlaceholder: "بريدك الإلكتروني", subscribe: "اشتراك",
        copyright: "© 2025 غلامورا. جميع الحقوق محفوظة.",
        collection: "مجموعة غلامورا", shopTitle: "تسوقي المكياج",
        shopIntro: "اكتشفي مستحضرات الجمال المفضلة لديك.",
        lipstickProduct: "أحمر شفاه مخملي", foundationProduct: "كريم أساس ناعم",
        eyeshadowProduct: "ظلال عيون متألقة", brushesProduct: "مجموعة فرش فاخرة",
        yslPalette: "لوحة ظلال العيون إيف سان لوران كوتور ميني كلتش",
        yslMakeMeBlush: "أحمر خدود إيف سان لوران للنساء Make Me Blush",
        yslLipstick: "أحمر شفاه إيف سان لوران",
        productPageTitle: "تفاصيل المنتج", productDetailsHeading: "عن هذا المنتج",
        productNotFound: "لم نعثر على هذا المنتج. تصفحي المتجر للاطلاع على المنتجات المتاحة.",
        lipstickDetails: "أحمر شفاه مخملي كلاسيكي بلون غني لإطلالة أنيقة في الاستخدام اليومي أو المسائي.",
        foundationDetails: "كريم أساس ناعم يساعد على توحيد مظهر البشرة بتركيبة مريحة.",
        eyeshadowDetails: "لوحة ظلال عيون متعددة الاستخدامات لإطلالة ناعمة أو أكثر جرأة.",
        brushesDetails: "مجموعة فرش مكياج مصممة لدمج المستحضرات وتطبيقها بدقة.",
        yslPaletteDetails: "لوحة ظلال عيون مدمجة بدرجات متناسقة لإطلالات عيون أنيقة.",
        yslMakeMeBlushDetails: "أحمر خدود حريري يمنح الخدين لمسة لونية ناعمة.",
        yslLipstickDetails: "أحمر شفاه بلون حيوي ولمسة مريحة لإطلالة لافتة.",
        addToCart: "أضيفي إلى السلة", buyNow: "أكملي الطلب", ourStory: "قصتنا",
        searchPlaceholder: "ابحثي عن المنتجات...", noResults: "لم يتم العثور على منتجات. جربي البحث بكلمات أخرى.",
        aboutTitle: "عن غلامورا", aboutIntro: "منتجات جمال لكل مناسبة.",
        aboutHeading: "الجمال بأسلوبك",
        aboutText1: "غلامورا متجر مكياج عصري يقدم منتجات مختارة بعناية لتبرزي جمالك الطبيعي بثقة.",
        aboutText2: "من أساسيات الاستخدام اليومي إلى الإطلالات الساحرة، تجمع مجموعتنا بين الجودة والراحة والأناقة.",
        exploreShop: "اكتشفي المتجر", contactEyebrow: "نحن هنا لمساعدتك",
        contactTitle: "تواصلي معنا",
        contactIntro: "أرسلي لنا رسالة وسيرد فريقنا عليك قريباً.",
        getInTouch: "معلومات التواصل", namePlaceholder: "اسمك",
        subjectPlaceholder: "الموضوع", messagePlaceholder: "رسالتك",
        sendMessage: "إرسال الرسالة", checkoutEyebrow: "إتمام الطلب بأمان",
        checkoutTitle: "أكملي طلبك", orderSummary: "ملخص الطلب",
        subtotal: "المجموع الفرعي", delivery: "التوصيل", total: "المجموع",
        shippingDetails: "تفاصيل التوصيل",
        addressPlaceholder: "عنوان التوصيل", cityPlaceholder: "المدينة",
        paymentMethod: "طريقة الدفع", cashOnDelivery: "الدفع عند الاستلام",
        placeOrder: "تأكيد الطلب",
        emptyCheckout: "لم يتم اختيار أي منتج. عودي إلى المتجر لاختيار منتج.",
        orderThanks: "شكراً لكِ! تم استلام طلبك.",
        contactThanks: "شكراً لتواصلك مع غلامورا! سنرد عليك قريباً.",
        subscribeThanks: "شكراً لاشتراكك!",
        accountTitle: "حسابي", accountEyebrow: "ملفك الشخصي في غلامورا",
        accountSignIn: "تسجيل الدخول", accountSignInDescription: "افتحي ملفًا محفوظًا مسبقًا في هذا المتصفح باستخدام بريده الإلكتروني.",
        accountCreate: "إنشاء ملف شخصي", accountName: "الاسم الكامل", accountEmail: "البريد الإلكتروني",
        accountNamePlaceholder: "الاسم الكامل", accountEmailPlaceholder: "البريد الإلكتروني",
        accountSignInButton: "تسجيل الدخول", accountCreateButton: "إنشاء ملف شخصي",
        accountProfileTitle: "معلوماتك", accountSaveProfile: "حفظ المعلومات",
        accountLogout: "تسجيل الخروج", accountAddressTitle: "العناوين المفضلة",
        accountAddAddress: "إضافة عنوان", accountOrdersTitle: "الطلبات السابقة",
        accountNoAddresses: "لا توجد عناوين محفوظة بعد.", accountNoOrders: "لا توجد طلبات سابقة لهذا البريد الإلكتروني.",
        accountRemove: "إزالة", accountWelcome: "مرحبًا بعودتك!",
        accountNotFound: "لم يتم العثور على ملف محلي لهذا البريد الإلكتروني. أنشئي ملفًا أولًا.",
        accountAlreadyExists: "يوجد ملف محلي مسجل بهذا البريد الإلكتروني.",
        accountProfileSaved: "تم حفظ معلوماتك.", accountAddressAdded: "تم حفظ العنوان.",
        cartTitle: "سلة التسوق", cartEyebrow: "سلتك من غلامورا",
        cartEmpty: "سلتك فارغة. تصفحي المتجر لاكتشاف منتجاتك المفضلة.",
        continueShopping: "متابعة التسوق", proceedCheckout: "المتابعة إلى الدفع",
        addedToCart: "أُضيف إلى السلة!", decreaseQuantity: "تقليل الكمية",
        increaseQuantity: "زيادة الكمية", removeItem: "حذف المنتج",
        priceEach: "سعر القطعة",
        faqTitle: "الأسئلة الشائعة", faqEyebrow: "المساعدة والدعم",
        faqIntro: "إجابات سريعة عن التسوق من غلامورا.",
        faqCartQuestion: "كيف أضيف المنتجات إلى سلتي؟",
        faqCartAnswer: "اختاري «أضيفي إلى السلة» على المنتج. يعرض الرقم بجانب السلة إجمالي عدد القطع.",
        faqEditQuestion: "هل يمكنني تعديل الكميات أو حذف المنتجات؟",
        faqEditAnswer: "افتحي السلة لزيادة الكمية أو تقليلها أو حذف المنتج قبل إتمام الطلب.",
        faqDeliveryQuestion: "كم تبلغ تكلفة التوصيل؟",
        faqDeliveryAnswer: "تكلفة التوصيل الحالية 5 دولارات لكل طلب.",
        faqPaymentQuestion: "ما طريقة الدفع المتاحة؟",
        faqPaymentAnswer: "يتوفر حاليًا الدفع عند الاستلام عند إتمام الطلب.",
        faqAccountQuestion: "أين أجد حسابي وطلباتي السابقة؟",
        faqAccountAnswer: "افتحي «حسابي» من أيقونة المستخدم. استخدمي البريد الإلكتروني نفسه لعرض الملف وسجل الطلبات المرتبط به والمحفوظ في هذا المتصفح.",
        faqContactQuestion: "كيف أتواصل مع غلامورا؟",
        faqContactAnswer: "انتقلي إلى صفحة «اتصل بنا» وأرسلي رسالة عبر نموذج التواصل."
    }
};

const languageSelect = document.getElementById("language");
const productSearch = document.getElementById("productSearch");
const heroSlides = document.querySelectorAll(".hero-slide");
const productDetailsCatalog = {
    lipstickProduct: {
        titleKey: "lipstickProduct", detailsKey: "lipstickDetails", price: 18,
        images: ["https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600"]
    },
    foundationProduct: {
        titleKey: "foundationProduct", detailsKey: "foundationDetails", price: 24,
        images: ["https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600"]
    },
    eyeshadowProduct: {
        titleKey: "eyeshadowProduct", detailsKey: "eyeshadowDetails", price: 22,
        images: ["https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600"]
    },
    brushesProduct: {
        titleKey: "brushesProduct", detailsKey: "brushesDetails", price: 30,
        images: ["https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600"]
    },
    yslPalette: {
        titleKey: "yslPalette", detailsKey: "yslPaletteDetails", price: 24,
        images: [
            "images/ysl-couture-720-1.jfif", "images/ysl-couture-720-2.jfif",
            "images/ysl-couture-720-3.jfif", "images/ysl-couture-720-4.jfif",
            "images/ysl-couture-720-5.jfif", "images/ysl-couture-720-6.jfif",
            "images/ysl-couture-720-7.jpg"
        ]
    },
    yslMakeMeBlush: {
        titleKey: "yslMakeMeBlush", detailsKey: "yslMakeMeBlushDetails", price: 22,
        images: [
            "images/ysl-make-me-blush-1.jfif", "images/ysl-make-me-blush-2.jfif",
            "images/ysl-make-me-blush-3.jfif", "images/ysl-make-me-blush-4.jfif"
        ]
    },
    yslLipstick: {
        titleKey: "yslLipstick", detailsKey: "yslLipstickDetails", price: 18,
        images: [
            "images/ysl-lipstick-1.jfif", "images/ysl-lipstick-2.jfif",
            "images/ysl-lipstick-3.jfif", "images/ysl-lipstick-4.jfif"
        ]
    }
};

function linkProductCards() {
    document.querySelectorAll(".product-card").forEach(card => {
        const image = card.querySelector("img");
        const title = card.querySelector("h3");
        const addButton = card.querySelector(".add-to-cart");
        if (!image || !title || !addButton || !productDetailsCatalog[addButton.dataset.product]) return;

        const productKey = addButton.dataset.product;
        const href = `product.html?${new URLSearchParams({
            product: productKey,
            image: image.getAttribute("src")
        })}`;

        const imageLink = document.createElement("a");
        imageLink.className = "product-image-link";
        imageLink.href = href;
        imageLink.setAttribute("aria-label", title.textContent);
        if (title.dataset.i18n) imageLink.dataset.i18nAriaLabel = title.dataset.i18n;
        image.replaceWith(imageLink);
        imageLink.append(image);

        const titleLink = document.createElement("a");
        titleLink.className = "product-title-link";
        titleLink.href = href;
        titleLink.textContent = title.textContent;
        if (title.dataset.i18n) {
            titleLink.dataset.i18n = title.dataset.i18n;
            title.removeAttribute("data-i18n");
        }
        title.replaceChildren(titleLink);
    });
}

function renderProductDetail(language) {
    const detail = document.getElementById("productDetail");
    if (!detail) return;

    const dictionary = translations[language] || translations.en;
    const params = new URLSearchParams(window.location.search);
    const productKey = params.get("product");
    const product = Object.prototype.hasOwnProperty.call(productDetailsCatalog, productKey)
        ? productDetailsCatalog[productKey]
        : null;
    const notFound = document.getElementById("productNotFound");

    if (!product) {
        detail.hidden = true;
        notFound.hidden = false;
        return;
    }

    const requestedImage = params.get("image");
    const image = product.images.includes(requestedImage) ? requestedImage : product.images[0];
    const title = dictionary[product.titleKey];
    document.getElementById("productDetailTitle").textContent = title;
    document.getElementById("productDetailImage").src = image;
    document.getElementById("productDetailImage").alt = title;
    document.getElementById("productDetailDescription").textContent = dictionary[product.detailsKey];
    document.getElementById("productDetailPrice").textContent = `$${product.price.toFixed(2)}`;

    const addButton = document.getElementById("productAddToCart");
    addButton.dataset.product = productKey;
    addButton.dataset.price = product.price;
    addButton.dataset.image = image;
    detail.hidden = false;
    notFound.hidden = true;
    document.title = `${title} - Glamora`;
}

linkProductCards();

if (heroSlides.length > 1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let activeHeroSlide = 0;

    window.setInterval(() => {
        heroSlides[activeHeroSlide].classList.remove("is-active");
        activeHeroSlide = (activeHeroSlide + 1) % heroSlides.length;
        heroSlides[activeHeroSlide].classList.add("is-active");
    }, 5000);
}

function setLanguage(language) {
    const selectedLanguage = translations[language] ? language : "en";
    const dictionary = translations[selectedLanguage];

    document.documentElement.lang = selectedLanguage;
    document.documentElement.dir = selectedLanguage === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const translation = dictionary[element.dataset.i18n];
        if (translation) element.textContent = translation;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
        const translation = dictionary[element.dataset.i18nPlaceholder];
        if (translation) element.placeholder = translation;
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach(element => {
        const translation = dictionary[element.dataset.i18nAriaLabel];
        if (translation) element.setAttribute("aria-label", translation);
    });
    document.querySelectorAll(".menu").forEach(element => {
        element.setAttribute("aria-label", dictionary.menuLabel);
    });

    const pageTitleKey = document.body.dataset.title;
    if (pageTitleKey && dictionary[pageTitleKey]) {
        document.title = `${dictionary[pageTitleKey]} - Glamora`;
    }
    renderProductDetail(selectedLanguage);

    if (languageSelect) languageSelect.value = selectedLanguage;
    localStorage.setItem("glamoraLanguage", selectedLanguage);
    renderCheckout(selectedLanguage);
    renderCart(selectedLanguage);
    updateCartCount();
    filterProducts();
}

if (languageSelect) {
    const savedLanguage = localStorage.getItem("glamoraLanguage") || "fr";
    setLanguage(savedLanguage);
    languageSelect.addEventListener("change", () => setLanguage(languageSelect.value));
}


// SHOPPING CART

function getCart() {
    return JSON.parse(localStorage.getItem(cartStorageKey) || "[]");
}

function updateCartCount() {
    const count = getCart().reduce((total, item) => total + Number(item.quantity || 0), 0);
    document.querySelectorAll("[data-cart-count]").forEach(badge => {
        badge.textContent = count;
    });
}

function saveCart(cart) {
    localStorage.setItem(cartStorageKey, JSON.stringify(cart));
    updateCartCount();
    renderCart(document.documentElement.lang);
    renderCheckout(document.documentElement.lang);
}

document.querySelectorAll(".add-to-cart").forEach(button => {
    button.addEventListener("click", () => {
        const cart = getCart();
        const key = button.dataset.product;
        const price = Number(button.dataset.price);
        const item = cart.find(product => product.key === key && Number(product.price) === price);
        if (item) {
            item.quantity = Number(item.quantity || 0) + 1;
        } else {
            const card = button.closest(".product-card");
            const image = card
                ? card.querySelector("img").getAttribute("src")
                : button.dataset.image;
            cart.push({
                key,
                price,
                quantity: 1,
                image
            });
        }
        saveCart(cart);
        button.textContent = translations[document.documentElement.lang].addedToCart;
        window.setTimeout(() => {
            if (button.isConnected) {
                button.textContent = translations[document.documentElement.lang].addToCart;
            }
        }, 1200);
    });
});

function renderCart(language) {
    const cartItems = document.getElementById("cartItems");
    const cartEmpty = document.getElementById("cartEmpty");
    const cartSubtotal = document.getElementById("cartSubtotal");
    const cartTotal = document.getElementById("cartTotal");
    const cartCheckout = document.getElementById("cartCheckout");
    const cartDelivery = document.getElementById("cartDelivery");
    if (!cartItems || !cartSubtotal || !cartTotal) return;

    const cart = getCart();
    const dictionary = translations[language] || translations.en;
    cartItems.replaceChildren();

    if (!cart.length) {
        cartEmpty.hidden = false;
        cartCheckout.hidden = true;
        cartDelivery.hidden = true;
        cartSubtotal.textContent = "$0.00";
        cartTotal.textContent = "$0.00";
        return;
    }

    cartEmpty.hidden = true;
    cartCheckout.hidden = false;
    cartDelivery.hidden = false;
    const subtotal = cart.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0);
    cart.forEach((product, index) => {
        const row = document.createElement("li");
        row.className = "cart-item";
        const image = document.createElement("img");
        image.src = product.image;
        image.alt = dictionary[product.key] || product.key;

        const details = document.createElement("div");
        details.className = "cart-item-info";
        const name = document.createElement("strong");
        name.textContent = dictionary[product.key] || product.key;
        const price = document.createElement("span");
        price.textContent = `${dictionary.priceEach}: $${Number(product.price).toFixed(2)}`;
        const controls = document.createElement("div");
        controls.className = "cart-item-controls";
        const decrease = document.createElement("button");
        decrease.type = "button";
        decrease.dataset.cartAction = "decrease";
        decrease.dataset.cartIndex = index;
        decrease.setAttribute("aria-label", dictionary.decreaseQuantity);
        decrease.textContent = "−";
        const quantity = document.createElement("span");
        quantity.textContent = product.quantity;
        const increase = document.createElement("button");
        increase.type = "button";
        increase.dataset.cartAction = "increase";
        increase.dataset.cartIndex = index;
        increase.setAttribute("aria-label", dictionary.increaseQuantity);
        increase.textContent = "+";
        controls.append(decrease, quantity, increase);
        details.append(name, price, controls);

        const actions = document.createElement("div");
        actions.className = "cart-item-actions";
        const lineTotal = document.createElement("strong");
        lineTotal.textContent = `$${(Number(product.price) * Number(product.quantity)).toFixed(2)}`;
        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "account-text-button";
        remove.dataset.cartAction = "remove";
        remove.dataset.cartIndex = index;
        remove.setAttribute("aria-label", dictionary.removeItem);
        remove.textContent = dictionary.removeItem;
        actions.append(lineTotal, remove);
        row.append(image, details, actions);
        cartItems.append(row);
    });

    cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    cartTotal.textContent = `$${(subtotal + 5).toFixed(2)}`;
}

const cartItemsList = document.getElementById("cartItems");
if (cartItemsList) {
    cartItemsList.addEventListener("click", event => {
        const button = event.target.closest("[data-cart-action]");
        if (!button) return;
        const cart = getCart();
        const index = Number(button.dataset.cartIndex);
        if (!cart[index]) return;

        if (button.dataset.cartAction === "increase") {
            cart[index].quantity = Number(cart[index].quantity || 0) + 1;
        }
        if (button.dataset.cartAction === "decrease") {
            cart[index].quantity = Number(cart[index].quantity) - 1;
            if (cart[index].quantity < 1) cart.splice(index, 1);
        }
        if (button.dataset.cartAction === "remove") cart.splice(index, 1);
        saveCart(cart);
    });
}

if (productSearch) {
    productSearch.addEventListener("input", filterProducts);
}

function filterProducts() {
    if (!productSearch) return;
    const query = productSearch.value.trim().toLocaleLowerCase();
    const cards = document.querySelectorAll(".product-card[data-search]");
    let visibleCount = 0;

    cards.forEach(card => {
        const searchableText = `${card.dataset.search} ${card.querySelector("h3").textContent}`
            .toLocaleLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");
        const normalizedQuery = query.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        const isMatch = searchableText.includes(normalizedQuery);
        card.hidden = !isMatch;
        if (isMatch) visibleCount++;
    });

    const noResults = document.getElementById("searchNoResults");
    if (noResults) noResults.hidden = visibleCount > 0;
}

function renderCheckout(language) {
    const checkoutItems = document.getElementById("checkoutItems");
    const checkoutEmpty = document.getElementById("checkoutEmpty");
    const checkoutSubtotal = document.getElementById("checkoutSubtotal");
    const checkoutTotal = document.getElementById("checkoutTotal");
    const checkoutDelivery = document.getElementById("checkoutDelivery");
    if (!checkoutItems || !checkoutSubtotal || !checkoutTotal) return;

    const order = getCart();
    const dictionary = translations[language];
    checkoutItems.replaceChildren();

    if (!order.length) {
        if (checkoutEmpty) checkoutEmpty.hidden = false;
        if (checkoutDelivery) checkoutDelivery.hidden = true;
        checkoutSubtotal.textContent = "$0.00";
        checkoutTotal.textContent = "$0.00";
        return;
    }

    if (checkoutEmpty) checkoutEmpty.hidden = true;
    if (checkoutDelivery) checkoutDelivery.hidden = false;
    let subtotal = 0;
    order.forEach(item => {
        const price = Number(item.price);
        const itemName = dictionary[item.key] || item.key;
        const quantity = Number(item.quantity || 1);
        subtotal += price * quantity;
        const row = document.createElement("div");
        row.className = "checkout-item";
        const name = document.createElement("span");
        name.textContent = `${itemName} × ${quantity}`;
        const amount = document.createElement("span");
        amount.textContent = `$${(price * quantity).toFixed(2)}`;
        row.append(name, amount);
        checkoutItems.append(row);
    });

    checkoutSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    checkoutTotal.textContent = `$${(subtotal + 5).toFixed(2)}`;
}


// CLOSE MENU WHEN CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        setMenuOpen(false);
    });
});


// NEWSLETTER

const newsletterForm = document.getElementById("newsletterForm");

if (newsletterForm) {
    newsletterForm.addEventListener("submit", function(e) {
        e.preventDefault();
        alert(translations[document.documentElement.lang].subscribeThanks + " 💗");
        newsletterForm.reset();
    });
}


// CONTACT FORM

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(e) {
        e.preventDefault();
        alert(translations[document.documentElement.lang].contactThanks);
        contactForm.reset();
    });
}

const checkoutForm = document.getElementById("checkoutForm");

if (checkoutForm) {
    checkoutForm.addEventListener("submit", function(e) {
        e.preventDefault();
        const order = getCart();
        if (!order.length) return;
        const formData = new FormData(checkoutForm);
        const subtotal = order.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity || 1), 0);
        const orderHistory = JSON.parse(localStorage.getItem("glamoraOrderHistory") || "[]");
        orderHistory.push({
            email: String(formData.get("email")).trim().toLowerCase(),
            items: order,
            total: subtotal + 5,
            placedAt: new Date().toISOString()
        });
        localStorage.setItem("glamoraOrderHistory", JSON.stringify(orderHistory));
        alert(translations[document.documentElement.lang].orderThanks);
        localStorage.removeItem(cartStorageKey);
        checkoutForm.reset();
        updateCartCount();
        renderCart(document.documentElement.lang);
        renderCheckout(document.documentElement.lang);
    });
}


// LOCAL DEMO ACCOUNT

const localAccountsKey = "glamoraLocalAccounts";
const signedInEmailKey = "glamoraSignedInEmail";

function getLocalAccounts() {
    return JSON.parse(localStorage.getItem(localAccountsKey) || "[]");
}

function getSignedInAccount() {
    const email = localStorage.getItem(signedInEmailKey);
    if (!email) return null;
    return getLocalAccounts().find(account => account.email === email) || null;
}

function renderAccount(language) {
    const access = document.getElementById("accountAccess");
    const dashboard = document.getElementById("accountDashboard");
    if (!access || !dashboard) return;

    const account = getSignedInAccount();
    access.hidden = Boolean(account);
    dashboard.hidden = !account;
    if (!account) return;

    document.getElementById("profileName").value = account.name;
    document.getElementById("profileEmail").value = account.email;

    const dictionary = translations[language] || translations.en;
    const addressesList = document.getElementById("accountAddresses");
    addressesList.replaceChildren();
    (account.addresses || []).forEach((address, index) => {
        const item = document.createElement("li");
        const details = document.createElement("span");
        details.textContent = `${address.address}, ${address.city}`;
        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "account-text-button";
        remove.dataset.addressIndex = index;
        remove.textContent = dictionary.accountRemove;
        item.append(details, remove);
        addressesList.append(item);
    });
    if (!(account.addresses || []).length) {
        const empty = document.createElement("li");
        empty.textContent = dictionary.accountNoAddresses;
        addressesList.append(empty);
    }

    const ordersList = document.getElementById("accountOrdersList");
    ordersList.replaceChildren();
    const orders = JSON.parse(localStorage.getItem("glamoraOrderHistory") || "[]")
        .filter(order => order.email === account.email)
        .sort((first, second) => new Date(second.placedAt) - new Date(first.placedAt));
    orders.forEach(order => {
        const item = document.createElement("li");
        const summary = document.createElement("strong");
        summary.textContent = `${new Date(order.placedAt).toLocaleDateString(language)} · $${Number(order.total).toFixed(2)}`;
        const products = document.createElement("span");
        products.textContent = order.items.map(product => {
            const quantity = Number(product.quantity || 1);
            return `${dictionary[product.key] || product.key} × ${quantity} ($${(Number(product.price) * quantity).toFixed(2)})`;
        }).join(", ");
        item.append(summary, products);
        ordersList.append(item);
    });
    if (!orders.length) {
        const empty = document.createElement("li");
        empty.textContent = dictionary.accountNoOrders;
        ordersList.append(empty);
    }
}

const accountMessage = document.getElementById("accountMessage");
const accountLoginForm = document.getElementById("accountLoginForm");
const accountRegisterForm = document.getElementById("accountRegisterForm");
const accountProfileForm = document.getElementById("accountProfileForm");
const accountAddressForm = document.getElementById("accountAddressForm");
const accountAddresses = document.getElementById("accountAddresses");
const accountLogout = document.getElementById("accountLogout");

if (accountLoginForm) {
    accountLoginForm.addEventListener("submit", event => {
        event.preventDefault();
        const email = new FormData(accountLoginForm).get("email").trim().toLowerCase();
        const account = getLocalAccounts().find(profile => profile.email === email);
        if (!account) {
            accountMessage.textContent = translations[document.documentElement.lang].accountNotFound;
            return;
        }
        localStorage.setItem(signedInEmailKey, account.email);
        accountMessage.textContent = translations[document.documentElement.lang].accountWelcome;
        renderAccount(document.documentElement.lang);
    });
}

if (accountRegisterForm) {
    accountRegisterForm.addEventListener("submit", event => {
        event.preventDefault();
        const formData = new FormData(accountRegisterForm);
        const email = formData.get("email").trim().toLowerCase();
        const accounts = getLocalAccounts();
        if (accounts.some(account => account.email === email)) {
            accountMessage.textContent = translations[document.documentElement.lang].accountAlreadyExists;
            return;
        }
        const account = { name: formData.get("name").trim(), email, addresses: [] };
        accounts.push(account);
        localStorage.setItem(localAccountsKey, JSON.stringify(accounts));
        localStorage.setItem(signedInEmailKey, email);
        accountMessage.textContent = translations[document.documentElement.lang].accountWelcome;
        accountRegisterForm.reset();
        renderAccount(document.documentElement.lang);
    });
}

if (accountProfileForm) {
    accountProfileForm.addEventListener("submit", event => {
        event.preventDefault();
        const account = getSignedInAccount();
        if (!account) return;
        const formData = new FormData(accountProfileForm);
        const email = formData.get("email").trim().toLowerCase();
        const accounts = getLocalAccounts();
        if (accounts.some(profile => profile.email === email && profile.email !== account.email)) {
            accountMessage.textContent = translations[document.documentElement.lang].accountAlreadyExists;
            return;
        }
        accounts.forEach(profile => {
            if (profile.email === account.email) {
                profile.name = formData.get("name").trim();
                profile.email = email;
            }
        });
        const orderHistory = JSON.parse(localStorage.getItem("glamoraOrderHistory") || "[]");
        orderHistory.forEach(order => {
            if (order.email === account.email) order.email = email;
        });
        localStorage.setItem(localAccountsKey, JSON.stringify(accounts));
        localStorage.setItem("glamoraOrderHistory", JSON.stringify(orderHistory));
        localStorage.setItem(signedInEmailKey, email);
        accountMessage.textContent = translations[document.documentElement.lang].accountProfileSaved;
        renderAccount(document.documentElement.lang);
    });
}

if (accountAddressForm) {
    accountAddressForm.addEventListener("submit", event => {
        event.preventDefault();
        const account = getSignedInAccount();
        if (!account) return;
        const formData = new FormData(accountAddressForm);
        const accounts = getLocalAccounts();
        const savedAccount = accounts.find(profile => profile.email === account.email);
        if (!savedAccount) return;
        savedAccount.addresses = savedAccount.addresses || [];
        savedAccount.addresses.push({
            address: formData.get("address").trim(),
            city: formData.get("city").trim()
        });
        localStorage.setItem(localAccountsKey, JSON.stringify(accounts));
        accountAddressForm.reset();
        accountMessage.textContent = translations[document.documentElement.lang].accountAddressAdded;
        renderAccount(document.documentElement.lang);
    });
}

if (accountAddresses) {
    accountAddresses.addEventListener("click", event => {
        const remove = event.target.closest("[data-address-index]");
        if (!remove) return;
        const account = getSignedInAccount();
        if (!account) return;
        const accounts = getLocalAccounts();
        const savedAccount = accounts.find(profile => profile.email === account.email);
        if (!savedAccount) return;
        savedAccount.addresses.splice(Number(remove.dataset.addressIndex), 1);
        localStorage.setItem(localAccountsKey, JSON.stringify(accounts));
        renderAccount(document.documentElement.lang);
    });
}

if (accountLogout) {
    accountLogout.addEventListener("click", () => {
        localStorage.removeItem(signedInEmailKey);
        accountMessage.textContent = "";
        renderAccount(document.documentElement.lang);
    });
}

if (languageSelect) {
    languageSelect.addEventListener("change", () => renderAccount(document.documentElement.lang));
}

renderAccount(document.documentElement.lang);