export type WindowTabId =
  | 'simulator'
  | 'pfs_timeline'
  | 'comparison_table'
  | 'internet_basics';

export type ScenarioId = 'messenger' | 'wiki_article' | 'bank_login';

export interface TrafficScenario {
  id: ScenarioId;
  title: string;
  shortLabel: string;
  domain: string;
  targetIp: string;
  urlPath: string;
  plaintextPayload: string;
  encryptedTlsHex: string;
  encryptedVpnHex: string;
  childStory: string;
  adultTechContext: string;
}

export interface NetworkNodeStep {
  stepIndex: number;
  id: string;
  title: string;
  subtitle: string;
  ipLabel: string;
  roleBadge: string;
  childExplanationNoVpn: string;
  adultExplanationNoVpn: string;
  childExplanationWithVpn: string;
  adultExplanationWithVpn: string;
}

export interface PacketLayerInfo {
  id: string;
  layerCode: string;
  title: string;
  childTitle: string;
  visibleToSnifferNoVpn: 'visible' | 'encrypted' | 'not_present';
  visibleToSnifferWithVpn: 'visible' | 'encrypted' | 'hidden_inside_tunnel';
  rawHeaderNoVpn: (s: TrafficScenario, isHttpLegacy: boolean) => string;
  rawHeaderWithVpn: (s: TrafficScenario) => string;
  childMetaphor: string;
  adultDefinition: string;
}

export interface ComparisonRow {
  id: string;
  category: string;
  question: string;
  withoutVpnHttps: {
    status: 'safe' | 'partial' | 'exposed';
    badgeText: string;
    summary: string;
  };
  withVpn: {
    status: 'safe' | 'partial' | 'exposed';
    badgeText: string;
    summary: string;
  };
  legacyHttpOnly: {
    status: 'safe' | 'partial' | 'exposed';
    badgeText: string;
    summary: string;
  };
  childMetaphor: string;
  adultExplanation: string;
  protocolTerms: string[];
}

export interface GlossaryTerm {
  id: string;
  term: string;
  fullName: string;
  osiLayer: string;
  childAnalogy: string;
  adultMechanic: string;
  whyItMattersForInterceptor: string;
}

export const TRAFFIC_SCENARIOS: Record<ScenarioId, TrafficScenario> = {
  wiki_article: {
    id: 'wiki_article',
    title: 'Чтение закрытой статьи на сайте',
    shortLabel: '1. Статья',
    domain: 'ru.wikipedia.org',
    targetIp: '91.198.174.192:443',
    urlPath: 'GET /wiki/Криптография_и_свобода_слова HTTP/2',
    plaintextPayload:
      'Cookie: session_id=9f8a7d...;Читаемая страница: «Криптография и тайные общества», поисковый запрос внутри сайта.',
    encryptedTlsHex:
      '17 03 03 01 40 8f a9 2c 41 e7 09 b3 c4 91 d2 55 8a 0e f1 7c 3b 90 ... [AES-256-GCM Auth Tag: 4d9e1a]',
    encryptedVpnHex:
      '04 00 00 00 7a 19 c2 01 [Counter: 00001842] f8 3c 9a 71 0e d5 4b 22 89 e1 60 3f c4 a8 ... [ChaCha20-Poly1305]',
    childStory:
      'Вы открыли энциклопедию и читаете конкретную главу книги. Название самой библиотеки написано на обложке, а какая именно страница открыта внутри — спрятано в сейф.',
    adultTechContext:
      'Браузер резолвит домен через DNS, устанавливает TCP/TLS 1.3 сессию (отправляя домен в открытом расширении SNI, если не включён ECH) и передаёт сам HTTP GET-путь страницы уже внутри шифротекста TLS.'
  },
  messenger: {
    id: 'messenger',
    title: 'Отправка личного сообщения и фото',
    shortLabel: '2. Переписка',
    domain: 'web.telegram.org',
    targetIp: '149.154.167.99:443',
    urlPath: 'POST /api/v2/messages/send HTTP/2',
    plaintextPayload:
      '{"to": "@alex_dev", "text": "Встречаемся в 19:00 у северного входа, пароль от архива: 8841-Kilo", "attachment": "scan_passport.jpg"}',
    encryptedTlsHex:
      '17 03 03 02 80 3e 77 1b c0 94 a2 6f d8 12 45 9c e3 50 11 7a 88 2d ... [TLS 1.3 Application Data]',
    encryptedVpnHex:
      '04 00 00 00 7a 19 c2 01 [Counter: 00001843] 11 94 e2 5b 7c 03 a9 d4 6e 38 f1 20 55 8b ... [ChaCha20-Poly1305]',
    childStory:
      'Вы положили личную записку и фотографию в стальную шкатулку с одноразовым кодом. Даже тот, кто держит шкатулку в руках по дороге, слышит только стук металла.',
    adultTechContext:
      'Полезная нагрузка (JSON с текстом сообщения, токеном авторизации и бинарным файлом) упакована в TLS 1.3 Record Layer (или MTProto 2.0) с эфемерным ключом ECDHE.'
  },
  bank_login: {
    id: 'bank_login',
    title: 'Ввод логина, пароля и номера карты',
    shortLabel: '3. Пароль',
    domain: 'auth.proton.me',
    targetIp: '185.70.42.45:443',
    urlPath: 'POST /auth/v4/login HTTP/2',
    plaintextPayload:
      '{"username": "citizen_2026", "SRP_Proof": "e94a110f...", "2fa_totp": "492018", "session_cookie": "AUTH_BEARER_7721"}',
    encryptedTlsHex:
      '17 03 03 00 f0 91 0c 5e a8 33 7d 29 f4 62 10 c8 4b 89 01 e5 3a 76 ... [AEAD Ciphertext]',
    encryptedVpnHex:
      '04 00 00 00 7a 19 c2 01 [Counter: 00001844] 9c 02 47 b8 1f e6 30 84 d1 5a 73 c9 08 4e ... [ChaCha20-Poly1305]',
    childStory:
      'Вы шепчете секретный пароль через звуконепроницаемую трубу, которую выковали специально для этого разговора и расплавят через секунду после прощания.',
    adultTechContext:
      'Аутентификационные данные передаются строго после завершения TLS 1.3 Handshake и проверки сертификата сервера (X.509) по цепочке доверия CA, что исключает незаметную подмену сайта в локальной сети.'
  }
};

export const NETWORK_NODES: NetworkNodeStep[] = [
  {
    stepIndex: 0,
    id: 'user_device',
    title: '1. Ваш ноутбук / смартфон',
    subtitle: 'Отправитель (Клиент в локальной сети)',
    ipLabel: 'Локальный IP: 192.168.1.42',
    roleBadge: 'Узел создания ключей',
    childExplanationNoVpn:
      'Ваш компьютер кладёт письмо (текст и пароль) в железный сейф HTTPS, защёлкивает его одноразовым ключом и сверху наклеивает ярлык с адресом сайта, чтобы роутер знал, куда везти сейф.',
    adultExplanationNoVpn:
      'Браузер генерирует эфемерную ключевую пару ECDHE (Curve25519), согласует сессионный ключ TLS 1.3 с целевым сервером и шифрует HTTP-запрос. В открытом виде остаются заголовок IP (адрес назначения) и поле SNI в TLS ClientHello.',
    childExplanationWithVpn:
      'Ваш компьютер берёт уже закрытый железный сейф HTTPS и целиком прячет его внутрь второго, большого бронированного контейнера VPN. Сверху на контейнере написан только один адрес — база VPN в другой стране.',
    adultExplanationWithVpn:
      'Виртуальный сетевой интерфейс (TUN/TAP, например WireGuard wg0) перехватывает весь IP-пакет целиком (вместе с DNS-запросом, SNI и целевым IP), шифрует его алгоритмом ChaCha20-Poly1305 и упаковывает в внешний UDP-пакет на адрес VPN-сервера (185.220.101.44:51820).'
  },
  {
    stepIndex: 1,
    id: 'wifi_router_sniffer',
    title: '2. Общий Wi-Fi роутер + Перехватчик',
    subtitle: 'Товарищ майор / сниффер в той же сети Wi-Fi',
    ipLabel: 'Шлюз: 192.168.1.1 (Сниффер: 192.168.1.99)',
    roleBadge: 'Зона перехвата в локальной сети',
    childExplanationNoVpn:
      'Перехватчик сидит за соседним столом и смотрит на конвейер роутера. Он видит наклейку на вашем сейфе («Везти в библиотеку Wikipedia.org»), но сам сейф открыть не может — внутри ни текста, ни страницы не видно.',
    adultExplanationNoVpn:
      'Анализатор трафика (Wireshark / tcpdump в режиме мониторинга или ARP-spoofing на L2) перехватывает фреймы. Перехватчик видит открытый DNS-запрос, IP-адрес сервера (91.198.174.192) и текстовое имя домена в расширении TLS SNI. Полезная нагрузка (URL-путь, куки, пароли, сообщения) недоступна — это криптографический шум AES-256-GCM.',
    childExplanationWithVpn:
      'Перехватчик смотрит на конвейер и видит только одинаковые серые бронированные контейнеры, которые едут на один и тот же склад VPN. Куда они поедут дальше и какие сайты внутри — он понятия не имеет.',
    adultExplanationWithVpn:
      'В эфире Wi-Fi и на интерфейсе роутера видны исключительно UDP-дейтаграммы до одного фиксированного IP-адреса VPN-узла (185.220.101.44:51820). Ни DNS-запросы, ни SNI, ни IP конечных сайтов не покидают ваш ноутбук в открытом виде.'
  },
  {
    stepIndex: 2,
    id: 'isp_dpi',
    title: '3. Интернет-провайдер (ISP и ТСПУ / СОРМ)',
    subtitle: 'Магистральный оператор связи и DPI-фильтры',
    ipLabel: 'AS8359 / Оборудование глубокого анализа пакетов',
    roleBadge: 'Контроль провайдера',
    childExplanationNoVpn:
      'Городская почтовая сортировка (провайдер) записывает в журнал: «В 18:05 абонент из квартиры 42 отправил закрытый сейф на адрес сайта Wikipedia». Прочитать письмо внутри сейфа провайдер тоже не способен.',
    adultExplanationNoVpn:
      'Системы DPI (Deep Packet Inspection / ТСПУ) считывают L3/L4 заголовки и поле SNI из TLS Handshake. Провайдер может залогировать факт обращения к домену или заблокировать соединение по SNI/IP, но расшифровать TLS 1.3 трафик без приватного эфемерного ключа сессии математически невозможно.',
    childExplanationWithVpn:
      'Городская сортировка видит только то, что вы пересылаете запертые контейнеры на зарубежный склад VPN. Никаких названий сайтов в журнале провайдера не остаётся.',
    adultExplanationWithVpn:
      'DPI провайдера фиксирует лишь зашифрованный туннельный протокол (например, WireGuard, OpenVPN или обфусцированный VLESS/XTLS) до IP-адреса VPN-сервера. Внутренние TCP-сессии, DNS-трафик и список посещаемых ресурсов полностью скрыты внутри туннеля.'
  },
  {
    stepIndex: 3,
    id: 'vpn_server',
    title: '4. Защищённый VPN-сервер (Туннельный узел)',
    subtitle: 'Зарубежный дата-центр (вне локальной сети)',
    ipLabel: 'VPN-шлюз: 185.220.101.44 (Франкфурт)',
    roleBadge: 'Точка снятия внешней брони',
    childExplanationNoVpn:
      'Когда VPN выключен, этот узел вообще не участвует: ваш сейф едет от провайдера напрямую к сайту.',
    adultExplanationNoVpn:
      'Узел пропускается (маршрутизация идёт напрямую через BGP-магистрали провайдера к целевой автономной системе сайта).',
    childExplanationWithVpn:
      'На складе VPN снимают внешний бронированный контейнер, достают из него ваш внутренний запертый сейф HTTPS, стирают ваш домашний обратный адрес и отправляют сейф дальше к сайту от своего имени.',
    adultExplanationWithVpn:
      'VPN-сервер расшифровывает внешний слой WireGuard/ChaCha20, извлекает внутренний IP-пакет, выполняет NAT (подменяя ваш исходный IP на свой 185.220.101.44) и пересылает пакет к целевому сайту. Важно: даже сам владелец VPN-сервера НЕ видит ваши пароли и переписку, так как внутренний слой TLS 1.3 остаётся зашифрованным до самого сайта!'
  },
  {
    stepIndex: 4,
    id: 'target_server',
    title: '5. Конечный сервер сайта / мессенджера',
    subtitle: 'Получатель данных (только у него есть второй ключ TLS)',
    ipLabel: 'Сервер назначения (TLS 1.3 Endpoint)',
    roleBadge: 'Финальная расшифровка',
    childExplanationNoVpn:
      'Сайт получает ваш сейф, открывает его своим парным одноразовым ключом, читает ваш запрос и видит ваш настоящий домашний адрес (IP провайдера).',
    adultExplanationNoVpn:
      'Целевой веб-сервер использует вычисленный симметричный ключ сессии TLS 1.3 для расшифровки HTTP/2 фреймов. Сервер видит содержимое запроса и реальный публичный IP-адрес вашего интернет-провайдера.',
    childExplanationWithVpn:
      'Сайт открывает сейф своим парным одноразовым ключом и читает запрос, но в графе «От кого» видит только адрес склада VPN во Франкфурте. Где вы находитесь на самом деле — скрыто.',
    adultExplanationWithVpn:
      'Целевой сервер расшифровывает слой TLS 1.3 и обрабатывает HTTP-запрос. Для веб-сервера источником TCP-соединения выступает IP-адрес выходного узла VPN (185.220.101.44).'
  }
];

export const PACKET_LAYERS: PacketLayerInfo[] = [
  {
    id: 'outer_vpn_ip',
    layerCode: 'Слой 1 (Внешний конверт туннеля)',
    title: 'Внешний IP + UDP заголовок + Капсула VPN (WireGuard)',
    childTitle: 'Бронированный внешний контейнер до склада VPN',
    visibleToSnifferNoVpn: 'not_present',
    visibleToSnifferWithVpn: 'visible',
    rawHeaderNoVpn: () => '— Слой отсутствует (VPN выключен) —',
    rawHeaderWithVpn: (s) =>
      `Src IP: 192.168.1.42:51820 -> Dst IP: 185.220.101.44:51820 (VPN Node) | Cipher: ${s.encryptedVpnHex}`,
    childMetaphor:
      'Это непрозрачный титановый ящик, в который прячут вообще все ваши письма вместе с их конвертами. На ящике написан только один адрес: «Склад VPN во Франкфурте».',
    adultDefinition:
      'При включённом VPN сетевой стек оборачивает исходный L3 IP-пакет в протокол WireGuard (UDP порт 51820, шифрование ChaCha20-Poly1305) или OpenVPN/VLESS. Перехватчик в локальной сети видит только этот внешний заголовок.'
  },
  {
    id: 'ip_routing',
    layerCode: 'Слой 2 (L3/L4 Маршрутизация)',
    title: 'IP-заголовок (IPv4/IPv6) и TCP-порт сайта',
    childTitle: 'Почтовый конверт с индексом получателя',
    visibleToSnifferNoVpn: 'visible',
    visibleToSnifferWithVpn: 'hidden_inside_tunnel',
    rawHeaderNoVpn: (s) =>
      `Src IP: 192.168.1.42 -> Dst IP: ${s.targetIp} (Протокол: TCP, Флаги: ACK, PSH)`,
    rawHeaderWithVpn: (s) =>
      `[СКРЫТО ВНУТРИ VPN-ТУННЕЛЯ] Внутренний Dst IP: ${s.targetIp} зашифрован и невидим в Wi-Fi`,
    childMetaphor:
      'Почтовый индекс на конверте. Без него роутеры не поймут, в какую страну и на какой компьютер отправить посылку.',
    adultDefinition:
      'Сетевой уровень OSI (L3). Содержит IP-адрес отправителя и IP-адрес конечного веб-сервера. Без VPN этот адрес виден любому узлу по пути (включая Wi-Fi сниффер и провайдера). С VPN он зашифрован внутри полезной нагрузки туннеля.'
  },
  {
    id: 'dns_sni_layer',
    layerCode: 'Слой 3 (Метаданные домена)',
    title: 'DNS-запрос и расширение TLS SNI (Server Name Indication)',
    childTitle: 'Вывеска с названием сайта на крышке сейфа',
    visibleToSnifferNoVpn: 'visible',
    visibleToSnifferWithVpn: 'hidden_inside_tunnel',
    rawHeaderNoVpn: (s) =>
      `DNS Query A: ${s.domain} | TLS ClientHello Extension: server_name="${s.domain}" [ВИДНО ПЕРЕХВАТЧИКУ]`,
    rawHeaderWithVpn: () =>
      `[ЗАШИФРОВАНО В ТУННЕЛЕ: 8a 4f 19 c2 e0 ...] DNS и SNI уходят через защищённый канал VPN`,
    childMetaphor:
      'Когда вы подходите к огромному бизнес-центру (IP-адресу), вы громко говорите охраннику на входе: «Мне в офис Википедии!». Охранник слышит название компании, даже если ваш портфель заперт.',
    adultDefinition:
      'На одном IP-адресе (например, Cloudflare) могут работать тысячи сайтов. Чтобы сервер отдал правильный TLS-сертификат, браузер в первом пакете TLS ClientHello передаёт имя домена (SNI) открытым текстом. Поэтому без VPN (или без технологии ECH + DoH) перехватчик знает домен сайта, но НЕ видит конкретную страницу.'
  },
  {
    id: 'tls_payload',
    layerCode: 'Слой 4 (L7 Содержимое и данные)',
    title: 'Зашифрованный контейнер TLS 1.3 (HTTP-путь, текст, пароли, файлы)',
    childTitle: 'Внутренность железного сейфа (ваше письмо, пароль и страница)',
    visibleToSnifferNoVpn: 'encrypted',
    visibleToSnifferWithVpn: 'encrypted',
    rawHeaderNoVpn: (s, isHttpLegacy) =>
      isHttpLegacy
        ? `[ОПАСНО: СТАРЫЙ HTTP БЕЗ TLS] ${s.urlPath} | Данные: ${s.plaintextPayload}`
        : `[ЗАШИФРОВАНО TLS 1.3 AES-256-GCM]: ${s.encryptedTlsHex} (Реальные данные скрыты)`,
    rawHeaderWithVpn: (s) =>
      `[ДВОЙНОЕ ШИФРОВАНИЕ: VPN ChaCha20 + TLS 1.3 AES-256-GCM]: ${s.encryptedTlsHex}`,
    childMetaphor:
      'Само письмо внутри сейфа: какая страница книги открыта, что вы написали другу и какой пароль ввели. Даже БЕЗ ВПН этот сейф заперт на уровне браузера (значок замочка HTTPS).',
    adultDefinition:
      'Уровень приложения (L7), защищённый протоколом TLS 1.3. Шифрует HTTP-метод, точный URL-путь (/wiki/...), заголовки Cookie, токены авторизации и тело запроса/ответа. Ни перехватчик в Wi-Fi, ни провайдер, ни даже владелец VPN-сервера не могут расшифровать этот слой.'
  }
];

export interface PfsSessionItem {
  id: 'past' | 'current' | 'future';
  timeLabel: string;
  title: string;
  subtitle: string;
  ephemeralClientKey: string;
  ephemeralServerKey: string;
  derivedSessionKey: string;
  keyLifecycleStatus: string;
  physicalNetworkReason: string;
  cryptoMathReason: string;
}

export const PFS_TIMELINE_SESSIONS: PfsSessionItem[] = [
  {
    id: 'past',
    timeLabel: 'ПРОШЛОЕ СОЕДИНЕНИЕ (Вчера или 15 минут назад, до подключения перехватчика)',
    title: 'Сессия #1: Прошлые просмотренные сайты и переписка',
    subtitle: 'Ключ уничтожен в ОЗУ (Perfect Forward Secrecy)',
    ephemeralClientKey: 'a₁ = 0x7F9A...3C10 [СТЁРТ ИЗ ПАМЯТИ]',
    ephemeralServerKey: 'B₁ = 0x4E12...9A08 [СТЁРТ ИЗ ПАМЯТИ]',
    derivedSessionKey: 'K₁ = HKDF(a₁ · B₁) = 0x991C...F402 [НЕВОЗМОЖНО ВОССТАНОВИТЬ]',
    keyLifecycleStatus: 'Уничтожен сразу после закрытия вкладки',
    physicalNetworkReason:
      '1. Физическая причина: Wi-Fi эфир и обычный роутер не имеют «машины времени» и не ведут запись всего трафика на жёсткий диск. Пакеты, которые вы отправили до того, как ФСБшник подключился к сети, уже улетели по кабелю и исчезли.',
    cryptoMathReason:
      '2. Математическая причина (PFS / ECDHE): Даже если кто-то (например, провайдер на СОРМ/ТСПУ) вчера записал весь ваш зашифрованный трафик на диск, а сегодня взломал ваш компьютер или выкрал главный сертификат сайта — он НЕ сможет расшифровать вчерашнюю запись. Одноразовые ключи a₁ и B₁ существовали только в оперативной памяти во время сессии #1 и были безвозвратно стёрты.'
  },
  {
    id: 'current',
    timeLabel: 'ТЕКУЩЕЕ СОЕДИНЕНИЕ (Прямо сейчас, перехватчик в той же сети)',
    title: 'Сессия #2: Активный обмен пакетами в присутствии сниффера',
    subtitle: 'Уникальный эфемерный ключ ECDHE Curve25519 только для этой вкладки',
    ephemeralClientKey: 'a₂ = 0x3D88...B741 (Живёт в ОЗУ только пока открыто соединение)',
    ephemeralServerKey: 'B₂ = 0xC105...62E9 (Сгенерирован сервером на 1 раз)',
    derivedSessionKey: 'K₂ = HKDF(a₂ · B₂) = 0x52A0...81D9 (Симметричный ключ AES-256-GCM)',
    keyLifecycleStatus: 'Активен в защищённой области памяти процесса',
    physicalNetworkReason:
      'Перехватчик в той же Wi-Fi сети может поймать ваши текущие радиопакеты из воздуха. Но всё, что он ловит — это уже зашифрованные байты.',
    cryptoMathReason:
      'По протоколу Диффи-Хеллмана на эллиптических кривых (ECDHE) ваш ноутбук и сервер никогда не пересылают секретный ключ K₂ по сети! Они обмениваются только открытыми половинками (A₂ и B₂), из которых перехватчик не может вычислить секрет из-за задачи дискретного логарифмирования (потребуются миллиарды лет работы суперкомпьютера).'
  },
  {
    id: 'future',
    timeLabel: 'БУДУЩЕЕ СОЕДИНЕНИЕ (Через час или завтра)',
    title: 'Сессия #3: Будущие подключения и новые сайты',
    subtitle: 'Полная криптографическая независимость ключей (Post-Compromise / Ephemeral Reset)',
    ephemeralClientKey: 'a₃ = [ЕЩЁ НЕ СОЗДАН ГЕНЕРАТОРОМ СЛУЧАЙНЫХ ЧИСЕЛ]',
    ephemeralServerKey: 'B₃ = [ЕЩЁ НЕ СОЗДАН СЕРВЕРОМ]',
    derivedSessionKey: 'K₃ = HKDF(a₃ · B₃) ≠ K₂ (Математически не связан с K₂)',
    keyLifecycleStatus: 'Будет сгенерирован с нуля из аппаратной энтропии',
    physicalNetworkReason:
      'Как только вы отключитесь от этой Wi-Fi сети или переподключите туннель, локальный сниффер вообще перестанет получать ваши пакеты.',
    cryptoMathReason:
      'Даже если представить фантастический сценарий, где перехватчик каким-то образом подсмотрел одноразовый сессионный ключ K₂ текущей сессии #2 — этот ключ бесполезен для будущей сессии #3. При следующем соединении генератор случайных чисел (CSPRNG) создаст совершенно новые числа a₃ и B₃, не имеющие никакой формульной связи с K₂.'
  }
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    id: 'past_sessions',
    category: 'Временная защита',
    question: 'Прошлые посещённые сайты и соединения (до его подключения к сети)',
    withoutVpnHttps: {
      status: 'safe',
      badgeText: 'НЕ ЗНАЕТ (0%)',
      summary: 'Пакеты уже улетели из эфира; старые ключи ECDHE уничтожены (PFS).'
    },
    withVpn: {
      status: 'safe',
      badgeText: 'НЕ ЗНАЕТ (0%)',
      summary: 'Полностью недоступно физически и криптографически.'
    },
    legacyHttpOnly: {
      status: 'safe',
      badgeText: 'НЕ ЗНАЕТ (в Wi-Fi)',
      summary: 'В локальном Wi-Fi прошлых пакетов уже нет (но они могли остаться в логах провайдера).'
    },
    childMetaphor:
      'Нельзя сфотографировать поезд, который уехал со станции полчаса назад, когда фотографа ещё не было на перроне.',
    adultExplanation:
      'Локальная сеть Wi-Fi (802.11) работает в реальном времени без ретроспективного буфера пакетов. А даже при наличии записанного ранее дампа трафика (PCAP), протокол TLS 1.3 и WireGuard используют Perfect Forward Secrecy (ECDHE): эфемерные ключи прошлых сессий стираются из RAM сразу после завершения соединения.',
    protocolTerms: ['ECDHE', 'Perfect Forward Secrecy (PFS)', '802.11 Airtime', 'RAM Ephemeral Keys']
  },
  {
    id: 'future_sessions',
    category: 'Временная защита',
    question: 'Будущие соединения и сайты (после ротации ключей или смены сети)',
    withoutVpnHttps: {
      status: 'safe',
      badgeText: 'НЕ МОЖЕТ РАСШИФРОВАТЬ',
      summary: 'Каждая новая TLS-сессия генерирует независимый ключ из CSPRNG.'
    },
    withVpn: {
      status: 'safe',
      badgeText: 'НЕ ЗНАЕТ (0%)',
      summary: 'WireGuard автоматически меняет эфемерные ключи каждые 2–3 минуты (Rekeying).'
    },
    legacyHttpOnly: {
      status: 'exposed',
      badgeText: 'УВИДИТ (пока в сети)',
      summary: 'Без шифрования перехватчик читает будущие HTTP-пакеты, пока вы остаётесь в одном Wi-Fi.'
    },
    childMetaphor:
      'Для каждого нового письма отливается совершенно новый замок со случайным узором. Даже украв старый ключ, открыть завтрашний сейф невозможно.',
    adultExplanation:
      'Ключи сессий не выводятся по предсказуемой формуле из предыдущего ключа. В TLS 1.3 каждое рукопожатие, а в WireGuard — принудительный Rekey каждые 120 секунд, выполняет новый обмен Диффи-Хеллмана (Curve25519) на свежей энтропии.',
    protocolTerms: ['CSPRNG Entropy', 'WireGuard 120s Rekeying', 'TLS 1.3 Handshake']
  },
  {
    id: 'payload_data',
    category: 'Содержимое трафика',
    question: 'Пароли, текст сообщений, посты, фотографии, банковские карты внутри сайта',
    withoutVpnHttps: {
      status: 'safe',
      badgeText: 'НЕ ВИДИТ (ЗАШИФРОВАНО TLS)',
      summary: 'Защищено HTTPS (TLS 1.3). Перехватчик видит только случайный набор байтов.'
    },
    withVpn: {
      status: 'safe',
      badgeText: 'ДВОЙНОЕ ШИФРОВАНИЕ',
      summary: 'Зашифровано сначала TLS 1.3 до сайта, а сверху — алгоритмом VPN до туннельного сервера.'
    },
    legacyHttpOnly: {
      status: 'exposed',
      badgeText: 'ВИДИТ ВСЁ ОТКРЫТЫМ ТЕКСТОМ',
      summary: 'В старом HTTP без буквы S любой сниффер в сети видит логины, пароли и текст.'
    },
    childMetaphor:
      'Даже без ВПН современный сайт (с замочком HTTPS) кладёт ваше письмо в титановый сейф. ВПН просто прячет этот сейф внутрь второго бронированного фургона.',
    adultExplanation:
      '99% современных сайтов используют HTTPS (TLS 1.3 с шифрами AES-256-GCM или ChaCha20-Poly1305). Полезная нагрузка уровня L7 (тело POST/GET запросов, заголовки Authorization, Cookie, HTML-код страницы) зашифрована между вашим браузером и сервером сайта.',
    protocolTerms: ['TLS 1.3 Record Layer', 'AES-256-GCM', 'HTTP Payload', 'End-to-Server Encryption']
  },
  {
    id: 'exact_url_path',
    category: 'Содержимое трафика',
    question: 'Конкретная страница или статья на сайте (например, /wiki/Секретная_статья)',
    withoutVpnHttps: {
      status: 'safe',
      badgeText: 'НЕ ВИДИТ СТРАНИЦУ',
      summary: 'Видит только главный домен (wikipedia.org), но НЕ знает, какую статью вы открыли.'
    },
    withVpn: {
      status: 'safe',
      badgeText: 'НЕ ВИДИТ НИ ДОМЕН, НИ СТРАНИЦУ',
      summary: 'Скрыт как адрес страницы, так и сам сайт.'
    },
    legacyHttpOnly: {
      status: 'exposed',
      badgeText: 'ВИДИТ ПОЛНЫЙ URL',
      summary: 'В открытом HTTP виден весь адрес до последнего символа.'
    },
    childMetaphor:
      'Перехватчик без ВПН видит, что вы зашли в здание городской библиотеки, но не видит, к какой полке вы подошли и какую книгу взяли.',
    adultExplanation:
      'В HTTPS строка HTTP-запроса (например, `GET /wiki/Запретная_тема HTTP/2`) передаётся строго ПОСЛЕ завершения шифрованного TLS-рукопожатия. Поэтому путь URL (Path) и параметры запроса (`?search=...`) полностью зашифрованы даже без VPN.',
    protocolTerms: ['HTTP/2 Encrypted Frames', 'URI Path Confidentiality', 'L7 TLS Encapsulation']
  },
  {
    id: 'domain_name_sni_dns',
    category: 'Метаданные сайтов',
    question: 'Сам факт входа на сайт — имя домена (например, что вы зашли на instagram.com или meduza.io)',
    withoutVpnHttps: {
      status: 'exposed',
      badgeText: 'ВИДИТ ДОМЕН САЙТА!',
      summary: 'Видит через открытый DNS-запрос и поле SNI в первом пакете TLS ClientHello.'
    },
    withVpn: {
      status: 'safe',
      badgeText: 'СКРЫТО ВНУТРИ VPN',
      summary: 'И DNS-запросы, и поле SNI упакованы внутрь зашифрованного туннеля VPN.'
    },
    legacyHttpOnly: {
      status: 'exposed',
      badgeText: 'ВИДИТ ДОМЕН И ЗАГОЛОВОК HOST',
      summary: 'Полностью открыто в DNS и HTTP Host.'
    },
    childMetaphor:
      'Вот главная причина, зачем нужен ВПН! Без ВПН на вашем запертом сейфе сверху крупно написан адрес получателя («Кому: Сайт X»). С ВПН сейф лежит в закрытом контейнере, и надпись на сейфе никому в сети не видна.',
    adultExplanation:
      'При обычном HTTPS без VPN браузер выдаёт название сайта двумя способами: 1) отправляет DNS-запрос для получения IP-адреса; 2) передаёт домен открытым текстом в расширении SNI (Server Name Indication) пакета TLS ClientHello. Активный VPN заворачивает оба этих пакета внутрь шифрованного туннеля.',
    protocolTerms: ['TLS SNI (Server Name Indication)', 'DNS UDP/53', 'DNS-over-HTTPS (DoH)', 'Encrypted Client Hello (ECH)']
  },
  {
    id: 'destination_ip',
    category: 'Метаданные сайтов',
    question: 'IP-адрес конечного сервера, с которым вы общаетесь',
    withoutVpnHttps: {
      status: 'exposed',
      badgeText: 'ВИДИТ IP САЙТА',
      summary: 'В заголовке каждого IP-пакета указан реальный адрес сервера назначения.'
    },
    withVpn: {
      status: 'safe',
      badgeText: 'ВИДИТ ТОЛЬКО IP VPN-СЕРВЕРА',
      summary: 'Во всех пакетах в качестве получателя указан только один адрес — ваш VPN-шлюз.'
    },
    legacyHttpOnly: {
      status: 'exposed',
      badgeText: 'ВИДИТ IP САЙТА',
      summary: 'Полностью открыт в заголовке IPv4/IPv6.'
    },
    childMetaphor:
      'Без ВПН курьер видит точный номер дома, куда везёт посылку. С ВПН курьер везёт все посылки только на один адрес — в логистический хаб вашего посредника.',
    adultExplanation:
      'Маршрутизатор локальной сети обязан читать внешний L3 IP-заголовок, чтобы переслать пакет в интернет. При включённом VPN внешний заголовок всегда содержит `Dst IP = IP вашего VPN-сервера`, а настоящий IP целевого сайта зашифрован во внутреннем заголовке.',
    protocolTerms: ['IPv4/IPv6 Destination Address', 'L3 Tunneling (TUN)', 'NAT Masquerading']
  },
  {
    id: 'fact_of_vpn_and_volume',
    category: 'Метаданные канала',
    question: 'Факт использования VPN, время активности в сети и объём переданных мегабайт',
    withoutVpnHttps: {
      status: 'exposed',
      badgeText: 'ВИДИТ ОБЪЁМ И ВРЕМЯ ПО САЙТАМ',
      summary: 'Видно, сколько мегабайт и в какую минуту скачано с каждого конкретного сайта.'
    },
    withVpn: {
      status: 'partial',
      badgeText: 'ВИДИТ ТОЛЬКО ОБЩИЙ ПОТОК К VPN',
      summary: 'Видит, что вы подключены к VPN-узлу и качаете трафик, но не знает, какие сайты внутри.'
    },
    legacyHttpOnly: {
      status: 'exposed',
      badgeText: 'ВИДИТ ВСЁ ДО БАЙТА',
      summary: 'Полная видимость всех действий.'
    },
    childMetaphor:
      'С ВПН наблюдатель у двери видит, что из вашей комнаты вынесли три больших запертых ящика по 10 килограммов в 18:00. Но лежат ли внутри книги, фильмы или письма — определить по ящику нельзя.',
    adultExplanation:
      'Любой наблюдатель в радиоэфире Wi-Fi или на оборудовании провайдера видит размер пакетов (MTU), частоту их отправки и IP-адрес вашего VPN-сервера. Если используется стандартный порт (например, UDP 51820 для WireGuard), перехватчик понимает сам факт работы VPN, а при использовании обфускации (VLESS / XTLS-Reality / Shadowsocks) трафик выглядит как обычный HTTPS к популярному зарубежному сайту.',
    protocolTerms: ['Traffic Analysis', 'Packet Timing & Volume', 'WireGuard UDP/51820', 'VLESS / XTLS-Reality Obfuscation']
  }
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'tls',
    term: 'TLS 1.3 (HTTPS)',
    fullName: 'Transport Layer Security 1.3',
    osiLayer: 'L4/L7 (Между транспортом и приложением)',
    childAnalogy:
      'Автоматический титановый сейф, в который браузер запирает каждую страницу, сообщение и пароль перед отправкой по проводам.',
    adultMechanic:
      'Криптографический протокол, обеспечивающий шифрование (AEAD: AES-256-GCM или ChaCha20-Poly1305), целостность и аутентификацию сервера по сертификату X.509.',
    whyItMattersForInterceptor:
      'Именно благодаря TLS 1.3 перехватчик в той же Wi-Fi сети даже БЕЗ VPN не может прочитать ваши пароли, сообщения и увидеть конкретную открытую страницу сайта.'
  },
  {
    id: 'pfs_ecdhe',
    term: 'PFS и ECDHE',
    fullName: 'Perfect Forward Secrecy / Elliptic Curve Diffie-Hellman Ephemeral',
    osiLayer: 'Криптографический обмен ключами',
    childAnalogy:
      'Одноразовый ледяной ключ, который создаётся на один разговор и бесследно тает в ту же секунду, когда вы закрываете вкладку сайта.',
    adultMechanic:
      'Механизм генерации сессионных ключей через эфемерные точки на эллиптической кривой (Curve25519 / P-256). Приватные параметры живут только в ОЗУ и никогда не записываются на диск и не передаются по сети.',
    whyItMattersForInterceptor:
      'Гарантирует, что запись вашего трафика бесполезна: ни прошлые, ни будущие сессии невозможно расшифровать, даже если перехватчик позже получит доступ к вашему устройству или серверу.'
  },
  {
    id: 'sni',
    term: 'SNI',
    fullName: 'Server Name Indication (Расширение TLS ClientHello)',
    osiLayer: 'L6/L7 (Рукопожатие TLS)',
    childAnalogy:
      'Наклейка с названием компании-получателя («ru.wikipedia.org») на внешней крышке запертого сейфа.',
    adultMechanic:
      'Текстовое поле в первом незашифрованном пакете TLS ClientHello, сообщающее серверу, сертификат какого именно домена нужно предъявить клиенту.',
    whyItMattersForInterceptor:
      'Главный источник утечки метаданных без VPN: перехватчик в сети и система ТСПУ провайдера читают поле SNI и узнают, на какой сайт вы зашли (хотя и не видят, что вы там делаете).'
  },
  {
    id: 'vpn_tunnel',
    term: 'VPN-туннель (WireGuard / VLESS)',
    fullName: 'Virtual Private Network (Инкапсуляция L3/L4)',
    osiLayer: 'L3 (Сетевой уровень — интерфейс TUN)',
    childAnalogy:
      'Непрозрачная бронированная труба от вашего ноутбука до доверенного сервера в другой стране, внутри которой едут ваши обычные сейфы HTTPS.',
    adultMechanic:
      'Технология инкапсуляции, при которой весь исходный IP-пакет (включая его заголовки, DNS-запросы и TLS SNI) шифруется и упаковывается внутрь нового внешнего пакета до IP-адреса VPN-узла.',
    whyItMattersForInterceptor:
      'Полностью ослепляет локального перехватчика в Wi-Fi и интернет-провайдера: они больше не видят ни домены сайтов (SNI/DNS), ни их IP-адреса.'
  },
  {
    id: 'dns_doh',
    term: 'DNS и DoH',
    fullName: 'Domain Name System / DNS-over-HTTPS',
    osiLayer: 'L7 (Служба разрешения имён)',
    childAnalogy:
      'Телефонная книга интернета, которая переводит понятное имя «wikipedia.org» в цифровой номер телефона компьютера «91.198.174.192».',
    adultMechanic:
      'Классический DNS работает по открытому протоколу UDP/53. Современный DoH (DNS-over-HTTPS) или DNS внутри VPN шифрует эти запросы.',
    whyItMattersForInterceptor:
      'Без VPN и без DoH перехватчик в локальной сети видит ваши открытые DNS-запросы и может попытаться подменить ответ (DNS Spoofing), но браузер заметит подмену из-за несовпадения TLS-сертификата.'
  }
];
