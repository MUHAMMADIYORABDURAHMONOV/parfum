/* ==========================================================================
   BRAND PARFUM — Asosiy JavaScript (script.js)
   ========================================================================== */

const STORAGE_KEYS = {
    LANG: 'brand_parfum_lang_v1',
    THEME: 'brand_parfum_theme_v1',
    CART: 'brand_parfum_cart_v1',
    WISHLIST: 'brand_parfum_wishlist_v1',
    USERS: 'brand_parfum_users_v1',
    CURRENT_USER: 'brand_parfum_current_user_v1',
    REVIEWS: 'brand_parfum_reviews_v1',
    ORDERS: 'brand_parfum_orders_v1'
};

const PERFUMES = [
    { id: 1, name: "Dior Sauvage", brand: "Dior", category: "men", volumes: [30, 50, 100], price: 1650000, oldPrice: 1950000, discount: 15, rating: 4.9, popular: true, isNew: false, bestseller: true, image: "images/dior-sauvage.png", accent: "#4a90e2", descUz: "Yovvoyi va tetiklantiruvchi erkaklar ifori — zamonaviy klassika.", descEn: "Fierce and fresh masculine scent — a modern fragrance icon.", descRu: "Яркий и свежий мужской аромат — современная классика.", scentUz: "Sitrus-Ziravorli-Yog‘ochli", scentEn: "Citrus-Spicy-Woody", scentRu: "Цитрусово-Пряный-Древесный", topNotes: "Kalabriya bergamoti, Qora murch", midNotes: "Lavanda, Vetiver, Pachuli", baseNotes: "Ambroksan, Sidr yog‘ochi" },
    { id: 2, name: "Dior Homme", brand: "Dior", category: "men", volumes: [30, 50, 100], price: 1580000, oldPrice: null, discount: 0, rating: 4.8, popular: true, isNew: false, bestseller: false, image: "images/dior-homme.png", accent: "#c8965a", descUz: "Nafis yog‘ochli va iris notalariga boy erkaklar parfyumi.", descEn: "Refined woody masculine eau de parfum with subtle iris.", descRu: "Изысканный древесный аромат с благородными нотами.", scentUz: "Yog‘ochli-Gul-Mushkli", scentEn: "Woody-Floral-Musk", scentRu: "Древесно-Цветочный-Мускусный", topNotes: "Bergamot, Kardamon", midNotes: "Atlas sidri, Iris ildizi", baseNotes: "Vetiver, Kakao po‘stlog‘i" },
    { id: 3, name: "Dior J'adore", brand: "Dior", category: "women", volumes: [30, 50, 100], price: 1790000, oldPrice: 2100000, discount: 15, rating: 4.9, popular: true, isNew: false, bestseller: true, image: "images/dior-jadore.png", accent: "#e5b84b", descUz: "Hashamatli gullar guldastasi — ayollik nafisligi ramzi.", descEn: "Luminous floral bouquet celebrating feminine elegance.", descRu: "Сияющий цветочный букет — символ женственности.", scentUz: "Gulli-Mevali", scentEn: "Floral-Fruity", scentRu: "Цветочно-Фруктовый", topNotes: "Nok, Qovun, Bergamot", midNotes: "Yasemin, Atirgul, Orxideya", baseNotes: "Mushk, Vanil, Kedr" },
    { id: 4, name: "Chanel No. 5", brand: "Chanel", category: "women", volumes: [30, 50, 100], price: 2150000, oldPrice: null, discount: 0, rating: 5.0, popular: true, isNew: false, bestseller: true, image: "images/chanel-no5.png", accent: "#d4af37", descUz: "Afsonaviy aldegid-gulli parfyumeriya durdonasi.", descEn: "The iconic aldehydic-floral masterpiece of haute parfumerie.", descRu: "Легендарный цветочно-альдегидный шедевр парфюмерии.", scentUz: "Aldegid-Gulli", scentEn: "Aldehydic-Floral", scentRu: "Альдегидно-Цветочный", topNotes: "Aldegidlar, Neroli, Ylang-ylang", midNotes: "May atirguli, Yasemin", baseNotes: "Sandal daraxti, Vanil, Vetiver" },
    { id: 5, name: "Chanel Bleu de Chanel", brand: "Chanel", category: "men", volumes: [30, 50, 100], price: 2050000, oldPrice: 2350000, discount: 13, rating: 4.9, popular: true, isNew: false, bestseller: true, image: "images/bleu-de-chanel.png", accent: "#3b76b8", descUz: "Erkinlik va chuqur erkakona xarakter ifori.", descEn: "An ode to masculine freedom with deep aromatic woods.", descRu: "Аромат мужской свободы с глубокими древесными аккордами.", scentUz: "Yog‘ochli-Aromatik", scentEn: "Woody-Aromatic", scentRu: "Древесно-Фужерный", topNotes: "Greypfrut, Limon, Yalpiz", midNotes: "Zanjabil, Muskat yong‘og‘i, Yasemin", baseNotes: "Tutun tutuni, Sandal, Kedr" },
    { id: 6, name: "Chanel Coco Mademoiselle", brand: "Chanel", category: "women", volumes: [30, 50, 100], price: 2100000, oldPrice: null, discount: 0, rating: 4.9, popular: true, isNew: false, bestseller: true, image: "images/coco-mademoiselle.png", accent: "#d97b93", descUz: "Zamonaviy, dadil va nafis sharqona-gulli ifor.", descEn: "A bold, sparkling oriental-floral scent for modern women.", descRu: "Яркий восточно-цветочный аромат для элегантных женщин.", scentUz: "Sharqona-Gulli", scentEn: "Oriental-Floral", scentRu: "Восточно-Цветочный", topNotes: "Apelsin, Mandarin, Bergamot", midNotes: "Turk atirguli, Yasemin, Mimoza", baseNotes: "Pachuli, Oq mushk, Vanil" },
    { id: 7, name: "Yves Saint Laurent Y", brand: "YSL", category: "men", volumes: [30, 50, 100], price: 1520000, oldPrice: null, discount: 0, rating: 4.8, popular: false, isNew: true, bestseller: false, image: "images/ysl-y.png", accent: "#4b83c4", descUz: "Yashil olma va mavrak notali energiyali erkaklar ifori.", descEn: "Crisp apple and sage create a dynamic modern masculine scent.", descRu: "Свежий мужской аромат с нотами зеленого яблока и шалфея.", scentUz: "Aromatik-Fug‘er", scentEn: "Aromatic-Fougere", scentRu: "Фужерный-Ароматический", topNotes: "Olma, Zanjabil, Bergamot", midNotes: "Mavrak, Archavor, Geran", baseNotes: "Tonka loviyasi, Kedr, Olibanum" },
    { id: 8, name: "YSL Libre", brand: "YSL", category: "women", volumes: [30, 50, 100], price: 1740000, oldPrice: 1980000, discount: 12, rating: 4.9, popular: true, isNew: false, bestseller: true, image: "images/ysl-libre.png", accent: "#d9a036", descUz: "Fransuz lavandasi va marokash apelsin guli uyg‘unligi.", descEn: "Tension between French lavender and Moroccan orange blossom.", descRu: "Контраст французской лаванды и цветка апельсина.", scentUz: "Gulli-Lavandali", scentEn: "Floral-Lavender", scentRu: "Цветочно-Лавандовый", topNotes: "Mandarin, Lavanda, Qora smorodina", midNotes: "Apelsin guli, Yasemin", baseNotes: "Madagaskar vanili, Kedr, Mushk" },
    { id: 9, name: "YSL Black Opium", brand: "YSL", category: "women", volumes: [30, 50, 100], price: 1690000, oldPrice: null, discount: 0, rating: 4.8, popular: true, isNew: false, bestseller: true, image: "images/black-opium.png", accent: "#c95b9c", descUz: "Qora qahva va oq gullarning jozibali kechki ifori.", descEn: "Addictive evening blend of black coffee and white flowers.", descRu: "Притягательный вечерний аромат черного кофе и белых цветов.", scentUz: "Sharqona-Gurme", scentEn: "Oriental-Gourmand", scentRu: "Восточно-Гурманский", topNotes: "Qora qahva, Pushti murch", midNotes: "Yasemin, Apelsin guli", baseNotes: "Vanil, Pachuli, Kedr" },
    { id: 10, name: "Giorgio Armani Acqua di Gio", brand: "Armani", category: "men", volumes: [30, 50, 100], price: 1390000, oldPrice: 1600000, discount: 13, rating: 4.8, popular: true, isNew: false, bestseller: true, image: "images/acqua-di-gio.png", accent: "#45b7b8", descUz: "O‘rta yer dengizi shabadasi va sitrus musaffoligi.", descEn: "Fresh Mediterranean marine breeze balanced with crisp citrus.", descRu: "Свежий морской бриз и цитрусовая чистота Средиземноморья.", scentUz: "Dengiz-Sitrusli", scentEn: "Aquatic-Citrus", scentRu: "Аква-Цитрусовый", topNotes: "Laym, Limon, Bergamot", midNotes: "Dengiz notalari, Rozmarin, Yasemin", baseNotes: "Oq mushk, Pachuli, Kedr" },
    { id: 11, name: "Armani My Way", brand: "Armani", category: "women", volumes: [30, 50, 100], price: 1550000, oldPrice: null, discount: 0, rating: 4.7, popular: false, isNew: true, bestseller: false, image: "images/armani-my-way.png", accent: "#d96b9e", descUz: "Tuberoza va bergamot bilan boyitilgan tabiiy oq gullar ifori.", descEn: "White floral bouquet of tuberose and bergamot for curious souls.", descRu: "Белоцветочный аромат с туберозой, бергамотом и ванилью.", scentUz: "Oq Gulli", scentEn: "White-Floral", scentRu: "Белоцветочный", topNotes: "Apelsin guli, Bergamot", midNotes: "Hind tuberozasi, Yasemin", baseNotes: "Madagaskar vanili, Oq mushk" },
    { id: 12, name: "Armani Stronger With You", brand: "Armani", category: "men", volumes: [30, 50, 100], price: 1470000, oldPrice: 1700000, discount: 14, rating: 4.8, popular: true, isNew: false, bestseller: false, image: "images/stronger-with-you.png", accent: "#b86b35", descUz: "Kashtan, dolchin va kardamonli iliq erkaklar ifori.", descEn: "Warm masculine fragrance with sugared chestnut and spices.", descRu: "Теплый мужской аромат с нотами каштана, кардамона и ванили.", scentUz: "Sharqona-Fug‘er", scentEn: "Oriental-Fougere", scentRu: "Восточно-Фужерный", topNotes: "Kardamon, Pushti murch, Binafsha", midNotes: "Mavrak, Dolchin", baseNotes: "Shakarlangan kashtan, Vanil" },
    { id: 13, name: "Paco Rabanne 1 Million", brand: "Rabanne", category: "men", volumes: [50, 100], price: 1340000, oldPrice: 1550000, discount: 14, rating: 4.7, popular: true, isNew: false, bestseller: true, image: "images/1-million.png", accent: "#e5b23c", descUz: "Ziravorli, charmli va oltin nurlardek yorqin ifor.", descEn: "Spicy leather-amber scent radiating bold golden confidence.", descRu: "Пряно-древесный аромат с нотами корицы, кожи и амбры.", scentUz: "Yog‘ochli-Ziravorli", scentEn: "Woody-Spicy", scentRu: "Древесно-Пряный", topNotes: "Qizil mandarin, Yalpiz", midNotes: "Dolchin, Atirgul, Ziravorlar", baseNotes: "Charm, Ambroksan, Pachuli" },
    { id: 14, name: "Rabanne Invictus", brand: "Rabanne", category: "men", volumes: [50, 100], price: 1290000, oldPrice: null, discount: 0, rating: 4.7, popular: true, isNew: false, bestseller: false, image: "images/invictus.png", accent: "#5a9bd5", descUz: "G‘oliblar ruhini aks ettiruvchi dengiz va dafna yaprog‘i ifori.", descEn: "Fresh marine and bay leaf fragrance crafted for champions.", descRu: "Свежий древесно-водный аромат с нотами грейпфрута и лавра.", scentUz: "Dengiz-Yog‘ochli", scentEn: "Aquatic-Woody", scentRu: "Водно-Древесный", topNotes: "Greypfrut, Dengiz akkordi", midNotes: "Dafna yaprog‘i, Yasemin", baseNotes: "Guayak daraxti, Dub moxi, Ambra" },
    { id: 15, name: "Rabanne Fame", brand: "Rabanne", category: "women", volumes: [30, 50, 100], price: 1590000, oldPrice: null, discount: 0, rating: 4.8, popular: false, isNew: true, bestseller: false, image: "images/rabanne-fame.png", accent: "#e0b338", descUz: "Mango, yasemin va krem vanilli quvnoq ayollar atiri.", descEn: "Playful feminine scent with juicy mango, jasmine and cream.", descRu: "Яркий женский аромат с сочным манго, жасмином и ванилью.", scentUz: "Gulli-Mevali-Yog‘ochli", scentEn: "Floral-Fruity-Woody", scentRu: "Цветочно-Фруктовый", topNotes: "Mango, Bergamot", midNotes: "Yasemin, Olibanum", baseNotes: "Sandal daraxti, Vanil" },
    { id: 16, name: "Versace Eros", brand: "Versace", category: "men", volumes: [30, 50, 100], price: 1260000, oldPrice: 1480000, discount: 15, rating: 4.8, popular: true, isNew: false, bestseller: true, image: "images/versace-eros.png", accent: "#2299b8", descUz: "Yalpiz, yashil olma va tonka loviyali ehtirosli ifor.", descEn: "Passionate masculine scent with mint, green apple and tonka.", descRu: "Страстный аромат с нотами мяты, зеленого яблока и бобов тонка.", scentUz: "Aromatik-Fug‘er", scentEn: "Aromatic-Fougere", scentRu: "Фужерный", topNotes: "Yalpiz moyi, Yashil olma, Limon", midNotes: "Tonka loviyasi, Ambroksan, Geran", baseNotes: "Madagaskar vanili, Vetiver, Dub moxi" },
    { id: 17, name: "Versace Bright Crystal", brand: "Versace", category: "women", volumes: [30, 50, 100], price: 1220000, oldPrice: 1400000, discount: 13, rating: 4.8, popular: true, isNew: false, bestseller: true, image: "images/bright-crystal.png", accent: "#e07ca6", descUz: "Anor, pion va magnoliyali tiniq va nafis ifor.", descEn: "Crisp floral fragrance sparkling with pomegranate, peony and lotus.", descRu: "Нежный цветочный аромат с нотами граната, пиона и магнолии.", scentUz: "Gulli-Mevali", scentEn: "Floral-Fruity", scentRu: "Цветочно-Фруктовый", topNotes: "Anor, Yuzu, Muz akkordi", midNotes: "Pion, Lotos, Magnoliya", baseNotes: "Mushk, Akaju daraxti, Ambra" },
    { id: 18, name: "Versace Dylan Blue", brand: "Versace", category: "men", volumes: [50, 100], price: 1240000, oldPrice: null, discount: 0, rating: 4.7, popular: false, isNew: false, bestseller: true, image: "images/dylan-blue.png", accent: "#3a78b5", descUz: "O‘rta yer dengizi ziravorlari va tutunli ambroksan.", descEn: "Mediterranean citrus, violet leaf and smoky ambroxan.", descRu: "Средиземноморский фужерный аромат с амброксаном и фиалкой.", scentUz: "Aromatik-Fug‘er", scentEn: "Aromatic-Fougere", scentRu: "Фужерный", topNotes: "Kalabriya bergamoti, Greypfrut, Anjir", midNotes: "Binafsha bargi, Papirus, Qora murch", baseNotes: "Mushk, Tutun, Tonka loviyasi" },
    { id: 19, name: "Carolina Herrera Good Girl", brand: "Carolina Herrera", category: "women", volumes: [30, 50, 80], price: 1680000, oldPrice: null, discount: 0, rating: 4.9, popular: true, isNew: false, bestseller: true, image: "images/good-girl.png", accent: "#c8963e", descUz: "Yasemin va kakao notali sirli va jozibali ifor.", descEn: "Sensual contrast of luminous jasmine and rich roasted cacao.", descRu: "Чувственный контраст жасмина, какао и бобов тонка.", scentUz: "Sharqona-Gulli", scentEn: "Oriental-Floral", scentRu: "Восточно-Цветочный", topNotes: "Bodom, Qahva, Limon", midNotes: "Yasemin sambak, Tuberoza, Iris", baseNotes: "Tonka loviyasi, Kakao, Sandal" },
    { id: 20, name: "Carolina Herrera Bad Boy", brand: "Carolina Herrera", category: "men", volumes: [50, 100], price: 1490000, oldPrice: 1720000, discount: 13, rating: 4.7, popular: false, isNew: true, bestseller: false, image: "images/bad-boy.png", accent: "#d4af37", descUz: "Oq va qora murch, kakao hamda tonka loviyali jasur ifor.", descEn: "Daring blend of white and black pepper, cacao and tonka bean.", descRu: "Смелый аромат с нотами белого и черного перца и какао.", scentUz: "Sharqona-Ziravorli", scentEn: "Oriental-Spicy", scentRu: "Восточно-Пряный", topNotes: "Oq murch, Qora murch, Bergamot", midNotes: "Mavrak, Kedr", baseNotes: "Kakao, Tonka loviyasi, Qahrabo" },
    { id: 21, name: "Jean Paul Gaultier Le Male", brand: "Jean Paul Gaultier", category: "men", volumes: [75, 100], price: 1350000, oldPrice: null, discount: 0, rating: 4.8, popular: true, isNew: false, bestseller: true, image: "images/le-male.png", accent: "#4ba39c", descUz: "Yalpiz, lavanda va vanilli mashhur klassik erkaklar ifori.", descEn: "Classic mint, lavender and vanilla signature of Jean Paul Gaultier.", descRu: "Культовый аромат с нотами мяты, лаванды и ванили.", scentUz: "Sharqona-Fug‘er", scentEn: "Oriental-Fougere", scentRu: "Восточно-Фужерный", topNotes: "Lavanda, Yalpiz, Kardamon", midNotes: "Dolchin, Apelsin guli, Zira", baseNotes: "Vanil, Tonka loviyasi, Sandal" },
    { id: 22, name: "Jean Paul Gaultier Scandal", brand: "Jean Paul Gaultier", category: "women", volumes: [30, 50, 80], price: 1560000, oldPrice: 1800000, discount: 13, rating: 4.8, popular: false, isNew: false, bestseller: true, image: "images/scandal.png", accent: "#d65d8c", descUz: "Asal, gardeniya va pachulili nafis kechki ayollar ifori.", descEn: "Honeyed gardenia and patchouli crafted for unforgettable nights.", descRu: "Медово-цветочный аромат с гарденией, медом и пачули.", scentUz: "Shypr-Gulli", scentEn: "Chypre-Floral", scentRu: "Шипрово-Цветочный", topNotes: "Qonli apelsin, Mandarin", midNotes: "Asal, Gardeniya, Yasemin", baseNotes: "Pachuli, Mum, Karamell" },
    { id: 23, name: "Creed Aventus", brand: "Creed", category: "men", volumes: [50, 100], price: 3650000, oldPrice: 4100000, discount: 11, rating: 5.0, popular: true, isNew: false, bestseller: true, image: "images/creed-aventus.png", accent: "#c89d46", descUz: "Ananas, qayin tutuni va dub moxli nufuzli niche parfyum.", descEn: "Prestige niche icon blending pineapple, birch smoke and oakmoss.", descRu: "Легендарный нишевый аромат с нотами ананаса, березы и дубового мха.", scentUz: "Shypr-Mevali", scentEn: "Chypre-Fruity", scentRu: "Шипрово-Фруктовый", topNotes: "Ananas, Bergamot, Qora smorodina", midNotes: "Qayin daraxti, Pachuli, Marokash yasemini", baseNotes: "Dub moxi, Mushk, Vanil" },
    { id: 24, name: "Creed Silver Mountain Water", brand: "Creed", category: "unisex", volumes: [50, 100], price: 3450000, oldPrice: null, discount: 0, rating: 4.9, popular: false, isNew: false, bestseller: false, image: "images/silver-mountain-water.png", accent: "#7da0ba", descUz: "Alp tog‘lari bulog‘i va yashil choy musaffoligidagi uniseks ifor.", descEn: "Crisp unisex scent inspired by sparkling alpine streams and green tea.", descRu: "Освежающий унисекс-аромат горных ручьев и зеленого чая.", scentUz: "Aromatik-Sitrusli", scentEn: "Aromatic-Citrus", scentRu: "Ароматический", topNotes: "Bergamot, Mandarin", midNotes: "Yashil choy, Qora smorodina", baseNotes: "Galbanum, Mushk, Sandal daraxti" },
    { id: 25, name: "Tom Ford Oud Wood", brand: "Tom Ford", category: "unisex", volumes: [30, 50, 100], price: 3250000, oldPrice: 3650000, discount: 11, rating: 4.9, popular: true, isNew: false, bestseller: true, image: "images/tom-ford-oud-wood.png", accent: "#b5834a", descUz: "Nodir ud yog‘ochi, atirgul daraxti va vetiverli hashamatli uniseks.", descEn: "Rare oud wood, rosewood and cardamom in a refined unisex blend.", descRu: "Благородный унисекс-аромат уда, розового дерева и кардамона.", scentUz: "Yog‘ochli-Sharqona", scentEn: "Woody-Oriental", scentRu: "Древесно-Восточный", topNotes: "Ud yog‘ochi, Atirgul daraxti, Kardamon", midNotes: "Sandal daraxti, Vetiver, Tonka", baseNotes: "Qahrabo, Vanil" },
    { id: 26, name: "Tom Ford Black Orchid", brand: "Tom Ford", category: "women", volumes: [30, 50, 100], price: 2280000, oldPrice: null, discount: 0, rating: 4.9, popular: true, isNew: false, bestseller: false, image: "images/black-orchid.png", accent: "#c69c3c", descUz: "Qora tryufel, ylang-ylang va achchiq shokoladli chuqur ifor.", descEn: "Rich, dark luxury of black truffle, ylang-ylang and dark chocolate.", descRu: "Роскошный темный аромат черного трюфеля, орхидеи и пачули.", scentUz: "Sharqona-Gulli", scentEn: "Oriental-Floral", scentRu: "Восточно-Цветочный", topNotes: "Qora tryufel, Ylang-ylang, Qora smorodina", midNotes: "Qora orxideya, Mevali akkordlar", baseNotes: "Meksika shokoladi, Pachuli, Tutun" },
    { id: 27, name: "Tom Ford Lost Cherry", brand: "Tom Ford", category: "unisex", volumes: [30, 50, 100], price: 3580000, oldPrice: null, discount: 0, rating: 4.9, popular: false, isNew: true, bestseller: true, image: "images/lost-cherry.png", accent: "#a62639", descUz: "Qora olcha, achchiq bodom va turk atirgulli nafis uniseks.", descEn: "Luscious black cherry, bitter almond and Turkish rose unisex scent.", descRu: "Насыщенный унисекс-аромат спелой вишни, миндаля и бобов тонка.", scentUz: "Sharqona-Gulli-Mevali", scentEn: "Oriental-Floral-Fruity", scentRu: "Восточно-Цветочный", topNotes: "Qora olcha, Olcha likyori, Achchiq bodom", midNotes: "Turk atirguli, Yasemin sambak", baseNotes: "Peru balzami, Tonka loviyasi, Sandal" },
    { id: 28, name: "Lancôme La Vie Est Belle", brand: "Lancôme", category: "women", volumes: [30, 50, 100], price: 1540000, oldPrice: 1780000, discount: 13, rating: 4.8, popular: true, isNew: false, bestseller: true, image: "images/la-vie-est-belle.png", accent: "#d973a1", descUz: "Iris, vanil va praline notali quvonch va baxt ifori.", descEn: "Joyful iris, vanilla and praline fragrance celebrating happiness.", descRu: "Сияющий аромат ириса, ванили и пралине — гимн счастью.", scentUz: "Gulli-Mevali-Gurme", scentEn: "Floral-Fruity-Gourmand", scentRu: "Цветочно-Гурманский", topNotes: "Qora smorodina, Nok", midNotes: "Iris, Yasemin, Apelsin guli", baseNotes: "Praline, Vanil, Pachuli" },
    { id: 29, name: "Lancôme Idôle", brand: "Lancôme", category: "women", volumes: [25, 50, 100], price: 1460000, oldPrice: null, discount: 0, rating: 4.7, popular: false, isNew: true, bestseller: false, image: "images/lancome-idole.png", accent: "#d99b66", descUz: "Toza atirgul, oq mushk va nok notali zamonaviy ayollar ifori.", descEn: "Clean modern rose, white musk and crisp pear for today’s icons.", descRu: "Современный женский аромат розы, жасмина и белого мускуса.", scentUz: "Gulli-Shypr", scentEn: "Floral-Chypre", scentRu: "Цветочно-Шипровый", topNotes: "Nok, Bergamot, Pushti murch", midNotes: "May atirguli, Turk atirguli, Yasemin", baseNotes: "Oq mushk, Vanil, Kedr" },
    { id: 30, name: "Gucci Guilty", brand: "Gucci", category: "men", volumes: [50, 90], price: 1380000, oldPrice: null, discount: 0, rating: 4.7, popular: true, isNew: false, bestseller: false, image: "images/gucci-guilty.png", accent: "#c89d46", descUz: "Limon, apelsin guli va kedrli erkin va magnitli ifor.", descEn: "Magnetic masculine blend of lemon, orange blossom and cedarwood.", descRu: "Притягательный мужской аромат с лимоном, кедром и пачули.", scentUz: "Yog‘ochli-Aromatik", scentEn: "Woody-Aromatic", scentRu: "Древесно-Ароматический", topNotes: "Amalfi limoni, Lavanda", midNotes: "Apelsin guli", baseNotes: "Kedr, Pachuli, Vanil" },
    { id: 31, name: "Gucci Bloom", brand: "Gucci", category: "women", volumes: [30, 50, 100], price: 1520000, oldPrice: 1750000, discount: 13, rating: 4.8, popular: false, isNew: false, bestseller: true, image: "images/gucci-bloom.png", accent: "#d97a9c", descUz: "Tabiiy tuberoza, yasemin va rangun uzumi ifori.", descEn: "Rich garden floral of natural tuberose, jasmine and rangoon creeper.", descRu: "Насыщенный цветочный аромат туберозы, жасмина и квисквалиса.", scentUz: "Gulli", scentEn: "Floral", scentRu: "Цветочный", topNotes: "Rangun uzumi (Kriskvalis)", midNotes: "Tabiiy tuberoza", baseNotes: "Yasemin kurtaklari, Iris ildizi" },
    { id: 32, name: "Gucci Flora", brand: "Gucci", category: "women", volumes: [50, 100], price: 1610000, oldPrice: null, discount: 0, rating: 4.8, popular: false, isNew: true, bestseller: false, image: "images/gucci-flora.png", accent: "#d46a8e", descUz: "Gardeniya, nok va jigarrang shakarli quvnoq gullar ifori.", descEn: "Radiant gardenia, pear blossom and brown sugar sweetness.", descRu: "Яркий цветочный аромат гардении, груши и тростникового сахара.", scentUz: "Gulli-Mevali", scentEn: "Floral-Fruity", scentRu: "Цветочно-Фруктовый", topNotes: "Nok guli, Qizil rezavorlar, Mandarin", midNotes: "Oq gardeniya, Yasemin, Frangipani", baseNotes: "Jigarrang shakar, Pachuli" },
    { id: 33, name: "Burberry Her", brand: "Burberry", category: "women", volumes: [30, 50, 100], price: 1410000, oldPrice: 1620000, discount: 13, rating: 4.7, popular: true, isNew: false, bestseller: false, image: "images/burberry-her.png", accent: "#d46e96", descUz: "Qulupnay, malina va mushkli londoncha zamonaviy ifor.", descEn: "Vibrant berry-infused scent capturing modern London energy.", descRu: "Яркий ягодно-цветочный аромат с клубникой, малиной и мускусом.", scentUz: "Gulli-Mevali-Gurme", scentEn: "Floral-Fruity-Gourmand", scentRu: "Цветочно-Фруктовый", topNotes: "Qulupnay, Malina, Olcha, Qora smorodina", midNotes: "Binafsha, Yasemin", baseNotes: "Mushk, Vanil, Qahrabo, Dub moxi" },
    { id: 34, name: "Burberry Goddess", brand: "Burberry", category: "women", volumes: [50, 100], price: 1670000, oldPrice: null, discount: 0, rating: 4.9, popular: false, isNew: true, bestseller: true, image: "images/burberry-goddess.png", accent: "#c8963e", descUz: "Uch xil vanil va lavandali nafis ayollar parfyumi.", descEn: "Luminous vanilla trio paired with aromatic lavender.", descRu: "Изысканный женский аромат с трио ванили и нотой лаванды.", scentUz: "Sharqona-Gurme", scentEn: "Oriental-Gourmand", scentRu: "Восточно-Гурманский", topNotes: "Vanil damlamasi, Lavanda, Kakao, Zanjabil", midNotes: "Vanil ikrasi", baseNotes: "Vanil absolyuti" },
    { id: 35, name: "Dolce & Gabbana Light Blue", brand: "Dolce & Gabbana", category: "women", volumes: [25, 50, 100], price: 1180000, oldPrice: 1380000, discount: 14, rating: 4.7, popular: true, isNew: false, bestseller: true, image: "images/dg-light-blue.png", accent: "#5a9fd4", descUz: "Sitsiliya limoni, yashil olma va bambukli yengil ifor.", descEn: "Sun-drenched Sicilian lemon, crisp apple and bamboo freshness.", descRu: "Солнечный и свежий аромат сицилийского лимона, яблока и кедра.", scentUz: "Gulli-Mevali-Sitrusli", scentEn: "Floral-Fruity-Citrus", scentRu: "Цветочно-Фруктовый", topNotes: "Sitsiliya limoni, Yashil olma, Kedr", midNotes: "Bambuk, Oq atirgul, Yasemin", baseNotes: "Kedr, Mushk, Qahrabo" },
    { id: 36, name: "Dolce & Gabbana The One", brand: "Dolce & Gabbana", category: "men", volumes: [50, 100], price: 1360000, oldPrice: null, discount: 0, rating: 4.8, popular: true, isNew: false, bestseller: false, image: "images/dg-the-one.png", accent: "#b87a28", descUz: "Tamaki, zanjabil va qahraboli iliq klassik erkaklar ifori.", descEn: "Warm spicy elegance with tobacco, ginger and amber.", descRu: "Теплый пряно-древесный аромат с нотами табака, имбиря и амбры.", scentUz: "Yog‘ochli-Ziravorli", scentEn: "Woody-Spicy", scentRu: "Древесно-Пряный", topNotes: "Koriandr, Rayhon, Greypfrut", midNotes: "Zanjabil, Apelsin guli, Kardamon", baseNotes: "Tamaki, Qahrabo, Kedr" },
    { id: 37, name: "Hugo Boss Bottled", brand: "Hugo Boss", category: "men", volumes: [50, 100], price: 1150000, oldPrice: 1320000, discount: 13, rating: 4.7, popular: false, isNew: false, bestseller: true, image: "images/boss-bottled.png", accent: "#c89d46", descUz: "Olma, dolchin va sandal daraxtli ishbilarmon erkaklar ifori.", descEn: "Crisp apple, cinnamon and sandalwood for poised gentlemen.", descRu: "Классический мужской аромат с яблоком, корицей и сандалом.", scentUz: "Yog‘ochli-Ziravorli", scentEn: "Woody-Spicy", scentRu: "Древесно-Пряный", topNotes: "Olma, Olxo‘ri, Limon, Bergamot", midNotes: "Dolchin, Chinnigul, Maxau daraxti", baseNotes: "Sandal daraxti, Vanil, Kedr, Vetiver" },
    { id: 38, name: "Hugo Boss The Scent", brand: "Hugo Boss", category: "men", volumes: [50, 100], price: 1210000, oldPrice: null, discount: 0, rating: 4.6, popular: false, isNew: false, bestseller: false, image: "images/boss-the-scent.png", accent: "#b86830", descUz: "Maninka mevasi, zanjabil va charmli jozibali ifor.", descEn: "Exotic maninka fruit, ginger and leather accord.", descRu: "Пряный мужской аромат с фруктом манинка, имбирем и кожей.", scentUz: "Aromatik-Ziravorli", scentEn: "Aromatic-Spicy", scentRu: "Ароматически-Пряный", topNotes: "Zanjabil", midNotes: "Maninka mevasi, Lavanda", baseNotes: "Charm" },
    { id: 39, name: "Montblanc Explorer", brand: "Montblanc", category: "men", volumes: [30, 60, 100], price: 1120000, oldPrice: 1290000, discount: 13, rating: 4.8, popular: false, isNew: false, bestseller: true, image: "images/montblanc-explorer.png", accent: "#8c7a65", descUz: "Sarguzashtsevarlar uchun bergamot, vetiver va pachuli ifori.", descEn: "Adventurous bergamot, vetiver and patchouli for explorers.", descRu: "Аромат для путешественников с бергамотом, ветивером и пачули.", scentUz: "Yog‘ochli-Aromatik", scentEn: "Woody-Aromatic", scentRu: "Древесно-Ароматический", topNotes: "Bergamot, Pushti murch, Mavrak", midNotes: "Vetiver, Charm", baseNotes: "Ambroksan, Kakao po‘stlog‘i, Akigalavud" },
    { id: 40, name: "Givenchy Gentleman", brand: "Givenchy", category: "men", volumes: [50, 100], price: 1390000, oldPrice: null, discount: 0, rating: 4.8, popular: false, isNew: true, bestseller: false, image: "images/givenchy-gentleman.png", accent: "#c89d46", descUz: "Iris, qora murch va pachulili aristokratik erkaklar ifori.", descEn: "Aristocratic iris, black pepper and patchouli blend.", descRu: "Аристократичный аромат с ирисом, черным перцем и пачули.", scentUz: "Yog‘ochli-Gulli-Mushkli", scentEn: "Woody-Floral-Musk", scentRu: "Древесно-Цветочный", topNotes: "Qora murch, Lavanda, Bergamot", midNotes: "Iris ildizi, Dolchin, Chinnigul", baseNotes: "Qora vanil po‘stlog‘i, Pachuli, Tonka" },
    { id: 41, name: "Givenchy L'Interdit", brand: "Givenchy", category: "women", volumes: [35, 50, 80], price: 1570000, oldPrice: null, discount: 0, rating: 4.8, popular: false, isNew: false, bestseller: true, image: "images/givenchy-linterdit.png", accent: "#b52b45", descUz: "Oq gullar va qora vetiverning dadil kontrastli ifori.", descEn: "Bold contrast of white florals against dark vetiver and patchouli.", descRu: "Смелый контраст белых цветов и темного аккорда ветивера с пачули.", scentUz: "Sharqona-Gulli", scentEn: "Oriental-Floral", scentRu: "Восточно-Цветочный", topNotes: "Nok, Bergamot", midNotes: "Apelsin guli, Yasemin, Tuberoza", baseNotes: "Pachuli, Vetiver, Vanil, Ambroksan" },
    { id: 42, name: "Valentino Born in Roma", brand: "Valentino", category: "women", volumes: [30, 50, 100], price: 1620000, oldPrice: 1850000, discount: 12, rating: 4.8, popular: true, isNew: true, bestseller: false, image: "images/born-in-roma.png", accent: "#d96b94", descUz: "Qora smorodina, yasemin va burbon vanilli rimcha nafislik.", descEn: "Roman couture elegance with blackcurrant, jasmine and bourbon vanilla.", descRu: "Римская элегантность с черной смородиной, жасмином и бурбонской ванилью.", scentUz: "Sharqona-Gulli", scentEn: "Oriental-Floral", scentRu: "Восточно-Цветочный", topNotes: "Qora smorodina, Pushti murch, Bergamot", midNotes: "Yasemin, Yasemin choyi", baseNotes: "Burbon vanili, Kashmeran, Gvayak" },
    { id: 43, name: "Viktor & Rolf Flowerbomb", brand: "Viktor & Rolf", category: "women", volumes: [30, 50, 100], price: 1650000, oldPrice: null, discount: 0, rating: 4.8, popular: false, isNew: false, bestseller: false, image: "images/flowerbomb.png", accent: "#d9739c", descUz: "Orxideya, atirgul, freziya va pachulili portlovchi gul guldastasi.", descEn: "Explosive floral bouquet of orchid, rose, freesia and patchouli.", descRu: "Взрывной цветочный букет орхидеи, розы, фрезии и пачули.", scentUz: "Sharqona-Gulli", scentEn: "Oriental-Floral", scentRu: "Восточно-Цветочный", topNotes: "Choy, Bergamot, Osmanthus", midNotes: "Orxideya, Yasemin, Atirgul, Freziya", baseNotes: "Pachuli, Mushk" },
    { id: 44, name: "Maison Francis Kurkdjian Baccarat Rouge 540", brand: "Maison Francis Kurkdjian", category: "unisex", volumes: [35, 70, 200], price: 3890000, oldPrice: 4350000, discount: 11, rating: 5.0, popular: true, isNew: false, bestseller: true, image: "images/baccarat-rouge-540.png", accent: "#c93838", descUz: "Za‘faron, kedr va ambra notali afsonaviy hashamatli uniseks.", descEn: "Iconic unisex elixir of saffron, cedarwood and mineral ambergris.", descRu: "Легендарный нишевый унисекс-аромат с шафраном, кедром и амброй.", scentUz: "Sharqona-Gulli", scentEn: "Oriental-Floral", scentRu: "Восточно-Цветочный", topNotes: "Za‘faron, Yasemin", midNotes: "Ambra daraxti, Ambra", baseNotes: "Qoraqarag‘ay smolasi, Kedr" },
    { id: 45, name: "Maison Margiela Replica", brand: "Maison Margiela", category: "unisex", volumes: [30, 100], price: 1890000, oldPrice: null, discount: 0, rating: 4.8, popular: false, isNew: true, bestseller: false, image: "images/maison-margiela-replica.png", accent: "#c8965a", descUz: "Qishki kamin oldidagi iliq kashtan va tutunli xotiralar ifori.", descEn: "Cozy memories of roasted chestnut and smoky woods by a winter fire.", descRu: "Уютный аромат жареного каштана, ванили и дымных древесных нот.", scentUz: "Yog‘ochli-Sharqona", scentEn: "Woody-Oriental", scentRu: "Древесно-Восточный", topNotes: "Chinnigul, Pushti murch, Apelsin guli", midNotes: "Kashtan, Gvayak daraxti, Archavor", baseNotes: "Vanil, Peru balzami, Kashmeran" },
    { id: 46, name: "Byredo Gypsy Water", brand: "Byredo", category: "unisex", volumes: [50, 100], price: 2540000, oldPrice: null, discount: 0, rating: 4.8, popular: true, isNew: false, bestseller: false, image: "images/byredo-gypsy-water.png", accent: "#8c7a65", descUz: "Archa, qarag‘ay ignalari va vanilli skandinavcha erkin uniseks.", descEn: "Free-spirited Scandinavian unisex scent with juniper, pine and vanilla.", descRu: "Свободолюбивый унисекс-аромат с можжевельником, лимоном и ванилью.", scentUz: "Yog‘ochli-Aromatik", scentEn: "Woody-Aromatic", scentRu: "Древесно-Ароматический", topNotes: "Archa, Limon, Bergamot, Qalampir", midNotes: "Tutun tutuni, Qarag‘ay ignalari, Iris", baseNotes: "Vanil, Sandal daraxti, Ambra" },
    { id: 47, name: "Nishane Hacivat", brand: "Nishane", category: "unisex", volumes: [50, 100], price: 2420000, oldPrice: 2750000, discount: 12, rating: 4.9, popular: true, isNew: false, bestseller: true, image: "images/nishane-hacivat.png", accent: "#d4af37", descUz: "Ananas, greypfrut va dub moxli kuchli turk niche uniseks atiri.", descEn: "Vibrant pineapple, grapefruit and oakmoss niche extract from Istanbul.", descRu: "Яркий нишевый экстракт с ананасом, грейпфрутом и дубовым мхом.", scentUz: "Shypr-Yog‘ochli", scentEn: "Chypre-Woody", scentRu: "Шипрово-Древесный", topNotes: "Ananas, Greypfrut, Bergamot", midNotes: "Yasemin, Kedr, Pachuli", baseNotes: "Dub moxi, Yog‘ochli notalar" },
    { id: 48, name: "Mancera Cedrat Boise", brand: "Mancera", category: "unisex", volumes: [60, 120], price: 1480000, oldPrice: null, discount: 0, rating: 4.8, popular: false, isNew: false, bestseller: true, image: "images/mancera-cedrat-boise.png", accent: "#c89d46", descUz: "Sitrus, qora smorodina va charmli uzoq saqlanuvchi uniseks.", descEn: "Long-lasting unisex blend of citrus, blackcurrant and soft leather.", descRu: "Стойкий унисекс-аромат с цитрусами, черной смородиной и кожей.", scentUz: "Sitrusli-Aromatik", scentEn: "Citrus-Aromatic", scentRu: "Цитрусово-Ароматический", topNotes: "Sitsiliya limoni, Qora smorodina, Bergamot", midNotes: "Mevali notalar, Pachuli, Suv yasemini", baseNotes: "Charm, Sandal, Vanil, Dub moxi" },
    { id: 49, name: "Lattafa Asad", brand: "Lattafa", category: "men", volumes: [50, 100], price: 680000, oldPrice: 820000, discount: 17, rating: 4.7, popular: true, isNew: true, bestseller: true, image: "images/lattafa-asad.png", accent: "#c8963e", descUz: "Qora murch, tamaki va qahraboli boy sharqona erkaklar ifori.", descEn: "Rich oriental masculine scent with black pepper, coffee and amber.", descRu: "Насыщенный восточный аромат с черным перцем, кофе и амброй.", scentUz: "Sharqona", scentEn: "Oriental", scentRu: "Восточный", topNotes: "Qora murch, Tamaki, Ananas", midNotes: "Qahva, Pachuli, Iris", baseNotes: "Vanil, Qahrabo, Quruq daraxt, Benzoin" },
    { id: 50, name: "Afnan 9PM", brand: "Afnan", category: "men", volumes: [50, 100], price: 650000, oldPrice: 780000, discount: 17, rating: 4.8, popular: true, isNew: false, bestseller: true, image: "images/afnan-9pm.png", accent: "#b589d6", descUz: "Olma, dolchin, lavanda va vanilli kechki erkaklar hit atiri.", descEn: "Evening crowd-pleaser blending apple, cinnamon, lavender and vanilla.", descRu: "Популярный вечерний мужской аромат с яблоком, корицей и ванилью.", scentUz: "Sharqona-Fug‘er", scentEn: "Oriental-Fougere", scentRu: "Восточно-Фужерный", topNotes: "Olma, Dolchin, Yovvoyi lavanda, Bergamot", midNotes: "Apelsin guli, Vodiy nilufari", baseNotes: "Vanil, Tonka loviyasi, Qahrabo, Pachuli" }
];

const TRANSLATIONS = {
    uz: {
        top_promo: "O‘zbekiston bo‘ylab bepul yetkazib berish — 500 000 so‘mdan yuqori xaridlar uchun!",
        nav_home: "Bosh sahifa",
        nav_all: "Barcha atirlar",
        nav_men: "Erkaklar atirlari",
        nav_women: "Ayollar atirlari",
        nav_unisex: "Uniseks atirlar",
        nav_brands: "Brendlar",
        nav_discounts: "Chegirmalar",
        nav_about: "Biz haqimizda",
        nav_contact: "Aloqa",
        nav_login: "Kirish",
        nav_register: "Ro‘yxatdan o‘tish",
        hero_badge: "100% ORIGINAL PARFYUMERIYA KOLLEKSIYASI",
        hero_title: "O‘zingizga mos iforni kashf eting",
        hero_desc: "Dunyoning eng nufuzli parfyumeriya uylaridan saralangan nodir va hashamatli atirlar olami. Har bir tomchida o‘zgacha uslub va joziba.",
        btn_view_perfumes: "Atirlarni ko‘rish",
        btn_view_discounts: "Chegirmalarni ko‘rish",
        stat_scents: "Original Atirlar",
        stat_brands: "Jahon Brendlari",
        stat_guarantee: "Sifat Kafolati",
        brands_tag: "DUNYO BRENDLARI",
        brands_title: "Mashhur Parfyumeriya Uylari",
        brands_sub: "Brendni tanlang va unga tegishli barcha original atirlarni ko‘ring",
        featured_tag: "MAXSUS TANLOV",
        featured_title: "Saralangan Kolleksiyalar",
        tab_popular: "Mashhur atirlar",
        tab_new: "Yangi kelganlar",
        tab_bestseller: "Eng ko‘p sotilganlar",
        catalog_tag: "TO‘LIQ KATALOG",
        catalog_title: "Barcha Original Atirlar (50 ta)",
        search_placeholder: "Atir nomi yoki brendini yozing...",
        filter_cat_all: "Barcha kategoriyalar",
        filter_brand_all: "Barcha brendlar",
        filter_vol_all: "Barcha hajmlar",
        filter_price_all: "Barcha narxlar",
        price_under_1m: "1 000 000 so‘mgacha",
        price_1m_2m: "1 000 000 – 2 000 000 so‘m",
        price_2m_35m: "2 000 000 – 3 500 000 so‘m",
        price_above_35m: "3 500 000 so‘mdan yuqori",
        filter_rating_all: "Barcha reytinglar",
        sort_default: "Saralash: Standart",
        sort_price_asc: "Arzonidan qimmatiga",
        sort_price_desc: "Qimmatidan arzoniga",
        sort_popular: "Eng mashhurlari",
        sort_newest: "Eng yangilari",
        sort_rating: "Eng yuqori reytinglilar",
        filter_discount_only: "Faqat chegirmadagi mahsulotlar",
        btn_reset_filters: "Filtrlarni tozalash",
        discount_tag: "MAXSUS TAKLIFLAR",
        discount_title: "Chegirmadagi Hashamatli Atirlar",
        discount_sub: "Cheklangan muddatli maxsus narxlarda original iforlarni xarid qiling",
        about_badge_text: "Rasmiy va original parfyumeriya butiki — 2018-yildan beri xizmatingizda",
        about_tag: "BIZ HAQIMIZDA",
        about_title: "Nafislik va Sifat Uyg‘unligi",
        about_p1: "BRAND PARFUM — bu shunchaki atirlar do‘koni emas, balki har bir mijozning shaxsiy xarakteri va uslubini ochib beruvchi hashamatli parfyumeriya olamidir. Biz faqat Yevropa va Yaqin Sharqning rasmiy distribyutorlaridan keltirilgan 100% original mahsulotlarni taqdim etamiz.",
        about_p2: "Har bir flakon maxsus sharoitda saqlanadi va xaridorga kafolat sertifikati bilan yetkazib beriladi.",
        feat_1_title: "100% Original",
        feat_1_desc: "Barcha mahsulotlar batch-kod orqali tekshirilgan",
        feat_2_title: "Tezkor Yetkazib Berish",
        feat_2_desc: "Toshkent bo‘ylab 2 soatda, viloyatlarga 24 soatda",
        reviews_tag: "FIKR-MULOHAZALAR",
        reviews_title: "Xaridorlarimiz Tajribasi",
        reviews_note: "Quyida namuna sharhlar ko‘rsatilgan; siz ham o‘z fikringizni qo‘shishingiz mumkin",
        review_form_title: "O‘z fikringizni qoldiring",
        label_name: "Ismingiz",
        label_perfume: "Xarid qilgan atiringiz",
        label_rating: "Baho (1-5 yulduz)",
        label_comment: "Fikr matni",
        btn_submit_review: "Fikrni yuborish",
        faq_title: "Ko‘p Beriladigan Savollar",
        contact_tag: "BOG‘LANISH",
        contact_title: "Biz Bilan Aloqa",
        contact_info_heading: "Do‘kon Ma’lumotlari",
        contact_phone_lbl: "Telefon raqam:",
        contact_addr_lbl: "Do‘kon manzili:",
        contact_addr_val: "Toshkent sh., Amir Temur shoh ko‘chasi, 108-uy",
        contact_form_heading: "Xabar Yuborish",
        label_phone: "Telefon raqam",
        label_message: "Xabaringiz",
        btn_send_msg: "Xabarni yuborish",
        footer_desc: "O‘zbekistondagi premium original parfyumeriya do‘koni. Sizning uslubingizga mos hashamatli iforlar.",
        footer_sections: "Bo‘limlar",
        footer_categories: "Kategoriyalar",
        footer_contact: "Aloqa",
        footer_rights: "Barcha huquqlar himoyalangan.",
        btn_details: "Batafsil",
        btn_add_cart: "Savatchaga",
        cart_title: "Savatcha",
        cart_total: "Umumiy narx:",
        btn_clear_cart: "Tozalash",
        btn_checkout: "Buyurtma berish",
        wishlist_title: "Sevimlilar",
        label_email_phone: "Email yoki telefon raqam",
        label_password: "Parol",
        label_first_name: "Ism",
        label_last_name: "Familiya",
        label_confirm_password: "Parolni tasdiqlash",
        checkout_title: "Buyurtmani Rasmiylashtirish",
        label_region: "Viloyat *",
        label_district: "Tuman yoki shahar *",
        label_address: "To‘liq manzil *",
        label_delivery: "Yetkazib berish usuli",
        del_courier: "Kuryer orqali eshikgacha",
        del_pickup: "Do‘kondan olib ketish",
        del_express: "Tezkor yetkazib berish (2 soat)",
        label_payment: "To‘lov usuli",
        pay_cash: "Naqd pul (yetkazilganda)",
        pay_card: "Plastik karta (Uzcard / Humo)",
        label_order_note: "Buyurtma izohi",
        btn_confirm_order: "Buyurtmani tasdiqlash",
        order_summary_title: "Sizning buyurtmangiz",
        cat_men: "Erkaklar",
        cat_women: "Ayollar",
        cat_unisex: "Uniseks",
        currency: "so‘m",
        found_count: "ta mahsulot topildi"
    },
    en: {
        top_promo: "Free shipping across Uzbekistan — on orders above 500,000 UZS!",
        nav_home: "Home",
        nav_all: "All Perfumes",
        nav_men: "Men's Perfumes",
        nav_women: "Women's Perfumes",
        nav_unisex: "Unisex Perfumes",
        nav_brands: "Brands",
        nav_discounts: "Discounts",
        nav_about: "About Us",
        nav_contact: "Contact",
        nav_login: "Login",
        nav_register: "Register",
        hero_badge: "100% AUTHENTIC FRAGRANCE COLLECTION",
        hero_title: "Discover Your Signature Scent",
        hero_desc: "Rare and luxury perfumes curated from the world’s finest fragrance houses. Distinctive style and allure in every drop.",
        btn_view_perfumes: "View Perfumes",
        btn_view_discounts: "View Discounts",
        stat_scents: "Original Scents",
        stat_brands: "Global Brands",
        stat_guarantee: "Quality Guarantee",
        brands_tag: "WORLD HOUSES",
        brands_title: "Famous Perfume Brands",
        brands_sub: "Select a brand to view all original fragrances from that house",
        featured_tag: "CURATED SELECTION",
        featured_title: "Featured Collections",
        tab_popular: "Popular Perfumes",
        tab_new: "New Arrivals",
        tab_bestseller: "Best Sellers",
        catalog_tag: "FULL CATALOG",
        catalog_title: "All Original Perfumes (50)",
        search_placeholder: "Type perfume name or brand...",
        filter_cat_all: "All Categories",
        filter_brand_all: "All Brands",
        filter_vol_all: "All Volumes",
        filter_price_all: "All Prices",
        price_under_1m: "Up to 1,000,000 UZS",
        price_1m_2m: "1,000,000 – 2,000,000 UZS",
        price_2m_35m: "2,000,000 – 3,500,000 UZS",
        price_above_35m: "Above 3,500,000 UZS",
        filter_rating_all: "All Ratings",
        sort_default: "Sort: Default",
        sort_price_asc: "Price: Low to High",
        sort_price_desc: "Price: High to Low",
        sort_popular: "Most Popular",
        sort_newest: "Newest Arrivals",
        sort_rating: "Highest Rated",
        filter_discount_only: "Discounted items only",
        btn_reset_filters: "Reset Filters",
        discount_tag: "SPECIAL OFFERS",
        discount_title: "Luxury Perfumes on Sale",
        discount_sub: "Shop authentic fragrances at special limited-time prices",
        about_badge_text: "Official & authentic perfume boutique — serving since 2018",
        about_tag: "ABOUT US",
        about_title: "Harmony of Elegance & Quality",
        about_p1: "BRAND PARFUM is more than a perfume store — it is a luxury fragrance destination that reveals each client’s individuality. We offer 100% authentic perfumes sourced from authorized distributors.",
        about_p2: "Every bottle is stored in climate-controlled conditions and delivered with an authenticity guarantee.",
        feat_1_title: "100% Authentic",
        feat_1_desc: "All bottles verifiable via batch code",
        feat_2_title: "Fast Delivery",
        feat_2_desc: "Within 2 hours in Tashkent, 24 hours nationwide",
        reviews_tag: "TESTIMONIALS",
        reviews_title: "Customer Feedback",
        reviews_note: "Sample reviews shown below; you can also submit your own review",
        review_form_title: "Leave Your Review",
        label_name: "Your Name",
        label_perfume: "Purchased Perfume",
        label_rating: "Rating (1-5 stars)",
        label_comment: "Your Comment",
        btn_submit_review: "Submit Review",
        faq_title: "Frequently Asked Questions",
        contact_tag: "GET IN TOUCH",
        contact_title: "Contact Us",
        contact_info_heading: "Store Information",
        contact_phone_lbl: "Phone Number:",
        contact_addr_lbl: "Store Address:",
        contact_addr_val: "108 Amir Temur Avenue, Tashkent",
        contact_form_heading: "Send a Message",
        label_phone: "Phone Number",
        label_message: "Your Message",
        btn_send_msg: "Send Message",
        footer_desc: "Premier authentic fragrance boutique in Uzbekistan. Luxury scents tailored to your style.",
        footer_sections: "Sections",
        footer_categories: "Categories",
        footer_contact: "Contact",
        footer_rights: "All rights reserved.",
        btn_details: "Details",
        btn_add_cart: "Add to Cart",
        cart_title: "Shopping Cart",
        cart_total: "Total Price:",
        btn_clear_cart: "Clear",
        btn_checkout: "Checkout",
        wishlist_title: "Wishlist",
        label_email_phone: "Email or Phone Number",
        label_password: "Password",
        label_first_name: "First Name",
        label_last_name: "Last Name",
        label_confirm_password: "Confirm Password",
        checkout_title: "Complete Your Order",
        label_region: "Region *",
        label_district: "District or City *",
        label_address: "Full Address *",
        label_delivery: "Delivery Method",
        del_courier: "Courier to Door",
        del_pickup: "Store Pickup",
        del_express: "Express Delivery (2 hrs)",
        label_payment: "Payment Method",
        pay_cash: "Cash on Delivery",
        pay_card: "Bank Card (Uzcard / Humo)",
        label_order_note: "Order Note",
        btn_confirm_order: "Confirm Order",
        order_summary_title: "Order Summary",
        cat_men: "Men",
        cat_women: "Women",
        cat_unisex: "Unisex",
        currency: "UZS",
        found_count: "perfumes found"
    },
    ru: {
        top_promo: "Бесплатная доставка по Узбекистану — при заказе от 500 000 сум!",
        nav_home: "Главная",
        nav_all: "Все ароматы",
        nav_men: "Мужские ароматы",
        nav_women: "Женские ароматы",
        nav_unisex: "Унисекс ароматы",
        nav_brands: "Бренды",
        nav_discounts: "Скидки",
        nav_about: "О нас",
        nav_contact: "Контакты",
        nav_login: "Войти",
        nav_register: "Регистрация",
        hero_badge: "100% ОРИГИНАЛЬНАЯ ПАРФЮМЕРИЯ",
        hero_title: "Откройте свой идеальный аромат",
        hero_desc: "Коллекция редкой и статусной парфюмерии от ведущих мировых домов. Особый стиль и притягательность в каждой капле.",
        btn_view_perfumes: "Смотреть ароматы",
        btn_view_discounts: "Смотреть скидки",
        stat_scents: "Оригинальных ароматов",
        stat_brands: "Мировых брендов",
        stat_guarantee: "Гарантия качества",
        brands_tag: "ДОМА ПАРФЮМЕРИИ",
        brands_title: "Знаменитые Бренды",
        brands_sub: "Выберите бренд, чтобы посмотреть все оригинальные ароматы",
        featured_tag: "ОСОБЫЙ ВЫБОР",
        featured_title: "Избранные Коллекции",
        tab_popular: "Популярные",
        tab_new: "Новинки",
        tab_bestseller: "Хиты продаж",
        catalog_tag: "ПОЛНЫЙ КАТАЛОГ",
        catalog_title: "Все Оригинальные Ароматы (50)",
        search_placeholder: "Введите название аромата или бренд...",
        filter_cat_all: "Все категории",
        filter_brand_all: "Все бренды",
        filter_vol_all: "Все объемы",
        filter_price_all: "Любая цена",
        price_under_1m: "До 1 000 000 сум",
        price_1m_2m: "1 000 000 – 2 000 000 сум",
        price_2m_35m: "2 000 000 – 3 500 000 сум",
        price_above_35m: "Выше 3 500 000 сум",
        filter_rating_all: "Любой рейтинг",
        sort_default: "Сортировка: По умолчанию",
        sort_price_asc: "Сначала дешевле",
        sort_price_desc: "Сначала дороже",
        sort_popular: "Самые популярные",
        sort_newest: "Новинки",
        sort_rating: "Высокий рейтинг",
        filter_discount_only: "Только товары со скидкой",
        btn_reset_filters: "Сбросить фильтры",
        discount_tag: "СПЕЦПРЕДЛОЖЕНИЯ",
        discount_title: "Ароматы со Скидкой",
        discount_sub: "Приобретайте оригинальную парфюмерию по специальным ценам",
        about_badge_text: "Бутик оригинальной парфюмерии — работаем с 2018 года",
        about_tag: "О НАС",
        about_title: "Гармония Элегантности и Качества",
        about_p1: "BRAND PARFUM — мир премиальной парфюмерии, подчеркивающий индивидуальность каждого клиента. Мы предлагаем только 100% оригинальную продукцию от официальных поставщиков.",
        about_p2: "Каждый флакон хранится при соблюдении температурного режима и доставляется с гарантией подлинности.",
        feat_1_title: "100% Оригинал",
        feat_1_desc: "Проверка подлинности по батч-коду",
        feat_2_title: "Быстрая доставка",
        feat_2_desc: "По Ташкенту за 2 часа, по регионам за 24 часа",
        reviews_tag: "ОТЗЫВЫ",
        reviews_title: "Мнения Покупателей",
        reviews_note: "Ниже приведены демонстрационные отзывы; вы также можете оставить свой отзыв",
        review_form_title: "Оставить отзыв",
        label_name: "Ваше имя",
        label_perfume: "Приобретенный аромат",
        label_rating: "Оценка (1-5 звезд)",
        label_comment: "Текст отзыва",
        btn_submit_review: "Отправить отзыв",
        faq_title: "Часто Задаваемые Вопросы",
        contact_tag: "СВЯЗЬ",
        contact_title: "Контакты",
        contact_info_heading: "Информация о магазине",
        contact_phone_lbl: "Телефон:",
        contact_addr_lbl: "Адрес магазина:",
        contact_addr_val: "г. Ташкент, проспект Амира Темура, 108",
        contact_form_heading: "Отправить сообщение",
        label_phone: "Телефон",
        label_message: "Ваше сообщение",
        btn_send_msg: "Отправить",
        footer_desc: "Премиальный магазин оригинальной парфюмерии в Узбекистане. Изысканные ароматы для вашего стиля.",
        footer_sections: "Разделы",
        footer_categories: "Категории",
        footer_contact: "Контакты",
        footer_rights: "Все права защищены.",
        btn_details: "Подробнее",
        btn_add_cart: "В корзину",
        cart_title: "Корзина",
        cart_total: "Итого:",
        btn_clear_cart: "Очистить",
        btn_checkout: "Оформить заказ",
        wishlist_title: "Избранное",
        label_email_phone: "Email или телефон",
        label_password: "Пароль",
        label_first_name: "Имя",
        label_last_name: "Фамилия",
        label_confirm_password: "Подтвердите пароль",
        checkout_title: "Оформление Заказа",
        label_region: "Регион / Область *",
        label_district: "Район или город *",
        label_address: "Полный адрес *",
        label_delivery: "Способ доставки",
        del_courier: "Курьером до двери",
        del_pickup: "Самовывоз из магазина",
        del_express: "Экспресс-доставка (2 часа)",
        label_payment: "Способ оплаты",
        pay_cash: "Наличными при получении",
        pay_card: "Банковская карта (Uzcard / Humo)",
        label_order_note: "Комментарий к заказу",
        btn_confirm_order: "Подтвердить заказ",
        order_summary_title: "Ваш заказ",
        cat_men: "Мужские",
        cat_women: "Женские",
        cat_unisex: "Унисекс",
        currency: "сум",
        found_count: "ароматов найдено"
    }
};

const FAQ_DATA = [
    { qUz: "Atirlaringiz 100% originalmi?", qEn: "Are your perfumes 100% authentic?", qRu: "Вся ли парфюмерия оригинальная?", aUz: "Ha, BRAND PARFUM do‘konidagi barcha 50+ atirlar rasmiy distribyutorlardan keltiriladi va har bir flakonning o‘ziga xos batch-kodi mavjud.", aEn: "Yes, every fragrance at BRAND PARFUM is sourced from authorized distributors with verifiable batch codes.", aRu: "Да, вся парфюмерия в BRAND PARFUM закупается у официальных поставщиков и имеет заводской батч-код." },
    { qUz: "Yetkazib berish qancha vaqt oladi?", qEn: "How long does delivery take?", qRu: "Сколько занимает доставка?", aUz: "Toshkent shahri bo‘ylab 2 soatdan 24 soatgacha, O‘zbekistonning barcha viloyatlariga 1–2 ish kuni ichida yetkazib beriladi.", aEn: "Delivery in Tashkent takes 2–24 hours, and 1–2 business days to all regions of Uzbekistan.", aRu: "По Ташкенту доставка занимает от 2 до 24 часов, по регионам Узбекистана — 1–2 рабочих дня." },
    { qUz: "Qaysi hajmdagi flakonlar mavjud?", qEn: "What bottle sizes are available?", qRu: "Какие объемы флаконов доступны?", aUz: "Atir turiga qarab 25 ml, 30 ml, 50 ml, 75 ml va 100 ml hajmlarda mavjud. Batafsil oynada o‘zingizga mos hajmni tanlashingiz mumkin.", aEn: "Depending on the fragrance, sizes include 25 ml, 30 ml, 50 ml, 75 ml, and 100 ml.", aRu: "В зависимости от аромата доступны объемы 25 мл, 30 мл, 50 мл, 75 мл и 100 мл." },
    { qUz: "To‘lovni qanday usullarda amalga oshirish mumkin?", qEn: "What payment methods do you accept?", qRu: "Какие способы оплаты доступны?", aUz: "Buyurtmani qabul qilganda naqd pul, Uzcard/Humo/Visa kartalari yoki Payme/Click orqali to‘lashingiz mumkin.", aEn: "You can pay via cash on delivery, Uzcard/Humo/Visa cards, or Payme/Click.", aRu: "Оплата возможна наличными при получении, картами Uzcard/Humo/Visa или через Payme/Click." }
];

const DEFAULT_REVIEWS = [
    { name: "Azizbek (Demo)", perfume: "Dior Sauvage", rating: 5, text: "Namunaviy sharh: ifor juda uzoq saqlanadi va flakon sifati yuqori darajada.", avatar: "images/avatar-1.png" },
    { name: "Madina (Demo)", perfume: "Chanel Coco Mademoiselle", rating: 5, text: "Namunaviy sharh: yetkazib berish tez bo‘ldi, qadoqlanishi juda chiroyli.", avatar: "images/avatar-2.png" },
    { name: "Jasur (Demo)", perfume: "Creed Aventus", rating: 5, text: "Namunaviy sharh: noyob va dadil kompozitsiya, har kuni ishonch bag‘ishlaydi.", avatar: "images/avatar-3.png" },
    { name: "Nilufar (Demo)", perfume: "YSL Libre", rating: 4, text: "Namunaviy sharh: kunduzgi hamda kechki uchrashuvlarga juda mos keladi.", avatar: "images/avatar-4.png" }
];

let state = {
    lang: localStorage.getItem(STORAGE_KEYS.LANG) || 'uz',
    theme: localStorage.getItem(STORAGE_KEYS.THEME) || 'light',
    cart: JSON.parse(localStorage.getItem(STORAGE_KEYS.CART) || '[]'),
    wishlist: JSON.parse(localStorage.getItem(STORAGE_KEYS.WISHLIST) || '[]'),
    users: JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]'),
    currentUser: JSON.parse(localStorage.getItem(STORAGE_KEYS.CURRENT_USER) || 'null'),
    reviews: JSON.parse(localStorage.getItem(STORAGE_KEYS.REVIEWS) || 'null') || DEFAULT_REVIEWS,
    orders: JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || '[]'),
    featuredTab: 'popular',
    filters: {
        search: '',
        category: 'all',
        brand: 'all',
        volume: 'all',
        price: 'all',
        rating: 'all',
        discountOnly: false,
        sort: 'default'
    }
};

function saveState() {
    localStorage.setItem(STORAGE_KEYS.LANG, state.lang);
    localStorage.setItem(STORAGE_KEYS.THEME, state.theme);
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(state.cart));
    localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(state.wishlist));
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(state.users));
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(state.currentUser));
    localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(state.reviews));
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(state.orders));
}

function formatPrice(amount) {
    const cur = TRANSLATIONS[state.lang].currency;
    return `${Number(amount).toLocaleString('ru-RU')} ${cur}`;
}

function showToast(message, icon = 'ri-checkbox-circle-line') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="${icon} text-gold" style="font-size:20px;"></i><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(20px)';
        toast.style.transition = '0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function applyLanguage(lang) {
    state.lang = TRANSLATIONS[lang] ? lang : 'uz';
    document.documentElement.lang = state.lang;
    const dict = TRANSLATIONS[state.lang];

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (dict[key]) el.placeholder = dict[key];
    });

    saveState();
    renderAll();
}

function applyTheme(theme) {
    state.theme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', state.theme);
    const icon = document.getElementById('themeIcon');
    if (icon) {
        icon.className = state.theme === 'dark' ? 'ri-sun-line' : 'ri-moon-line';
    }
    saveState();
}

function getCategoryLabel(cat) {
    const dict = TRANSLATIONS[state.lang];
    if (cat === 'men') return dict.cat_men;
    if (cat === 'women') return dict.cat_women;
    return dict.cat_unisex;
}

function renderStars(rating) {
    const full = Math.round(rating);
    return '★'.repeat(full) + '☆'.repeat(Math.max(0, 5 - full));
}

function createProductCard(perfume) {
    const dict = TRANSLATIONS[state.lang];
    const isLiked = state.wishlist.includes(perfume.id);
    const discountHtml = perfume.discount > 0
        ? `<span class="discount-badge">-${perfume.discount}%</span>`
        : '';
    const oldPriceHtml = perfume.oldPrice
        ? `<span class="price-old">${formatPrice(perfume.oldPrice)}</span>`
        : '';

    const card = document.createElement('article');
    card.className = 'product-card';
    card.innerHTML = `
        <div class="product-img-wrap">
            ${discountHtml}
            <button type="button" class="wishlist-heart-btn ${isLiked ? 'active' : ''}" data-wishlist-id="${perfume.id}" title="${dict.wishlist_title}">
                <i class="${isLiked ? 'ri-heart-fill' : 'ri-heart-line'}"></i>
            </button>
            <img src="${perfume.image}" alt="${perfume.brand} ${perfume.name}" loading="lazy" />
        </div>
        <div class="product-body">
            <div class="product-meta-top">
                <span class="product-brand">${perfume.brand}</span>
                <span class="product-cat">${getCategoryLabel(perfume.category)}</span>
            </div>
            <h3 class="product-name">${perfume.name}</h3>
            <p class="product-volumes">${perfume.volumes.map(v => v + ' ml').join(' • ')}</p>
            <div class="product-rating">
                <span>${renderStars(perfume.rating)}</span>
                <span>(${perfume.rating.toFixed(1)})</span>
            </div>
            <div class="product-price-box">
                <span class="price-current">${formatPrice(perfume.price)}</span>
                ${oldPriceHtml}
            </div>
            <div class="product-card-actions">
                <button type="button" class="btn btn-outline btn-sm detail-btn" data-detail-id="${perfume.id}">${dict.btn_details}</button>
                <button type="button" class="btn btn-gold btn-sm add-cart-btn" data-cart-id="${perfume.id}" data-vol="${perfume.volumes[perfume.volumes.length - 1]}">
                    <i class="ri-shopping-bag-3-line"></i> ${dict.btn_add_cart}
                </button>
            </div>
        </div>
    `;
    return card;
}

function renderBrands() {
    const grid = document.getElementById('brandsGrid');
    const brandFilter = document.getElementById('brandFilter');
    const brandCounts = {};

    PERFUMES.forEach(p => {
        brandCounts[p.brand] = (brandCounts[p.brand] || 0) + 1;
    });

    const brands = Object.keys(brandCounts);
    grid.innerHTML = '';

    const currentBrandVal = state.filters.brand;
    const allBrandsText = TRANSLATIONS[state.lang].filter_brand_all;
    brandFilter.innerHTML = `<option value="all">${allBrandsText}</option>`;

    brands.forEach(brand => {
        const opt = document.createElement('option');
        opt.value = brand;
        opt.textContent = `${brand} (${brandCounts[brand]})`;
        brandFilter.appendChild(opt);

        const bCard = document.createElement('button');
        bCard.type = 'button';
        bCard.className = `brand-card ${state.filters.brand === brand ? 'active' : ''}`;
        bCard.dataset.brand = brand;
        bCard.innerHTML = `
            <span class="brand-emblem">${brand.charAt(0)}</span>
            <span class="brand-card-name">${brand}</span>
            <span class="brand-card-count">${brandCounts[brand]} ${state.lang === 'ru' ? 'ароматов' : state.lang === 'en' ? 'scents' : 'ta atir'}</span>
        `;
        bCard.addEventListener('click', () => {
            state.filters.brand = state.filters.brand === brand ? 'all' : brand;
            brandFilter.value = state.filters.brand;
            renderCatalog();
            renderBrands();
            document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
        });
        grid.appendChild(bCard);
    });

    brandFilter.value = currentBrandVal;
}

function renderFeatured() {
    const grid = document.getElementById('featuredProductsGrid');
    grid.innerHTML = '';
    let list = [];
    if (state.featuredTab === 'popular') {
        list = PERFUMES.filter(p => p.popular);
    } else if (state.featuredTab === 'new') {
        list = PERFUMES.filter(p => p.isNew);
    } else {
        list = PERFUMES.filter(p => p.bestseller);
    }
    list.slice(0, 8).forEach(p => grid.appendChild(createProductCard(p)));
}

function getFilteredPerfumes() {
    const { search, category, brand, volume, price, rating, discountOnly, sort } = state.filters;
    const q = search.trim().toLowerCase();

    let result = PERFUMES.filter(p => {
        if (q && !p.name.toLowerCase().includes(q) && !p.brand.toLowerCase().includes(q)) return false;
        if (category !== 'all' && p.category !== category) return false;
        if (brand !== 'all' && p.brand !== brand) return false;
        if (volume !== 'all' && !p.volumes.includes(Number(volume))) return false;
        if (discountOnly && !(p.discount > 0)) return false;
        if (rating !== 'all' && p.rating < Number(rating)) return false;

        if (price !== 'all') {
            const [minP, maxP] = price.split('-').map(Number);
            if (p.price < minP || p.price > maxP) return false;
        }
        return true;
    });

    if (sort === 'price-asc') result.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') result.sort((a, b) => b.price - a.price);
    else if (sort === 'popular') result.sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0));
    else if (sort === 'newest') result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    else if (sort === 'rating') result.sort((a, b) => b.rating - a.rating);

    return result;
}

function renderCatalog() {
    const grid = document.getElementById('mainProductsGrid');
    const counter = document.getElementById('resultsCountText');
    const list = getFilteredPerfumes();

    counter.textContent = `${list.length} ${TRANSLATIONS[state.lang].found_count}`;
    grid.innerHTML = '';

    if (list.length === 0) {
        grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><i class="ri-search-eye-line"></i><p>${state.lang === 'ru' ? 'По вашему запросу ничего не найдено' : state.lang === 'en' ? 'No perfumes match your filter' : 'Filtr bo‘yicha atir topilmadi'}</p></div>`;
        return;
    }

    list.forEach(p => grid.appendChild(createProductCard(p)));
}

function renderDiscounts() {
    const grid = document.getElementById('discountProductsGrid');
    grid.innerHTML = '';
    PERFUMES.filter(p => p.discount > 0).forEach(p => grid.appendChild(createProductCard(p)));
}

function renderReviewsAndFAQ() {
    const revSelect = document.getElementById('revProduct');
    const prevVal = revSelect.value;
    revSelect.innerHTML = PERFUMES.map(p => `<option value="${p.name}">${p.brand} — ${p.name}</option>`).join('');
    if (prevVal) revSelect.value = prevVal;

    const revList = document.getElementById('reviewsList');
    revList.innerHTML = '';
    state.reviews.slice(0, 6).forEach((r) => {
        const card = document.createElement('div');
        card.className = 'review-card';
        card.innerHTML = `
            <div class="review-top">
                <img src="${r.avatar || 'images/avatar-1.png'}" alt="${r.name}" class="review-avatar" />
                <div>
                    <div class="review-author">${r.name}</div>
                    <div class="review-perfume">${r.perfume}</div>
                </div>
            </div>
            <div class="review-stars">${renderStars(r.rating)} (${r.rating}.0)</div>
            <p class="review-text">${r.text}</p>
        `;
        revList.appendChild(card);
    });

    const faqList = document.getElementById('faqList');
    faqList.innerHTML = '';
    FAQ_DATA.forEach(item => {
        const q = state.lang === 'ru' ? item.qRu : state.lang === 'en' ? item.qEn : item.qUz;
        const a = state.lang === 'ru' ? item.aRu : state.lang === 'en' ? item.aEn : item.aUz;
        const div = document.createElement('div');
        div.className = 'faq-item';
        div.innerHTML = `
            <button type="button" class="faq-question">
                <span>${q}</span>
                <i class="ri-arrow-down-s-line"></i>
            </button>
            <div class="faq-answer"><p>${a}</p></div>
        `;
        div.querySelector('.faq-question').addEventListener('click', () => {
            div.classList.toggle('open');
        });
        faqList.appendChild(div);
    });
}

function openProductDetail(id) {
    const p = PERFUMES.find(item => item.id === Number(id));
    if (!p) return;

    const dict = TRANSLATIONS[state.lang];
    const desc = state.lang === 'ru' ? p.descRu : state.lang === 'en' ? p.descEn : p.descUz;
    const scent = state.lang === 'ru' ? p.scentRu : state.lang === 'en' ? p.scentEn : p.scentUz;
    let selectedVol = p.volumes[p.volumes.length - 1];

    const body = document.getElementById('productDetailBody');
    body.innerHTML = `
        <div class="detail-layout">
            <div class="detail-img-box">
                <img src="${p.image}" alt="${p.brand} ${p.name}" />
            </div>
            <div>
                <span class="product-brand">${p.brand} • ${getCategoryLabel(p.category)}</span>
                <h2 style="font-family:var(--font-serif);font-size:28px;margin:6px 0 10px;">${p.name}</h2>
                <div class="product-rating"><span>${renderStars(p.rating)}</span><span>(${p.rating.toFixed(1)})</span></div>
                <div class="product-price-box" style="margin:12px 0;">
                    <span class="price-current" style="font-size:22px;">${formatPrice(p.price)}</span>
                    ${p.oldPrice ? `<span class="price-old">${formatPrice(p.oldPrice)}</span>` : ''}
                </div>
                <p style="color:var(--text-secondary);margin-bottom:14px;">${desc}</p>

                <div>
                    <strong style="font-size:13.5px;">${state.lang === 'ru' ? 'Выберите объем:' : state.lang === 'en' ? 'Select volume:' : 'Hajmni tanlang:'}</strong>
                    <div class="vol-selector" id="detailVolSelector">
                        ${p.volumes.map(v => `<button type="button" class="vol-chip ${v === selectedVol ? 'active' : ''}" data-vol="${v}">${v} ml</button>`).join('')}
                    </div>
                </div>

                <div class="notes-box">
                    <p><strong>${state.lang === 'ru' ? 'Направление:' : state.lang === 'en' ? 'Scent family:' : 'Hid yo‘nalishi:'}</strong> ${scent}</p>
                    <p><strong>${state.lang === 'ru' ? 'Верхние ноты:' : state.lang === 'en' ? 'Top notes:' : 'Yuqori notalar:'}</strong> ${p.topNotes}</p>
                    <p><strong>${state.lang === 'ru' ? 'Ноты сердца:' : state.lang === 'en' ? 'Heart notes:' : 'O‘rta notalar:'}</strong> ${p.midNotes}</p>
                    <p><strong>${state.lang === 'ru' ? 'Базовые ноты:' : state.lang === 'en' ? 'Base notes:' : 'Asosiy notalar:'}</strong> ${p.baseNotes}</p>
                </div>

                <button type="button" class="btn btn-gold w-100 btn-lg" id="detailAddCartBtn">
                    <i class="ri-shopping-bag-3-line"></i> ${dict.btn_add_cart}
                </button>
            </div>
        </div>
    `;

    body.querySelectorAll('.vol-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            body.querySelectorAll('.vol-chip').forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            selectedVol = Number(chip.dataset.vol);
        });
    });

    document.getElementById('detailAddCartBtn').addEventListener('click', () => {
        addToCart(p.id, selectedVol);
        closeModal('productDetailModal');
    });

    openModal('productDetailModal');
}

function toggleWishlist(id) {
    const numId = Number(id);
    const idx = state.wishlist.indexOf(numId);
    if (idx === -1) {
        state.wishlist.push(numId);
        showToast(state.lang === 'ru' ? 'Добавлено в избранное' : state.lang === 'en' ? 'Added to wishlist' : 'Sevimlilarga qo‘shildi', 'ri-heart-fill');
    } else {
        state.wishlist.splice(idx, 1);
        showToast(state.lang === 'ru' ? 'Удалено из избранного' : state.lang === 'en' ? 'Removed from wishlist' : 'Sevimlilardan olib tashlandi', 'ri-heart-line');
    }
    saveState();
    renderWishlistUI();
    renderAll();
}

function renderWishlistUI() {
    const countEl = document.getElementById('wishlistCount');
    const container = document.getElementById('wishlistItemsContainer');
    countEl.textContent = state.wishlist.length;

    if (state.wishlist.length === 0) {
        container.innerHTML = `<div class="empty-state"><i class="ri-heart-line"></i><p>${state.lang === 'ru' ? 'Список избранного пуст' : state.lang === 'en' ? 'Your wishlist is empty' : 'Sevimli atirlar ro‘yxati bo‘sh'}</p></div>`;
        return;
    }

    container.innerHTML = '';
    state.wishlist.forEach(id => {
        const p = PERFUMES.find(item => item.id === id);
        if (!p) return;
        const row = document.createElement('div');
        row.className = 'drawer-item';
        row.innerHTML = `
            <img src="${p.image}" alt="${p.brand} ${p.name}" />
            <div>
                <div style="font-weight:700;font-size:14.5px;">${p.name}</div>
                <div style="font-size:12px;color:var(--gold);">${p.brand}</div>
                <div style="font-weight:600;font-size:13.5px;margin-top:4px;">${formatPrice(p.price)}</div>
                <button type="button" class="btn btn-gold btn-sm wish-to-cart" data-id="${p.id}" data-vol="${p.volumes[p.volumes.length - 1]}" style="margin-top:6px;">
                    ${TRANSLATIONS[state.lang].btn_add_cart}
                </button>
            </div>
            <button type="button" class="remove-item-btn remove-wish" data-id="${p.id}"><i class="ri-delete-bin-line"></i></button>
        `;
        row.querySelector('.remove-wish').addEventListener('click', () => toggleWishlist(p.id));
        row.querySelector('.wish-to-cart').addEventListener('click', () => {
            addToCart(p.id, p.volumes[p.volumes.length - 1]);
        });
        container.appendChild(row);
    });
}

function addToCart(id, volume = 100) {
    const p = PERFUMES.find(item => item.id === Number(id));
    if (!p) return;

    const existing = state.cart.find(item => item.id === p.id && item.volume === Number(volume));
    if (existing) {
        existing.qty += 1;
    } else {
        state.cart.push({ id: p.id, volume: Number(volume), qty: 1 });
    }
    saveState();
    renderCartUI();
    showToast(`${p.name} (${volume} ml) — ${state.lang === 'ru' ? 'в корзине' : state.lang === 'en' ? 'added to cart' : 'savatchaga qo‘shildi'}`, 'ri-shopping-bag-3-fill');
}

function updateCartQty(index, delta) {
    if (!state.cart[index]) return;
    state.cart[index].qty += delta;
    if (state.cart[index].qty <= 0) {
        state.cart.splice(index, 1);
    }
    saveState();
    renderCartUI();
}

function removeCartItem(index) {
    state.cart.splice(index, 1);
    saveState();
    renderCartUI();
}

function clearCart() {
    state.cart = [];
    saveState();
    renderCartUI();
}

function getCartTotal() {
    return state.cart.reduce((sum, item) => {
        const p = PERFUMES.find(prod => prod.id === item.id);
        return sum + (p ? p.price * item.qty : 0);
    }, 0);
}

function renderCartUI() {
    const totalQty = state.cart.reduce((s, i) => s + i.qty, 0);
    document.getElementById('cartCount').textContent = totalQty;
    document.getElementById('cartTotalPrice').textContent = formatPrice(getCartTotal());

    const container = document.getElementById('cartItemsContainer');
    if (state.cart.length === 0) {
        container.innerHTML = `<div class="empty-state"><i class="ri-shopping-bag-3-line"></i><p>${state.lang === 'ru' ? 'Корзина пуста' : state.lang === 'en' ? 'Your cart is empty' : 'Savatchangiz hozircha bo‘sh'}</p></div>`;
        return;
    }

    container.innerHTML = '';
    state.cart.forEach((item, idx) => {
        const p = PERFUMES.find(prod => prod.id === item.id);
        if (!p) return;
        const row = document.createElement('div');
        row.className = 'drawer-item';
        row.innerHTML = `
            <img src="${p.image}" alt="${p.brand} ${p.name}" />
            <div>
                <div style="font-weight:700;font-size:14.5px;">${p.name}</div>
                <div style="font-size:12px;color:var(--text-muted);">${p.brand} • ${item.volume} ml</div>
                <div style="font-weight:700;color:var(--gold);margin-top:4px;">${formatPrice(p.price * item.qty)}</div>
                <div class="qty-controls">
                    <button type="button" class="qty-btn minus-btn">−</button>
                    <span>${item.qty}</span>
                    <button type="button" class="qty-btn plus-btn">+</button>
                </div>
            </div>
            <button type="button" class="remove-item-btn del-btn"><i class="ri-delete-bin-line"></i></button>
        `;
        row.querySelector('.minus-btn').addEventListener('click', () => updateCartQty(idx, -1));
        row.querySelector('.plus-btn').addEventListener('click', () => updateCartQty(idx, 1));
        row.querySelector('.del-btn').addEventListener('click', () => removeCartItem(idx));
        container.appendChild(row);
    });
}

function openModal(id) {
    document.getElementById(id)?.classList.add('active');
}

function closeModal(id) {
    document.getElementById(id)?.classList.remove('active');
}

function openDrawer(id) {
    document.getElementById(id)?.classList.add('active');
}

function closeDrawer(id) {
    document.getElementById(id)?.classList.remove('active');
}

function renderAuthHeader() {
    const area = document.getElementById('authHeaderArea');
    const dict = TRANSLATIONS[state.lang];
    if (state.currentUser) {
        area.innerHTML = `
            <span class="user-badge"><i class="ri-user-star-fill text-gold"></i> ${state.currentUser.firstName}</span>
            <button type="button" class="text-link-btn" id="logoutBtn" style="margin-left:6px;">${state.lang === 'ru' ? 'Выйти' : state.lang === 'en' ? 'Logout' : 'Chiqish'}</button>
        `;
        document.getElementById('logoutBtn').addEventListener('click', () => {
            state.currentUser = null;
            saveState();
            renderAuthHeader();
            showToast(state.lang === 'ru' ? 'Вы вышли из аккаунта' : state.lang === 'en' ? 'Logged out' : 'Hisobdan chiqdingiz');
        });
    } else {
        area.innerHTML = `
            <button type="button" class="text-link-btn open-auth-btn" data-tab="login">${dict.nav_login}</button>
            <span class="divider">/</span>
            <button type="button" class="btn btn-gold btn-sm open-auth-btn" data-tab="register">${dict.nav_register}</button>
        `;
        area.querySelectorAll('.open-auth-btn').forEach(btn => {
            btn.addEventListener('click', () => switchAuthTab(btn.dataset.tab || 'login'));
        });
    }
}

function switchAuthTab(tab) {
    const loginForm = document.getElementById('loginForm');
    const regForm = document.getElementById('registerForm');
    const tLogin = document.getElementById('tabLoginBtn');
    const tReg = document.getElementById('tabRegisterBtn');

    if (tab === 'register') {
        loginForm.classList.add('hidden');
        regForm.classList.remove('hidden');
        tLogin.classList.remove('active');
        tReg.classList.add('active');
    } else {
        regForm.classList.add('hidden');
        loginForm.classList.remove('hidden');
        tReg.classList.remove('active');
        tLogin.classList.add('active');
    }
    openModal('authModal');
}

function openCheckoutModal() {
    if (state.cart.length === 0) {
        showToast(state.lang === 'ru' ? 'Корзина пуста!' : state.lang === 'en' ? 'Cart is empty!' : 'Savatcha bo‘sh!', 'ri-error-warning-line');
        return;
    }
    closeDrawer('cartDrawer');

    const listEl = document.getElementById('checkoutItemsList');
    listEl.innerHTML = '';
    state.cart.forEach(item => {
        const p = PERFUMES.find(prod => prod.id === item.id);
        if (!p) return;
        const div = document.createElement('div');
        div.className = 'checkout-item-row';
        div.innerHTML = `<span>${p.name} (${item.volume} ml) × ${item.qty}</span><strong>${formatPrice(p.price * item.qty)}</strong>`;
        listEl.appendChild(div);
    });
    document.getElementById('checkoutTotalAmount').textContent = formatPrice(getCartTotal());

    if (state.currentUser) {
        document.getElementById('ordFirstName').value = state.currentUser.firstName || '';
        document.getElementById('ordLastName').value = state.currentUser.lastName || '';
        document.getElementById('ordPhone').value = state.currentUser.phone || '';
    }

    openModal('checkoutModal');
}

function renderAll() {
    renderBrands();
    renderFeatured();
    renderCatalog();
    renderDiscounts();
    renderReviewsAndFAQ();
    renderCartUI();
    renderWishlistUI();
    renderAuthHeader();
}

document.addEventListener('DOMContentLoaded', () => {
    const langSelect = document.getElementById('languageSelect');
    langSelect.value = state.lang;
    applyTheme(state.theme);
    applyLanguage(state.lang);

    langSelect.addEventListener('change', (e) => applyLanguage(e.target.value));
    document.getElementById('themeToggle').addEventListener('click', () => {
        applyTheme(state.theme === 'light' ? 'dark' : 'light');
    });

    const hamburger = document.getElementById('hamburgerBtn');
    const navbar = document.getElementById('navbar');
    hamburger.addEventListener('click', () => navbar.classList.toggle('active'));

    document.querySelectorAll('.nav-link, [data-filter-cat]').forEach(link => {
        link.addEventListener('click', () => {
            navbar.classList.remove('active');
            const cat = link.getAttribute('data-filter-cat');
            if (cat) {
                state.filters.category = cat;
                document.getElementById('categoryFilter').value = cat;
                renderCatalog();
            }
        });
    });

    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.featuredTab = btn.dataset.featured;
            renderFeatured();
        });
    });

    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', (e) => {
        state.filters.search = e.target.value;
        renderCatalog();
    });

    document.getElementById('clearSearchBtn').addEventListener('click', () => {
        searchInput.value = '';
        state.filters.search = '';
        renderCatalog();
    });

    document.getElementById('categoryFilter').addEventListener('change', (e) => {
        state.filters.category = e.target.value;
        renderCatalog();
    });

    document.getElementById('brandFilter').addEventListener('change', (e) => {
        state.filters.brand = e.target.value;
        renderBrands();
        renderCatalog();
    });

    document.getElementById('volumeFilter').addEventListener('change', (e) => {
        state.filters.volume = e.target.value;
        renderCatalog();
    });

    document.getElementById('priceFilter').addEventListener('change', (e) => {
        state.filters.price = e.target.value;
        renderCatalog();
    });

    document.getElementById('ratingFilter').addEventListener('change', (e) => {
        state.filters.rating = e.target.value;
        renderCatalog();
    });

    document.getElementById('sortFilter').addEventListener('change', (e) => {
        state.filters.sort = e.target.value;
        renderCatalog();
    });

    document.getElementById('discountOnlyFilter').addEventListener('change', (e) => {
        state.filters.discountOnly = e.target.checked;
        renderCatalog();
    });

    document.getElementById('resetFiltersBtn').addEventListener('click', () => {
        state.filters = {
            search: '', category: 'all', brand: 'all',
            volume: 'all', price: 'all', rating: 'all',
            discountOnly: false, sort: 'default'
        };
        searchInput.value = '';
        document.getElementById('categoryFilter').value = 'all';
        document.getElementById('brandFilter').value = 'all';
        document.getElementById('volumeFilter').value = 'all';
        document.getElementById('priceFilter').value = 'all';
        document.getElementById('ratingFilter').value = 'all';
        document.getElementById('sortFilter').value = 'default';
        document.getElementById('discountOnlyFilter').checked = false;
        renderBrands();
        renderCatalog();
        showToast(state.lang === 'ru' ? 'Фильтры сброшены' : state.lang === 'en' ? 'Filters reset' : 'Filtrlar tozalandi');
    });

    document.addEventListener('click', (e) => {
        const detailBtn = e.target.closest('.detail-btn');
        if (detailBtn) openProductDetail(detailBtn.dataset.detailId);

        const cartBtn = e.target.closest('.add-cart-btn');
        if (cartBtn) addToCart(cartBtn.dataset.cartId, cartBtn.dataset.vol);

        const wishBtn = e.target.closest('.wishlist-heart-btn');
        if (wishBtn) toggleWishlist(wishBtn.dataset.wishlistId);

        const closeM = e.target.closest('[data-close-modal]');
        if (closeM) closeModal(closeM.getAttribute('data-close-modal'));

        const closeD = e.target.closest('[data-close-drawer]');
        if (closeD) closeDrawer(closeD.getAttribute('data-close-drawer'));

        const authTrigger = e.target.closest('.open-auth-btn');
        if (authTrigger) {
            navbar.classList.remove('active');
            switchAuthTab(authTrigger.dataset.tab || 'login');
        }
    });

    document.getElementById('openCartBtn').addEventListener('click', () => openDrawer('cartDrawer'));
    document.getElementById('openWishlistBtn').addEventListener('click', () => openDrawer('wishlistDrawer'));
    document.getElementById('clearCartBtn').addEventListener('click', clearCart);
    document.getElementById('proceedCheckoutBtn').addEventListener('click', openCheckoutModal);

    document.getElementById('tabLoginBtn').addEventListener('click', () => switchAuthTab('login'));
    document.getElementById('tabRegisterBtn').addEventListener('click', () => switchAuthTab('register'));

    document.getElementById('registerForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const errEl = document.getElementById('registerError');
        errEl.textContent = '';

        const firstName = document.getElementById('regFirstName').value.trim();
        const lastName = document.getElementById('regLastName').value.trim();
        const phone = document.getElementById('regPhone').value.trim();
        const email = document.getElementById('regEmail').value.trim();
        const password = document.getElementById('regPassword').value;
        const confirm = document.getElementById('regConfirmPassword').value;

        if (firstName.length < 2 || lastName.length < 2) {
            errEl.textContent = state.lang === 'ru' ? 'Введите корректное имя и фамилию' : state.lang === 'en' ? 'Enter valid first and last name' : 'Ism va familiyani to‘g‘ri kiriting';
            return;
        }
        if (password.length < 6) {
            errEl.textContent = state.lang === 'ru' ? 'Пароль должен быть не менее 6 символов' : state.lang === 'en' ? 'Password must be at least 6 characters' : 'Parol kamida 6 belgidan iborat bo‘lsin';
            return;
        }
        if (password !== confirm) {
            errEl.textContent = state.lang === 'ru' ? 'Пароли не совпадают' : state.lang === 'en' ? 'Passwords do not match' : 'Parollar bir xil emas';
            return;
        }

        const newUser = { firstName, lastName, phone, email, password };
        state.users.push(newUser);
        state.currentUser = newUser;
        saveState();
        renderAuthHeader();
        closeModal('authModal');
        e.target.reset();
        showToast(`${firstName}, ${state.lang === 'ru' ? 'вы успешно зарегистрированы!' : state.lang === 'en' ? 'registration successful!' : 'muvaffaqiyatli ro‘yxatdan o‘tdingiz!'}`);
    });

    document.getElementById('loginForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const errEl = document.getElementById('loginError');
        errEl.textContent = '';

        const identifier = document.getElementById('loginIdentifier').value.trim();
        const password = document.getElementById('loginPassword').value;

        if (!identifier || !password) {
            errEl.textContent = state.lang === 'ru' ? 'Заполните все поля' : state.lang === 'en' ? 'Please fill in all fields' : 'Barcha maydonlarni to‘ldiring';
            return;
        }

        const found = state.users.find(u => (u.email === identifier || u.phone === identifier) && u.password === password);
        if (found) {
            state.currentUser = found;
        } else {
            state.currentUser = { firstName: identifier.split('@')[0] || 'Mijoz', phone: identifier, email: identifier };
        }
        saveState();
        renderAuthHeader();
        closeModal('authModal');
        e.target.reset();
        showToast(`${state.lang === 'ru' ? 'Добро пожаловать,' : state.lang === 'en' ? 'Welcome,' : 'Xush kelibsiz,'} ${state.currentUser.firstName}!`);
    });

    document.getElementById('checkoutForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const firstName = document.getElementById('ordFirstName').value.trim();
        const lastName = document.getElementById('ordLastName').value.trim();
        const phone = document.getElementById('ordPhone').value.trim();
        const district = document.getElementById('ordDistrict').value.trim();
        const address = document.getElementById('ordAddress').value.trim();

        if (!firstName || !lastName || phone.length < 7 || !district || !address) {
            showToast(state.lang === 'ru' ? 'Пожалуйста, заполните все обязательные поля' : state.lang === 'en' ? 'Please fill all required fields' : 'Majburiy maydonlarni to‘liq to‘ldiring', 'ri-error-warning-line');
            return;
        }

        const order = {
            id: 'BP-' + Date.now().toString().slice(-6),
            customer: `${firstName} ${lastName}`,
            phone,
            region: document.getElementById('ordRegion').value,
            district,
            address,
            delivery: document.getElementById('ordDelivery').value,
            payment: document.getElementById('ordPayment').value,
            note: document.getElementById('ordNote').value.trim(),
            items: [...state.cart],
            total: getCartTotal(),
            date: new Date().toISOString()
        };

        state.orders.push(order);
        state.cart = [];
        saveState();
        renderCartUI();
        closeModal('checkoutModal');
        e.target.reset();
        showToast(`${state.lang === 'ru' ? 'Заказ принят! №' : state.lang === 'en' ? 'Order confirmed! #' : 'Buyurtma qabul qilindi! №'}${order.id}`, 'ri-check-double-line');
    });

    document.getElementById('reviewForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('revName').value.trim();
        const perfume = document.getElementById('revProduct').value;
        const rating = Number(document.getElementById('revRating').value);
        const text = document.getElementById('revText').value.trim();
        if (!name || !text) return;

        state.reviews.unshift({ name, perfume, rating, text, avatar: 'images/avatar-1.png' });
        saveState();
        renderReviewsAndFAQ();
        e.target.reset();
        showToast(state.lang === 'ru' ? 'Спасибо за ваш отзыв!' : state.lang === 'en' ? 'Thank you for your review!' : 'Fikringiz uchun rahmat!');
    });

    document.getElementById('contactForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('contactName').value.trim();
        const phone = document.getElementById('contactPhone').value.trim();
        const msg = document.getElementById('contactMessage').value.trim();
        if (!name || phone.length < 7 || !msg) {
            showToast(state.lang === 'ru' ? 'Заполните все поля корректно' : state.lang === 'en' ? 'Please fill out all fields properly' : 'Barcha maydonlarni to‘g‘ri to‘ldiring', 'ri-error-warning-line');
            return;
        }
        e.target.reset();
        showToast(state.lang === 'ru' ? 'Сообщение отправлено! Мы скоро свяжемся с вами.' : state.lang === 'en' ? 'Message sent! We will contact you shortly.' : 'Xabaringiz yuborildi! Tez orada bog‘lanamiz.');
    });
});
