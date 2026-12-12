// Статическая копия ветки express для GitHub Pages.
// На Pages нет Node.js, поэтому server.js не запускается. Этот файл подключается
// перед js/main.js и отвечает на запросы fetch('/api/...') прямо в браузере,
// повторяя логику роутов server.js. Заказы, отзывы и просмотры хранятся
// в localStorage этого браузера. Страниц /orders, /stats и своей 404 здесь нет.
(function () {
  const DATA = {"products":[{"id":1,"category":"cpu","brand":"AMD","rating":4.9,"votes":163,"image":"images/products/p1_9600x.jpg","name":"Процессор AMD Ryzen 5 9600X","nameEn":"AMD Ryzen 5 9600X Processor","price":17990,"badge":"popular","specs":{"Сокет":"AM5","Ядра / потоки":"6 / 12","Частота":"до 5.4 ГГц","TDP":"65 Вт"},"short":"Народный процессор Zen 5: 6 ядер, высокие частоты и холодный характер для любой стартовой сборки.","shortEn":"The people's Zen 5 CPU: 6 cores, high clocks and a cool temperament for any starter build."},{"id":2,"category":"cpu","brand":"Intel","rating":4.7,"votes":95,"image":"images/products/p2_245k.jpg","name":"Процессор Intel Core Ultra 5 245K","nameEn":"Intel Core Ultra 5 245K Processor","price":19990,"badge":"fast","specs":{"Сокет":"LGA 1851","Ядра / потоки":"14 / 14 (6P + 8E)","Частота":"до 5.2 ГГц","TDP":"125 Вт"},"short":"Arrow Lake для игр и работы: 14 ядер, поддержка DDR5-6400 и быстрой памяти без разгона.","shortEn":"Arrow Lake for work and play: 14 cores, DDR5-6400 and fast memory out of the box."},{"id":3,"category":"cpu","brand":"AMD","rating":5,"votes":212,"image":"images/products/p3_9800x3d.jpg","name":"Процессор AMD Ryzen 7 9800X3D","nameEn":"AMD Ryzen 7 9800X3D Processor","price":44990,"badge":"popular","specs":{"Сокет":"AM5","Ядра / потоки":"8 / 16","Частота":"до 5.2 ГГц","TDP":"120 Вт","Кэш 3D V-Cache":"96 МБ"},"short":"Лучший игровой процессор поколения: 3D V-Cache под кристаллом — максимум FPS в любом сценарии.","shortEn":"The best gaming CPU of the generation: stacked 3D V-Cache means maximum FPS in every scenario."},{"id":4,"category":"gpu","brand":"NVIDIA","rating":4.9,"votes":183,"image":"images/products/p4_5060.jpg","name":"Видеокарта NVIDIA RTX 5060 8 ГБ GDDR7","nameEn":"NVIDIA RTX 5060 8 GB GDDR7 Graphics Card","price":34990,"badge":"popular","specs":{"Архитектура":"Blackwell","Видеопамять":"8 ГБ GDDR7","DLSS":"4, генерация кадров","Рекомендуемый БП":"550 Вт"},"short":"Базовая карта поколения Blackwell: DLSS 4 и трассировка лучей в Full HD без компромиссов.","shortEn":"The base Blackwell card: DLSS 4 and ray tracing in Full HD with no compromises."},{"id":5,"category":"gpu","brand":"NVIDIA","rating":4.9,"votes":129,"image":"images/products/p5_5070.png","name":"Видеокарта NVIDIA RTX 5070 12 ГБ GDDR7","nameEn":"NVIDIA RTX 5070 12 GB GDDR7 Graphics Card","price":104990,"badge":null,"specs":{"Архитектура":"Blackwell","Видеопамять":"12 ГБ GDDR7","Шина":"192 бит","Рекомендуемый БП":"650 Вт"},"short":"Уверенный QHD-гейминг с запасом: DLSS 4 с генерацией кадров в тяжёлых новинках.","shortEn":"Confident QHD gaming with headroom: DLSS 4 frame generation in the heaviest releases."},{"id":6,"category":"gpu","brand":"NVIDIA","rating":4.9,"votes":76,"image":"images/products/p6_5080.png","name":"Видеокарта NVIDIA RTX 5080 16 ГБ GDDR7","nameEn":"NVIDIA RTX 5080 16 GB GDDR7 Graphics Card","price":139990,"badge":"fast","specs":{"Архитектура":"Blackwell","Видеопамять":"16 ГБ GDDR7","Шина":"256 бит","Рекомендуемый БП":"850 Вт"},"short":"Сильнейшая карта под QHD и 4K: 16 ГБ GDDR7 и запас производительности на годы вперёд.","shortEn":"A powerhouse for QHD and 4K: 16 GB GDDR7 and performance headroom for years."},{"id":7,"category":"gpu","brand":"AMD","rating":4.8,"votes":141,"image":"images/products/p7_9070xt.jpg","name":"Видеокарта AMD Radeon RX 9070 XT 16 ГБ","nameEn":"AMD Radeon RX 9070 XT 16 GB Graphics Card","price":99990,"badge":"fast","specs":{"Архитектура":"RDNA 4","Видеопамять":"16 ГБ GDDR6","FSR":"4, с апскейлом ML","Рекомендуемый БП":"750 Вт"},"short":"Главный конкурент в QHD: 16 ГБ памяти, аппаратная трассировка и честная цена за кадр.","shortEn":"The main QHD contender: 16 GB of VRAM, hardware ray tracing and honest price per frame."},{"id":8,"category":"ram","brand":"Kingston","rating":4.8,"votes":117,"image":"images/products/p8_fury.jpg","name":"Память Kingston FURY Beast 32 ГБ DDR5-6000","nameEn":"Kingston FURY Beast 32 GB DDR5-6000 Memory Kit","price":12990,"badge":"popular","specs":{"Объём":"32 ГБ (2 x 16 ГБ)","Тип":"DDR5","Частота":"6000 МГц","Профили":"AMD EXPO / Intel XMP 3.0"},"short":"Золотой стандарт для AM5: 6000 МГц с низкими таймингами для Ryzen 9000.","shortEn":"The gold standard for AM5: 6000 MHz with tight timings for Ryzen 9000."},{"id":9,"category":"ram","brand":"ADATA","rating":4.9,"votes":54,"image":"images/products/p9_lancer.jpg","name":"Память ADATA XPG Lancer 16 ГБ DDR5-6000","nameEn":"ADATA XPG Lancer 16 GB DDR5-6000 Memory Kit","price":6490,"badge":null,"specs":{"Объём":"16 ГБ (2 x 8 ГБ)","Тип":"DDR5","Частота":"6000 МГц","Профили":"AMD EXPO"},"short":"Компактный комплект DDR5-6000 для стартовой сборки — быстрый запуск игр и программ.","shortEn":"A compact DDR5-6000 kit for a starter build — fast loading of games and apps."},{"id":10,"category":"storage","brand":"Samsung","rating":4.9,"votes":205,"image":"images/products/p10_9100pro.jpg","name":"SSD Samsung 9100 PRO 1 ТБ PCIe 5.0","nameEn":"Samsung 9100 PRO 1 TB PCIe 5.0 SSD","price":27990,"badge":"fast","specs":{"Интерфейс":"PCIe 5.0 x4","Объём":"1 ТБ","Чтение / запись":"14 800 / 13 400 МБ/с","Ресурс":"600 ТБ"},"short":"Флагманский Gen5-накопитель: 14,8 ГБ/с на чтение — мгновенная загрузка системы и игр.","shortEn":"A flagship Gen5 drive: 14.8 GB/s reads — instant boot and game loading."},{"id":11,"category":"storage","brand":"Kingston","rating":4.6,"votes":118,"image":"images/products/p11_nv3.jpg","name":"SSD Kingston NV3 2 ТБ PCIe 4.0","nameEn":"Kingston NV3 2 TB PCIe 4.0 SSD","price":9290,"oldPrice":10990,"badge":"discount","specs":{"Интерфейс":"PCIe 4.0 x4","Объём":"2 ТБ","Чтение / запись":"6000 / 5000 МБ/с","Ресурс":"640 ТБ"},"short":"Гигабайты под библиотеку игр и рабочих проектов по цене медиа-диапазона.","shortEn":"Gigabytes for a game library and work projects at a mid-range price."},{"id":12,"category":"motherboard","brand":"MSI","rating":4.8,"votes":93,"image":"images/products/p12_b850.webp","name":"Материнская плата MSI B850 Gaming Plus WiFi","nameEn":"MSI B850 Gaming Plus WiFi Motherboard","price":22690,"badge":null,"specs":{"Сокет":"AM5","Память":"4 x DDR5","M.2":"3 слота, Gen5 для видеокарты","Сеть":"Wi-Fi 7 + 2.5 Гбит/с"},"short":"Основа AM5: PCIe 5.0, быстрая сеть и радиаторы на все M.2 без переплаты за топ-чипсет.","shortEn":"The AM5 foundation: PCIe 5.0, fast networking and heatsinks on every M.2 slot."},{"id":13,"category":"motherboard","brand":"MSI","rating":4.7,"votes":48,"image":"images/products/p13_b860m.webp","name":"Материнская плата MSI PRO B860M-A WiFi","nameEn":"MSI PRO B860M-A WiFi Motherboard","price":16990,"badge":null,"specs":{"Сокет":"LGA 1851","Память":"4 x DDR5","M.2":"3 слота PCIe 4.0","Сеть":"Wi-Fi + 2.5 Гбит/с"},"short":"Рабочая лошадка для Core Ultra: запас слотов и стабильность для 14-ядерных процессоров.","shortEn":"A workhorse for Core Ultra: spare slots and stability for 14-core CPUs."},{"id":14,"category":"psu","brand":"be quiet!","rating":4.9,"votes":145,"image":"images/products/p14_purepower.jpg","name":"Блок питания be quiet! Pure Power 12 M 850 Вт ATX 3.1","nameEn":"be quiet! Pure Power 12 M 850 W ATX 3.1 PSU","price":11990,"badge":"popular","specs":{"Мощность":"850 Вт","Сертификат":"80 PLUS Gold","Кабели":"полностью модульные","Гарантия":"5 лет"},"short":"Немецкая тишина, ATX 3.1 и честные 850 Вт для любой сборки на RTX 50.","shortEn":"German silence, ATX 3.1 and honest 850 watts for any RTX 50 build."},{"id":15,"category":"psu","brand":"DeepCool","rating":4.8,"votes":69,"image":"images/products/p15_pq850m.webp","name":"Блок питания DeepCool PQ850M 850 Вт ATX 3.1","nameEn":"DeepCool PQ850M 850 W ATX 3.1 PSU","price":10990,"badge":null,"specs":{"Мощность":"850 Вт","Сертификат":"80 PLUS Gold","Кабели":"модульные","Гарантия":"10 лет"},"short":"Десять лет гарантии и коннектор 12V-2x6 для видеокарт поколения RTX 50.","shortEn":"Ten years of warranty and a 12V-2x6 connector for RTX 50 generation GPUs."},{"id":16,"category":"case","brand":"DeepCool","rating":4.8,"votes":152,"image":"images/products/p16_ch510.jpg","name":"Корпус DeepCool CH510 Mesh","nameEn":"DeepCool CH510 Mesh Case","price":7490,"badge":"fast","specs":{"Форм-фактор":"Mid-Tower, E-ATX","Вентиляторы":"в комплекте 1 x 140 мм","Панель":"сетчатая передняя","Охлаждение СЖО":"до 360 мм"},"short":"Отличный продув: сетчатая лицевая панель и место под СЖО на 360 мм.","shortEn":"Great airflow: a mesh front panel and room for a 360 mm AIO."},{"id":17,"category":"case","brand":"Lian Li","rating":4.9,"votes":198,"image":"images/products/p17_lancool.jpg","name":"Корпус Lian Li Lancool 216","nameEn":"Lian Li Lancool 216 Case","price":10990,"badge":"popular","specs":{"Форм-фактор":"Mid-Tower, E-ATX","Вентиляторы":"2 x 160 мм в комплекте","Панель":"сетчатая + стекло","Охлаждение СЖО":"до 360 мм"},"short":"Эталонный воздушный продув и премиальные материалы за адекватные деньги.","shortEn":"Benchmark airflow and premium materials for reasonable money."},{"id":18,"category":"build","brand":"ЖЕЛЕЗО.МАРКЕТ","rating":4.9,"votes":26,"image":"images/products/p18_start.jpg","name":"Сборка «Старт»","nameEn":"\"Starter\" PC Build","price":114990,"badge":"popular","specs":{"Процессор":"Ryzen 5 9600X","Видеокарта":"RTX 5060 8 ГБ","Память":"32 ГБ DDR5-6000","Накопитель":"SSD 1 ТБ NVMe"},"short":"Стартовая сборка поколения Blackwell: высокие настройки в Full HD в любых сетевых играх.","shortEn":"A starter Blackwell build: high settings in Full HD in any online game."},{"id":19,"category":"build","brand":"ЖЕЛЕЗО.МАРКЕТ","rating":4.8,"votes":12,"image":"images/products/p19_optima.jpg","name":"Сборка «Оптима»","nameEn":"\"Optima\" PC Build","price":229990,"oldPrice":319990,"badge":"discount","specs":{"Процессор":"Ryzen 7 9800X3D","Видеокарта":"RTX 5070","Память":"32 ГБ DDR5-6000","Накопитель":"Samsung 9100 Pro 1 ТБ"},"short":"Игровой оптимум: 9800X3D плюс RTX 5070 — максимум FPS в QHD и запас на несколько лет.","shortEn":"The gaming sweet spot: 9800X3D plus RTX 5070 — maximum QHD FPS with years of headroom."},{"id":20,"category":"build","brand":"ЖЕЛЕЗО.МАРКЕТ","rating":5,"votes":8,"image":"images/products/p20_extreme.jpg","name":"Сборка «Экстрим»","nameEn":"\"Extreme\" PC Build","price":389990,"oldPrice":409990,"badge":"discount","specs":{"Процессор":"Ryzen 7 9800X3D","Видеокарта":"RTX 5080","Память":"64 ГБ DDR5-6000","Накопитель":"SSD 2 ТБ PCIe 5.0"},"short":"Флагманская сборка для 4K-гейминга, стримов и монтажа без компромиссов.","shortEn":"A flagship build for 4K gaming, streaming and editing without compromises."}],"categories":{"cpu":{"ru":"Процессоры","en":"CPUs"},"gpu":{"ru":"Видеокарты","en":"Graphics cards"},"ram":{"ru":"Оперативная память","en":"Memory"},"storage":{"ru":"Накопители","en":"Storage"},"motherboard":{"ru":"Материнские платы","en":"Motherboards"},"psu":{"ru":"Блоки питания","en":"Power supplies"},"case":{"ru":"Корпуса","en":"Cases"},"build":{"ru":"Готовые сборки","en":"Pre-built PCs"}}};
  const products = DATA.products;
  const categories = DATA.categories;

  const read = (key) => { try { return JSON.parse(localStorage.getItem(key)) || []; } catch (e) { return []; } };
  const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {} };
  const readViews = () => { try { return JSON.parse(localStorage.getItem('zm_static_views')) || {}; } catch (e) { return {}; } };

  const json = (body, status) => Promise.resolve(new Response(JSON.stringify(body), {
    status: status || 200,
    headers: { 'Content-Type': 'application/json; charset=utf-8' }
  }));

  // --- как в server.js: GET /api/catalog ---
  const PRICE_FILTERS = {
    any: () => true,
    p1: (price) => price < 20000,
    p2: (price) => price >= 20000 && price <= 100000,
    p3: (price) => price > 100000
  };
  function searchHaystack(product, withSpecs) {
    return [product.name, product.nameEn, product.brand,
      categories[product.category].ru, categories[product.category].en,
      Object.keys(product.specs).join(' '),
      withSpecs ? Object.values(product.specs).join(' ') : ''
    ].join(' ').toLowerCase();
  }
  function catalog(query) {
    const selected = String(query.get('category') || '').split(',').map((v) => v.trim()).filter(Boolean);
    const priceFn = PRICE_FILTERS[query.get('price')] || PRICE_FILTERS.any;
    const q = String(query.get('q') || '').trim().toLowerCase();
    const withSpecs = Boolean(q) && !products.some((p) => searchHaystack(p, false).includes(q));
    const views = readViews();
    let list = products.filter((p) =>
      (selected.length === 0 || selected.includes(p.category)) &&
      priceFn(p.price) &&
      (!q || searchHaystack(p, withSpecs).includes(q)));
    const rank = (p) => (p.badge === 'popular' ? 0 : p.badge === 'fast' ? 1 : 2);
    switch (query.get('sort')) {
      case 'priceAsc': list = list.slice().sort((a, b) => a.price - b.price); break;
      case 'priceDesc': list = list.slice().sort((a, b) => b.price - a.price); break;
      case 'rating': list = list.slice().sort((a, b) => b.rating - a.rating); break;
      case 'views': list = list.slice().sort((a, b) => (views[b.id] || 0) - (views[a.id] || 0)); break;
      default: list = list.slice().sort((a, b) => rank(a) - rank(b));
    }
    return { total: products.length, count: list.length, products: list };
  }

  // --- как в data/orders.js и data/reviews.js ---
  const PHONE_PATTERN = /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/;
  function addOrder(body) {
    const errors = {};
    const name = String(body.name || '').trim();
    const phone = String(body.phone || '').trim();
    const email = String(body.email || '').trim();
    const items = Array.isArray(body.items) ? body.items : null;
    const productId = Number(body.productId) || null;
    if (name.length < 2) errors.name = 'Укажите имя.';
    if (!PHONE_PATTERN.test(phone)) errors.phone = 'Формат: +7 (900) 000-00-00.';
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Укажите корректный e-mail.';
    if (!['courier', 'pickup', 'cdek'].includes(body.delivery)) errors.delivery = 'Выберите способ доставки.';
    if (!productId && !items) errors.productId = 'Не выбран товар.';
    if (items && items.length === 0) errors.productId = 'Корзина пуста.';
    if (Object.keys(errors).length) return json({ ok: false, errors }, 422);
    const order = {
      num: 'ZM-' + Date.now().toString(36).toUpperCase(), createdAt: Date.now(),
      name, phone, email, delivery: body.delivery, comment: String(body.comment || '').trim(),
      productId, productName: String(body.productName || '').trim(), items,
      total: Number.isFinite(Number(body.total)) ? Number(body.total) : null, promo: body.promo || null
    };
    write('zm_static_orders', read('zm_static_orders').concat(order));
    return json({ ok: true, order });
  }
  function addReview(body) {
    const errors = {};
    const name = String(body.name || '').trim();
    const rating = Number(body.rating) || 0;
    const text = String(body.text || '').trim();
    if (name.length < 2) errors.name = 'Введите имя (минимум 2 символа).';
    if (rating < 1 || rating > 5) errors.rating = 'Выберите оценку от 1 до 5.';
    if (text.length < 10) errors.text = 'Напишите отзыв (минимум 10 символов).';
    if (Object.keys(errors).length) return json({ ok: false, errors }, 422);
    const all = read('zm_static_reviews');
    const review = { id: all.length + 1, createdAt: Date.now(), name, rating, text };
    write('zm_static_reviews', all.concat(review));
    return json({ ok: true, review });
  }

  const realFetch = window.fetch.bind(window);
  window.fetch = function (input, options) {
    const url = new URL(typeof input === 'string' ? input : input.url, location.href);
    const match = url.pathname.match(/\/api\/(products|catalog|orders|reviews)(?:\/([^/]*))?$/);
    if (!match) return realFetch(input, options);
    const method = String((options && options.method) || 'GET').toUpperCase();
    let body = {};
    try { body = options && options.body ? JSON.parse(options.body) : {}; } catch (e) {}

    if (match[1] === 'products' && match[2] === undefined) return json(products);
    if (match[1] === 'products') {
      const product = products.find((p) => p.id === Number(decodeURIComponent(match[2])));
      if (!product) return json({ error: 'Товар не найден' }, 404);
      const views = readViews();
      views[product.id] = (views[product.id] || 0) + 1;
      try { localStorage.setItem('zm_static_views', JSON.stringify(views)); } catch (e) {}
      return json(Object.assign({}, product, { views: views[product.id] }));
    }
    if (match[1] === 'catalog') return json(catalog(url.searchParams));
    if (match[1] === 'orders') return method === 'POST' ? addOrder(body) : json(read('zm_static_orders').slice().reverse());
    if (match[1] === 'reviews') return method === 'POST' ? addReview(body) : json(read('zm_static_reviews').slice().reverse());
    return realFetch(input, options);
  };
})();
