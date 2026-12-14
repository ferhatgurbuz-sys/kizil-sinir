/* ---------- English (partial): metin düğümlerini çalışma anında çevirir ---------- */
const EN_X = {
  "Hesap aç": "Create account", "Oynamak için bir hesap açman gerekir: bir ad, bir görsel ve bir şifre seç. Hesap yalnızca bu tarayıcıda saklanır.": "You need an account to play: pick a name, an avatar and a password. The account is stored only in this browser.",
  "Ortak dünya": "Shared world", "Ortak dünya açık": "Shared world is open", "Ortak oyuna gir": "Join the shared game", "Başlıyor": "Starting", "Oyunu yöneten:": "Hosted by:", "Hemen başlat": "Start now", "Ayrıl": "Leave",
  "Şu an açık oyun yok. Sen girersen ortak dünyayı başlatırsın.": "No game is open right now. If you join, you start the shared world.",
  "Herkes aynı oyunda oynar; oda kurulmaz. Girince boştaki bir ülkeyi seçersin (en fazla 12 oyuncu). Oyun açıksa hemen katılırsın, açık değilse sen başlatırsın. Tur süresi 60 sn.": "Everyone plays in the same game; no rooms are created. When you enter you pick a free country (up to 12 players). If a game is open you join it, otherwise you start it. Turn timer 60 s.",
  "Ortak dünya aranıyor...": "Looking for the shared world...", "Ortak dünyaya bağlanılıyor...": "Connecting to the shared world...",
  "Salona bağlanılamadı; internet ya da röle engelli olabilir.": "Could not connect to the lobby; the internet or the relay may be blocked.",
  "Ülkeni seçtin. Ortak dünya birkaç saniye içinde başlıyor...": "Country chosen. The shared world starts in a few seconds...",
  "Aynı anda kurulan başka bir ortak dünya bulundu; ona geçiyorsun...": "Another shared world was created at the same time; switching to it...",
  "Ortak dünyayı sen başlatıyorsun: ülkeni seç, oyun birkaç saniye içinde kendiliğinden başlar. Başkaları salondan aynı oyuna girer ve boştaki bir ülkeyi seçer. Sayfayı açık tut: oyunu senin ekranın yönetir, sen çıkarsan oyun kapanır.": "You are starting the shared world: pick your country and the game starts by itself in a few seconds. Others enter the same game from the lobby and pick a free country. Keep this page open: your screen runs the game, and if you leave it ends.",
  "Dünyayı yöneten oyuncu yanıt vermedi (kapanmış olabilir).": "The world's host did not respond (it may have closed).",
  "Sohbet": "Chat", "Gazete": "Newspaper", "Diplomasi": "Diplomacy", "Tam ekran": "Fullscreen", "Menü": "Menu", "Ülkem": "My country", "Başkent": "Capital", "Gelişim": "Development", "İstatistik": "Statistics",
  "+ Yakın": "+ Closer", "− Uzak": "− Farther", "Dünya": "World", "Haber akışı": "News feed", "Turu atla": "Skip turn", "Boşluk": "Space", "Sesi açmak için bir yere tıkla": "Click anywhere to enable sound", "Geç ›": "Skip ›",
  "Sıra tabanlı dünya savaşı": "Turn-based world war", "Başla": "Start", "Hesap aç": "Create account", "Ayarlar": "Settings", "Nasıl oynanır": "How to play", "Oyun türü": "Game mode", "Tek oyunculu": "Single player",
  "Botlara karşı oyna. Oyun tarayıcında kaydedilir.": "Play against bots. The game is saved in your browser.", "Çevrim içi": "Online", "Oda kur ya da kodla odaya katıl. En fazla 6 oyuncu.": "Create a room or join one with a code. Up to 6 players.", "Geri": "Back",
  "Zorluk": "Difficulty", "Kolay": "Easy", "Normal": "Normal", "Zor": "Hard", "Tur sınırı": "Turn limit", "Yok": "None", "Senaryo": "Scenario", "Serbest dünya": "Free world", "Soğuk Savaş": "Cold War", "Dünya Savaşı arifesi": "Eve of the World War",
  "Bugünün haritası. Rastgele sınır çatışmalarıyla başlar.": "Today's map. Starts with random border clashes.",
  "İki blok: Batı ittifakı ve Doğu bloku. Blok içinde ittifak, bloklar arası düşmanlık var; henüz açık savaş yok. Kıvılcımı sen çakabilirsin.": "Two blocs: a Western alliance and an Eastern bloc. Allies inside each bloc, hostility between them; no open war yet. You can strike the spark.",
  "1930'ların sonu (modern sınırlarla): Mihver ve Müttefikler. Almanya–Polonya, Fransa/İngiltere–Almanya ve Japonya–Çin cepheleri açık; Almanya ile Rusya'nın saldırmazlık paktı var.": "Late 1930s (with modern borders): Axis and Allies. The Germany–Poland, France/UK–Germany and Japan–China fronts are open; Germany and Russia have a non-aggression pact.",
  "Savaş sisi": "Fog of war", "Kapalı": "Off", "Açık": "On", "Açıkken yalnızca kendi, müttefik ve komşu eyaletlerin askerlerini görürsün.": "When on, you only see troops in your own, allied and neighboring provinces.", "Savaşa başla": "Start the war",
  "Oda kur": "Create room", "Kod üretilir, arkadaşların kodu girip katılır. En fazla 6 oyuncu; kalan ülkeleri botlar yönetir.": "A code is generated; friends enter it to join. Up to 6 players; bots run the remaining countries.",
  "Odaya katıl": "Join room", "Oda sahibinin verdiği 4 harfli kodu gir.": "Enter the 4-letter code from the room host.", "Katıl": "Join", "Uzaktaki arkadaşla (internet, sunucusuz)": "With a remote friend (internet, serverless)",
  "Davetli oda kur": "Host with invite codes", "Davet koduyla katıl": "Join with invite code", "Hesap": "Account", "Oyuncu adı": "Player name", "Görsel": "Avatar", "Fotoğraf yükle": "Upload photo", "Renk": "Color", "Şifre": "Password",
  "Oynanan": "Played", "Zafer": "Victory", "Yenilgi": "Defeat", "Atom çağı": "Atomic age", "İlk nükleer bombanı fırlat.": "Launch your first nuclear bomb.", "Fatih": "Conqueror", "Başlangıçta senin olmayan 10 eyalet ele geçir.": "Capture 10 provinces that were not yours at the start.",
  "Devleti sil": "Erase a state", "Bir ülkeyi tamamen fethet.": "Completely conquer a country.", "Dünya senin": "The world is yours", "Bir oyunu kazan.": "Win a game.", "Barışçı zafer": "Peaceful victory", "Hiç savaş ilan etmeden bir oyunu kazan.": "Win a game without declaring war.",
  "Dayanıklı": "Resilient", "100 gün hayatta kal.": "Survive 100 days.", "Dost bul": "Make a friend", "Bir ülkeyle ittifak kur.": "Form an alliance with a country.", "Deniz aşırı": "Overseas", "İlk çıkarmanı yap.": "Carry out your first landing.",
  "Tam cephanelik": "Full arsenal", "Tank, uçak, gemi, füze ve nükleer bombadan en az birer tane bulundur.": "Hold at least one each of tank, jet, ship, missile and nuclear bomb.", "Büyük ordu": "Big army", "Toplam 100.000 askere ulaş.": "Reach 100,000 troops in total.",
  "Tüccar": "Merchant", "3 ülkeyle ticaret anlaşması yap.": "Sign trade agreements with 3 countries.", "Şemsiye": "Umbrella", "Bir nükleer kalkan kur.": "Build a nuclear shield.", "Efendi": "Overlord", "Bir ülkeyi vasalın yap.": "Make a country your vassal.",
  "Bilim insanı": "Scientist", "Teknolojiyi 10. seviyeye çıkar.": "Raise Technology to level 10.", "Her turda gazete göster": "Show newspaper every turn", "Tur bitince o turun tüm olayları bir gazetede açılır.": "After each turn all events open in a newspaper.",
  "Eyalet sınır çizgileri": "Province borders", "Eyaletler arası ince çizgiler.": "Thin lines between provinces.", "Şehir adları": "City names", "Yakınlaştıkça büyükten küçüğe şehir adları ve noktaları.": "City names and dots appear from big to small as you zoom in.",
  "Asker sayıları": "Troop numbers", "Eyaletlerin üzerindeki sayılar.": "Numbers shown on provinces.", "Ülke adları": "Country names", "Uzaktan bakınca ülke adları.": "Country names when zoomed out.", "Ses efektleri": "Sound effects", "Savaş, fetih, barış ve tur sesleri.": "War, conquest, peace and turn sounds.",
  "Müzik": "Music", "Oyun temalı arka plan şarkısı (M). Savaştayken tempo ve sertlik artar.": "Game-themed background music (M). Tempo and intensity rise during war.", "Oyun içi müzik tarzı": "In-game music style",
  "Oyun başlayınca çalar. Destan: görkemli, sinematik, yaylılar ve taiko. Gergin: yumuşak, tekinsiz atmosfer. Gerilim: sert, davullu. Marş: sakin minör marş. Menülerde her zaman Marş çalar.": "Plays once the game starts. Destan: grand and cinematic, strings and taiko. Gergin: soft, uneasy atmosphere. Gerilim: hard, drum-driven. Marş: calm minor march. Menus always play the march.",
  "Gergin": "Tense", "Destan": "Epic", "Müzik sesi": "Music volume", "Oyun ve menü müziğinin yüksekliği.": "Loudness of game and menu music.", "Efekt sesi": "Effects volume", "Silah, savaş ve arayüz sesleri.": "Weapon, battle and interface sounds.",
  "Gün": "Day", "Altın": "Gold", "Asker": "Troops", "İşgücü": "Manpower", "Eyalet": "Provinces", "Savaş": "War", "yok": "none", "Nüfus": "Population", "Gelir": "Income", "Barıştasın": "You are at peace",
  "İşgücü havuzu": "Manpower pool", "Gelişim: nüfus, ekonomi, teknoloji": "Development: population, economy, technology", "Tık": "Click", "eyalet seç ·": "select province ·", "Tekerlek": "Wheel", "yakınlaştır ·": "zoom ·", "Sürükle": "Drag", "kaydır": "pan",
  "turu bitir ·": "end turn ·", "diplomasi ·": "diplomacy ·", "gazete ·": "newspaper ·", "asker al ·": "buy troops ·", "ordu ·": "army ·", "çıkarma ·": "landing ·", "istatistik ·": "statistics ·", "tam ekran ·": "fullscreen ·", "müzik ·": "music ·", "yardım ·": "help ·", "seçimi bırak": "deselect",
  "Kendi eyaletlerinden birine tıkla, sonra komşu eyalete tıkla. Başka bir ülkeye saldırmak için önce savaş ilan et (sağdaki kart).": "Click one of your provinces, then a neighboring province. To attack another country, declare war first (card on the right).",
  "Seçili eyalet": "Selected province", "Hedef eyalet": "Target province", "Senin": "Yours", "Savunma": "Defense", "Asker topla": "Recruit troops", "altın": "gold", "asker": "troops", "(10 asker = 1 altın)": "(10 troops = 1 gold)", "Satın al": "Buy", "Gönderilecek asker": "Troops to send",
  "Silah deposu": "Weapons depot", "Tank": "Tank", "Savaş uçağı": "Fighter jet", "Savaş gemisi": "Warship", "Füze": "Missile", "Nükleer bomba": "Nuclear bomb", "Hava savunma": "Air defense", "Nükleer kalkan": "Nuclear shield", "birlikle": "with troops", "Saldır": "Strike", "Hedef seç": "Pick target", "savunma": "defense",
  "Ordu gönder": "Send army", "uzak hedefe yürüt": "march to a far target", "Çıkarma": "Landing", "gemiyle, kıyıdan kıyıya": "by ship, coast to coast", "Kale kur": "Build fort", "Topla": "Gather", "komşulardan buraya": "from neighbors to here", "Dağıt": "Spread", "komşulara eşit": "equally to neighbors",
  "hedefe tıkla": "click the target", "kıyı hedefe tıkla": "click a coastal target", "bu eyalet kıyıda değil": "this province is not coastal", "birlikle": "with troops",
  "Komşu eyalete tıklarsan kaydırıcıdaki kadar asker hemen gider.": "Click a neighboring province and that many troops go at once.",
  "Başkent:": "Capital:", "· Ekonomi": "· Economy", "· Teknoloji": "· Technology", "· Nüfus pol.": "· Pop. policy", "Ekonomi": "Economy", "Teknoloji": "Technology", "Nüfus politikası": "Population policy",
  "Savaş ilan et": "Declare war", "Saldırmazlık": "Non-aggression", "10 gün": "10 days", "İttifak": "Alliance", "+ilişki": "+relations", "Ticaret anlaşması": "Trade agreement", "+%8 gelir": "+8% income", "Ambargo koy": "Impose embargo", "−gelir": "−income", "Diplomasi ekranı": "Diplomacy screen",
  "Ticareti bitir": "End trade", "+gelir": "+income", "Ambargoyu kaldır": "Lift embargo", "Barış öner": "Offer peace", "Vasal yap": "Make vassal", "güç < %40": "power < 40%", "Barışı kabul et": "Accept peace", "Reddet": "Reject", "Serbest bırak": "Release", "İttifakı boz": "Break alliance", "İttifak öner": "Offer alliance", "Paktı boz": "Break pact",
  "Müttefik": "Ally", "Senin vasalın": "Your vassal", "Efendin (vasalısın)": "Your overlord (you are a vassal)", "Barış": "Peace", "Düşman": "Enemy", "Soğuk": "Cold", "Tarafsız": "Neutral", "Dostane": "Friendly", "Yakın dost": "Close friend", "Barış önerdi": "Offered peace",
  "Bağımsız bölge": "Independent region", "Sahipsiz eyalet. Savaş ilan etmeden doğrudan saldırabilirsin.": "Unowned province. You can attack directly without declaring war.", "★ başkent": "★ capital", "kaleli": "fortified", "bu tur hareket etti": "moved this turn",
  "Ülke ara": "Search country", "Kapat (Esc)": "Close (Esc)", "Kapat": "Close", "Geliştir": "Upgrade", "Seviye": "Level", "En üst seviye": "Max level", "Saldırı ve savunma": "Attack and defense", "Asker havuzu": "Manpower pool", "Dünya sıralaması (eyalet)": "World ranking (provinces)", "Ülke": "Country", "Eyalet sayısı, gün gün": "Provinces, day by day",
  "Çizgiler: sen, diğer oyuncular ve oyun başında en büyük 8 ülke.": "Lines: you, other players and the 8 biggest countries at the start.", "Birkaç tur oynayınca çizgiler belirir.": "Lines appear after a few turns.", "Cephe Postası": "Front Gazette", "Devam et": "Continue", "Boşluk ya da Enter": "Space or Enter",
  "Olay": "Event", "Fetih": "Conquest", "Çöküş": "Collapse", "Savaş cephesi": "War front", "Diplomasi ve barış": "Diplomacy and peace", "Olaylar ve ekonomi": "Events and economy", "Seni ilgilendirenler": "Concerning you", "Dünya sakin. Bugün kayda değer bir olay yok.": "The world is calm. Nothing noteworthy today.",
  "Amaç": "Goal", "Harita": "Map", "Asker toplamak": "Recruiting troops", "Asker göndermek": "Sending troops", "Savaş ve diplomasi": "War and diplomacy", "Gelişim ve olaylar": "Development and events", "İleri": "Next", "Geç": "Skip", "Bir daha gösterme": "Don't show again", "Başlangıç": "Start",
  "Dünyadaki eyaletlerin dörtte birini (vasallar dahil) ele geçir. Oyun turlarla oynanır: istediğin kadar hamle yap, sonra": "Capture a quarter of the world's provinces (vassals included). The game is turn-based: make as many moves as you like, then",
  "ile turu bitir. Her tur bir gazete tüm olayları yazar.": "to end the turn. Each turn a newspaper reports all events.", "yakınlaştırır,": "zooms,", "sürükleyerek": "dragging", "kaydırırsın. Bir eyalete tıklayınca sağda kartı açılır. Yakınlaştıkça şehir adları ve asker sayıları görünür.": "pans the map. Click a province to open its card on the right. City names and troop counts appear as you zoom in.",
  "Kendi eyaletini seç. Altındaki": "Select one of your provinces. Use the", "yatay kaydırıcıyla": "horizontal slider", "kaç asker alacağını ayarla ve": "below it to set how many troops to buy and press", "'a bas. Her eyaletin asker havuzu, nüfusuna göre dolar. Altın tur başına gelir.": ". Each province's manpower pool fills according to its population. Gold arrives every turn.",
  "komşu eyalete": "neighboring province", "tıkla: kaydırıcıdaki kadar asker hemen gider. Uzaktaki hedefler için": "to send as many troops as the slider says. For far targets use", "(karadan, turda 2 eyalet) ya da kıyıdaysan": "(by land, 2 provinces per turn) or, if coastal,", "(gemiyle) kullan.": "(by ship).",
  "Başka bir ülkenin eyaletine tıkla, kartındaki": "Click a province of another country and press", "'e bas. Birlikler 2 tur seferber olur, sonra saldırabilirsin.": "on its card. Troops mobilize for 2 turns, then you can attack.", "ile barış, saldırmazlık, ittifak ve vasallık kurarsın.": "opens peace, non-aggression, alliance and vassalage.",
  "ile nüfus, ekonomi ve teknolojiyi geliştir. İsyan, kıtlık, salgın gibi olaylar çıkabilir.": "upgrades population, economy and technology. Events like revolts, famine and plague can happen.", "ile istatistikleri,": "shows statistics,", "ile tam ekranı aç. Çevrim içi odada sohbet için": "toggles fullscreen. For chat in an online room press",
  "senin": "yours", "Ana menü": "Main menu", "Oyuna dön": "Back to game", "Kaydetmeden çık": "Quit without saving", "Hazırsın": "You are ready", "Turu bitir": "End turn", "geri almak için tıkla": "click to undo",
  "Çıkış yap (kilitle)": "Sign out (lock)", "Hesabı sil": "Delete account", "Kaydet": "Save", "Giriş": "Sign in", "Şifre yanlış.": "Wrong password.", "Ana menüye dön": "Back to main menu",
  "Sürekli": "Continue", "Devam": "Continue", "Kayıtlı oyun yüklendi.": "Saved game loaded.", "Başarımlar": "Achievements", "Kolay ": "Easy ", "Oyuncular (en fazla 6)": "Players (up to 6)", "Tur süresi (sn)": "Turn timer (s)", "Oyunu başlat": "Start game", "Odadan ayrıl": "Leave room",
  "Online oda": "Online room", "Ülken": "Your country", "Oda sahibinin başlatması bekleniyor...": "Waiting for the host to start...", "Ülke seç": "Pick a country",
  "Zafer ·": "Victory ·", "Oyun bitti": "Game over", "Savaşta": "At war", "Barışta": "At peace", "Barış ·": "Peace ·", "eyalet": "provinces", "Devlet yok oldu": "State destroyed", "Müttefik:": "Allies:", "Savaşta:": "At war:", "Barıştasın.": "You are at peace.",
  "@aria-label:Dünya haritası": "World map", "@title:Ülkene git": "Go to your country", "@title:Tam ekran (F)": "Fullscreen (F)", "@aria-label:Araçlar": "Tools", "@aria-label:Yakınlaştır": "Zoom in", "@aria-label:Uzaklaştır": "Zoom out",
  "@placeholder:Mesaj yaz, Enter ile gönder": "Type a message, Enter to send", "@placeholder:Ülke ara": "Search country", "@placeholder:Adın": "Your name", "@placeholder:KOD": "CODE", "@placeholder:Şifre (en az 4 karakter)": "Password (at least 4 characters)", "@placeholder:Şifre tekrar": "Repeat password",
  "@aria-label:Müzik sesi": "Music volume", "@aria-label:Efekt sesi": "Effects volume",
  "@title:Birliklerle birlikte gider: saldırıda 450, savunmada 250 asker gücü": "Moves with troops: worth 450 troops on attack, 250 on defense",
  "@title:Menzil 70, uçak başına 500 asker vurur, %12 kayıp, tekrar kullanılır": "Range 70, hits 500 troops per jet, 12% losses, reusable",
  "@title:Kıyıdan kıyıya, menzil 60, gemi başına 650 asker vurur, %8 kayıp": "Coast to coast, range 60, hits 650 troops per ship, 8% losses",
  "@title:Menzil 110, füze başına 800 asker vurur, kullanılınca biter": "Range 110, hits 800 troops per missile, consumed on use",
  "@title:Menzil 170, hedefte askerin %97'sini yok eder, tüm dünya seni düşman bilir": "Range 170, destroys 97% of troops at the target; the whole world turns against you",
  "@title:Eyaleti korur: gelen her füzeyi 1 birimle düşürür, uçakların bir kısmını vurur. Kullanılan birim harcanır": "Protects the province: each unit shoots down 1 incoming missile and part of the jets. Used units are consumed",
  "@title:Ülke genelinde işler: ülkene atılan nükleer bombayı %65 ihtimalle düşürür, düşürünce kalkan harcanır": "Works country-wide: shoots down a nuke aimed at you with 65% chance; the shield is consumed",
  "Nükleer saldırılar arasında en az 3 gün geçmeli.": "At least 3 days must pass between nuclear strikes.", "Yeterli altın yok.": "Not enough gold.", "Bu eyalet senin değil.": "This province is not yours.", "Komut gönderildi.": "Command sent.",
  "Hazırsın. Diğer oyuncular bekleniyor.": "You are ready. Waiting for other players.", "Hazır işaretini geri aldın.": "Ready mark withdrawn.", "Ordu bulunamadı.": "Army not found.", "Ordu bulunduğu eyaleti kaybetti.": "The army lost the province it was in.", "Geçersiz hamle.": "Invalid move.", "Geçersiz ülke.": "Invalid country.",
  "Gönderecek asker yok.": "No troops to send.", "Ticaret anlaşması yok.": "No trade agreement.", "Zaten ticaret anlaşmanız var.": "You already have a trade agreement.", "Ticaret anlaşması sona erdi.": "Trade agreement ended.", "Ambargo kaldırıldı.": "Embargo lifted.", "Müttefikine ambargo uygulanmaz.": "You cannot embargo an ally.",
  "Zaten ambargo uyguluyorsun.": "You already impose an embargo.", "Ambargo yok.": "No embargo.", "İttifak bozuldu.": "Alliance broken.", "Pakt bozuldu.": "Pact broken.", "Savaşta değilsiniz.": "You are not at war.", "Savaşırken pakt yapılamaz.": "Cannot sign a pact while at war.", "Savaşırken ittifak kurulamaz.": "Cannot form an alliance while at war.",
  "Savaşırken ticaret anlaşması yapılamaz.": "Cannot sign a trade agreement while at war.", "Ambargo sürerken ticaret anlaşması yapılamaz.": "No trade agreement while an embargo lasts.", "Yalnızca komşu ülkelere savaş ilan edebilirsin.": "You can only declare war on neighboring countries.",
  "Savaş ilan edilemedi. Ateşkes, pakt, ittifak ya da vasallık var.": "War could not be declared. There is a truce, pact, alliance or vassalage.", "Bu öneri artık geçerli değil.": "This offer is no longer valid.", "Bu ülke senin vasalın değil.": "This country is not your vassal.",
  "Savaş gemisi için eyalet kıyıda olmalı.": "The province must be coastal for a warship.", "Kendi eyaletine saldıramazsın.": "You cannot attack your own province.", "Savaş gemisi yalnızca kıyıdan kıyıya vurur.": "Warships only strike coast to coast.", "Geçersiz saldırı emri.": "Invalid strike order.",
  "Bu eyalet deposu dolu.": "This province's depot is full.", "Bu eyaletin deposu dolu.": "This province's depot is full.", "Geçersiz ordu emri.": "Invalid army order.", "Yola çıkarmak için en az 2 asker gerekir.": "At least 2 troops are needed to set off.", "Geçersiz çıkarma emri.": "Invalid landing order.", "Gemiye bindirmek için en az 2 asker gerekir.": "At least 2 troops are needed to board ships.",
  "Çıkarma için hem çıkış hem hedef eyalet kıyıda olmalı.": "Both the origin and target province must be coastal for a landing.", "Hedef donanmanın menzilinden uzak. Daha yakın bir kıyı eyaleti seç.": "The target is out of fleet range. Pick a nearer coastal province.", "Hareket için en az 2 asker gerekir.": "At least 2 troops are needed to move.",
  "Kale kurulamadı. Altın yetmiyor ya da kale zaten var.": "Fort could not be built. Not enough gold or one exists already.", "Dağıtmak için yeterli asker ya da komşu eyaletin yok.": "Not enough troops or neighboring provinces to spread.",
  "Toplanacak asker yok. Komşu eyaletler senin olmalı, hareket etmemiş olmalı ve en az 2 askeri olmalı.": "No troops to gather. Neighbors must be yours, unmoved, and hold at least 2 troops.",
  "Oyuncu ülkeleriyle ticaret anlaşması henüz yapılamıyor.": "Trade agreements with player countries are not available yet.", "Oyuncu ülkeleriyle pakt henüz yapılamıyor.": "Pacts with player countries are not available yet.", "Oyuncu ülkeleriyle ittifak henüz yapılamıyor.": "Alliances with player countries are not available yet.",
  "Savaştığın ülkeye hediye gönderilmez.": "You cannot send gifts to a country you are at war with.", "Savaş yeni başladı. En az 2 gün geçmeden barış önerilemez.": "The war just began. Peace cannot be offered before 2 days pass.", "Vasal yapmak için yapay zeka ülkesiyle savaşta olmalısın.": "To make a vassal you must be at war with an AI country.",
  "Sert kış bastırdı. Bu gün tüm saldırılar %15 zayıf.": "A harsh winter set in. All attacks are 15% weaker today.", "Sert kış cepheleri durma noktasına getirdi. Saldırılar bu gün %15 zayıf.": "A harsh winter froze the fronts. Attacks are 15% weaker today.", "Tüm oyuncu devletleri yok oldu.": "All player states were destroyed.", "Tüm rakipler yok oldu.": "All rivals were destroyed.",
  "Kış:": "Winter:", "saldırılar %15 zayıf.": "attacks are 15% weaker.", "Zafer!": "Victory!", "Savaşta, ": "At war, ", "Davet kodu üretilemedi.": "Could not generate an invite code.", "Oda dolu (en fazla 6 oyuncu).": "Room is full (up to 6 players).", "Bağlan": "Connect",
  "English: menüleri, panelleri ve çoğu mesajı çevirir; harita adları ve bazı metinler Türkçe kalır.": "Translates menus, panels and most messages; map names and some texts stay Turkish.", "Dil / Language": "Language",
  "Kod kopyala-yapıştır ile iki bilgisayar doğrudan bağlanır (WhatsApp'tan kodu gönder). Oda sahibi \"Davetli oda kur\" der ve her arkadaşı için kod üretir.": "Two computers connect directly by copy-pasting codes (send the code via WhatsApp). The host presses \"Host with invite codes\" and generates a code for each friend.",
  "Çevrim içi oda, bu sayfayı aynı anda açık tutan ve sayfaya erişim hakkı olan kişilerle çalışır. Sayfanın sahibi arkadaşlarını paylaşım menüsünden davet etmelidir; yalnızca görüntüleme izni olanlar oyuna komut gönderemez.": "An online room works with people who keep this page open at the same time and have access to it. The page owner must invite friends from the share menu; view-only users cannot send commands.",
  "Hesap ve şifre yalnızca bu tarayıcıda saklanır (şifre özet olarak, düz yazı değil). Bu bir sunucu hesabı değildir: tarayıcı verisini silersen ya da başka bilgisayara geçersen hesap yoktur; şifre başkasının bu tarayıcıda profilini açmasını engeller. Adın ve görselin çevrim içi odalarda görünür.": "Account and password are stored only in this browser (the password as a hash, not plain text). This is not a server account: if you clear browser data or switch computers it is gone; the password only stops others from opening your profile in this browser. Your name and avatar are visible in online rooms.",
  "Komşu eyalete tıklarsan kaydırıcıdaki kadar asker hemen gider. Uzak hedef için": "Click a neighboring province and that many troops go at once. For a far target use",
  "Her eyalet kendi nüfusuna göre asker toplar: havuz eyaletin nüfusunun (milyon) 1000 katıdır (en az 300) ve her tur %12 yenilenir; her eyalette en çok 300.000 asker olur. 10 asker 1 altındır. Silahlar (tank, savaş uçağı, savaş gemisi, füze, nükleer bomba) eyalet panelindeki Silah deposundan alınır. Eyalet kaybedersen nüfusun ve gelirin düşer, fethettiğin eyaletlerin nüfusu ve geliri sana geçer.": "Each province recruits by its own population: the pool is 1000 × the province's population (millions, at least 300) and regrows 12% per turn; a province holds at most 300,000 troops. 10 troops cost 1 gold. Weapons (tank, jet, warship, missile, nuclear bomb, defenses) are bought from the Weapons depot in the province panel and need Technology levels. Losing provinces lowers your population and income; conquered provinces add theirs to you.",
  "(gelirin düşer).": "(your income drops).", "Eyaleti seçip": "Select a province and",
  "Hedef eyalet ·": "Target province ·", "Sen ona ambargo uyguluyorsun.": "You are imposing an embargo on it.",
  "Herkese açık salon": "Public lobby", "Genel sohbet, açık odalar; boşta bir ülkeyi seçip herkesle oyna (en fazla 12 oyuncu).": "Global chat and open rooms; pick a free country and play with everyone (up to 12 players).",
  "sohbet ve ortak dünya bilgisi, salonu açan herkesin görebildiği ortak bir kanaldan geçer (adın ve yazdıkların dahil, kimse sınırlamaz). Oyun içi veriler ise oyuncular arasında doğrudan bağlantıyla taşınır. Her giren, kimsenin almadığı bir ülkeyi seçip ortak oyuna girer; oyun sürerken de katılabilirsin.": "chat and the shared-world info go through a shared channel that anyone opening the lobby can read (your name and messages included, nobody moderates it). In-game data travels directly between players. Everyone who enters picks a country nobody has taken; you can also join while a game is running.",
  "Herkese açık:": "Public:", "Salona bağlanılıyor...": "Connecting to the lobby...", "Salona bağlısın.": "You are connected to the lobby.", "Salona bağlanılamadı, yeniden deneniyor... (internet ya da röle engelli olabilir)": "Could not connect to the lobby, retrying... (internet or relay may be blocked)",
  "Açık odalar": "Open rooms", "Herkese açık oda kur": "Create public room", "Genel sohbet": "Global chat", "Gönder": "Send", "Henüz mesaj yok. İlk mesajı sen yaz.": "No messages yet. Write the first one.", "Şu an açık oda yok. İlk odayı sen kur.": "No open rooms right now. Create the first one.",
  "Katıl ve ülke seç": "Join and pick a country", "Odayı kurunca ülkeni seç; başkaları listeden katılır, her biri boştaki bir ülkeyi seçer (en fazla 12 oyuncu). Tur süresi 60 sn olarak başlar.": "After creating the room pick your country; others join from the list, each picking a free country (up to 12 players). The turn timer starts at 60 s.",
  "Oyun sürüyor ·": "Game in progress ·", "Boşta bir ülke seç": "Pick a free country", "Başka oyuncunun almadığı, hâlâ ayakta bir ülkeyi seçersen oyuna girersin. Ülken o ana kadar yapay zekâ tarafından yönetiliyordu.": "Pick a country that no other player has and that is still standing to join the game. Until now an AI was running it.",
  "Katılma isteği gönderildi...": "Join request sent...", "Oda sahibine bağlanılıyor...": "Connecting to the room host...", "Bu ülke alınamaz.": "This country cannot be taken.", "Biraz yavaş yaz.": "Type a little slower.",
  "Bağlantı kurulamadı (ağ ya da güvenlik duvarı engelliyor olabilir). Tekrar dene.": "Connection failed (a network or firewall may be blocking it). Try again.", "Bağlantı kurulamadı. Tekrar dene.": "Connection failed. Try again.", "Röle ulaşılamıyor.": "Relay unreachable.", "Oda sahibi yanıt vermedi (oda kapanmış olabilir).": "The host did not respond (the room may be closed).",
  "Mesaj gönderilemedi (röle ulaşılamıyor ya da hız sınırı).": "Message not sent (relay unreachable or rate limit).", "Mesaj yaz, Enter ile gönder": "Type a message, Enter to send",
  "Başla ›": "Start ›", "Sürükle ›": "Drag ›", "Seçili": "Selected", "Seçili ülke": "Selected country"
};
const EN_P = [
  [/^(\d+)\/(\d+) oyuncu$/u, "$1/$2 players"],
  [/^(\d+(?:[.,]\d+)?) ?([MB])? nüfus · (\d+) eyalet$/u, (m, a, u, n) => `${enNum(a)}${u ? (u === "B" ? "k" : " M") : ""} pop. · ${n} provinces`],
  [/^(\d+(?:[.,]\d+)?) ?([MB]) nüfus$/u, (m, a, u) => `${enNum(a)}${u === "B" ? "k" : " M"} pop.`],
  [/^(\d+(?:[.,]\d+)?) ?([MB])$/u, (m, a, u) => `${enNum(a)}${u === "B" ? "k" : " M"}`],
  [/^(\d+(?:[.,]\d+)?)B$/u, (m, a) => `${enNum(a)}k`],
  [/^x(\d+),(\d+)$/u, "x$1.$2"],
  [/^Gazete \((\d+)\)$/u, "Newspaper ($1)"], [/^Diplomasi \((\d+)\)$/u, "Diplomacy ($1)"],
  [/^(\d+)\. gün$/u, "day $1"], [/^Savaşta, (\d+)\. gün$/u, "At war, day $1"], [/^Savaşta, (\d+)\. gün · (\d+) eyalet$/u, "At war, day $1 · $2 provinces"], [/^Barış · (\d+) eyalet$/u, "Peace · $1 provinces"],
  [/^Ülke seç \((\d+) ülke\)$/u, "Pick a country ($1 countries)"], [/^Gerçek dünya haritasında (\d+) ülke ve (\d+) eyalet\..*$/u, "$1 countries and $2 provinces on a real world map. Pick a country, grow its population, economy and technology; declare war, make peace, pacts and alliances. Each turn the world moves."],
  [/^Hedef: dünyanın dörtte biri \((\d+) eyalet, vasallar dahil\)\. Şu an (\d+)\.$/u, "Goal: a quarter of the world ($1 provinces, vassals included). Currently $2."],
  [/^Başarımlar · (\d+)\/(\d+)$/u, "Achievements · $1/$2"], [/^(.*) · açıldı$/u, "$1 · unlocked"],
  [/^Başarım:$/u, "Achievement:"], [/^İlişki: (.+) \(([-+−]?\d+)\)$/u, (m, w, v) => `Relations: ${enRel(w)} (${v})`],
  [/^Hediye (\d+)$/u, "Gift $1"], [/^Al (\d+)$/u, "Buy $1"], [/^Tek\. (\d+)$/u, "Tech $1"], [/^ülke geneli (\d+)$/u, "country-wide $1"], [/^(\d+) altın$/u, "$1 gold"], [/^(\d+) altın, savunma x1,5$/u, "$1 gold, defense x1.5"], [/^Geliştir\s*(\d+) altın$/u, "Upgrade $1 gold"],
  [/^Sonraki: \+(\d+)% gelir$/u, "Next: +$1% income"], [/^Sonraki: \+(\d+)% saldırı ve savunma$/u, "Next: +$1% attack and defense"], [/^Sonraki: havuz ve yenilenme \+%(\d+)$/u, "Next: pool and regrowth +$1%"], [/^\(\+%(\d+)\), tur başı %12 yenilenir$/u, "(+$1%), regrows 12% per turn"],
  [/^· nüfus havuzu (\d+) \/ (\d+)$/u, "· manpower pool $1 / $2"], [/^\/ (\d+) asker$/u, "/ $1 troops"], [/^· savunma$/u, "· defense"], [/^· nüfus$/u, "· population"],
  [/^(.+) ile (.+) arasında çatışma çıktı\.$/u, "Clashes broke out between $1 and $2."], [/^(.+) ile (.+) arasında savaş sürüyor\.$/u, "War is raging between $1 and $2."],
  [/^(.+), (.+)'\p{L}+ savaş ilan etti\. Birlikler seferber oluyor; ilk saldırı en erken (\d+)\. günde\.$/u, "$1 declared war on $2. Troops are mobilizing; the first attack is possible on day $3 at the earliest."],
  [/^(.+), müttefiki (.+) için (.+)'\p{L}+ savaş açtı\.$/u, "$1 declared war on $3 to support its ally $2."],
  [/^(.+) ile (.+) barış yaptı\.$/u, "$1 and $2 made peace."], [/^(.+) ile (.+) saldırmazlık paktı imzaladı\.$/u, "$1 and $2 signed a non-aggression pact."], [/^(.+), (.+)'\p{L}+ vasalı oldu\.$/u, "$1 became a vassal of $2."],
  [/^(.+) ile (.+) ticaret anlaşması imzaladı\.$/u, "$1 and $2 signed a trade agreement."], [/^(.+), (.+) ülkesine ambargo uyguladı\.$/u, "$1 imposed an embargo on $2."], [/^(.+) ve (.+) ittifak kurdu\.$/u, "$1 and $2 formed an alliance."],
  [/^(.+), (.+) ile ticaret anlaşmasını bitirdi\.$/u, "$1 ended its trade agreement with $2."], [/^(.+), (.+) üzerindeki ambargoyu kaldırdı\.$/u, "$1 lifted its embargo on $2."], [/^(.+) ve (.+) ittifakı sona erdi\.$/u, "The alliance of $1 and $2 ended."], [/^(.+), (.+) ile saldırmazlık paktını bozdu\.$/u, "$1 broke its non-aggression pact with $2."],
  [/^(.+), (.+)'\p{L}+ ait (.+) eyaletini aldı\.$/u, "$1 took $3 from $2."], [/^(.+), bağımsız (.+) bölgesini aldı\.$/u, "$1 took the independent region of $2."],
  [/^(.+) yok oldu\. Son eyaletini (.+) aldı\.$/u, "$1 was destroyed. $2 took its last province."], [/^(.+) başkenti düştü\. Hükümet (.+) eyaletine taşındı\. (.+) (\d+) altın ganimet aldı\.$/u, "$1's capital fell. The government moved to $2. $3 seized $4 gold in loot."],
  [/^(.+)'in büyümesi komşularını tedirgin etti\. Koalisyon kuruluyor\.$/u, "$1's growth worried its neighbors. A coalition is forming."], [/^(.+), (.+) sınırında asker yığıyor\.$/u, "$1 is massing troops on the $2 border."],
  [/^(.+), (.+) alanında (\d+)\. seviyeye ulaştı\.$/u, (m, c, f, l) => `${c} reached level ${l} in ${enDev(f)}.`],
  [/^(.+), (.+) eyaletinde isyan çıktı: (\d+) asker kaybedildi\.$/u, "A revolt broke out in $2, $1: $3 troops lost."], [/^(.+) kıtlıkla boğuşuyor: (\d+) altın gitti, asker havuzları küçüldü\.$/u, "$1 is struggling with famine: $2 gold lost, manpower pools shrank."],
  [/^(.+)'\p{L}+ salgın: (.+) etkilendi\.$/u, "Plague in $1: $2 affected."], [/^(.+)'\p{L}+ bereketli hasat ve ticaret patlaması: \+(\d+) altın\.$/u, "Bountiful harvest and trade boom in $1: +$2 gold."],
  [/^(.+)'\p{L}+ gönüllüler silaha sarıldı: (.+) eyaletine \+(\d+) asker\.$/u, "Volunteers took up arms in $1: +$3 troops to $2."], [/^(.+), (.+) eyaletinde deprem: kale yıkıldı, asker kaybı yaşandı\.$/u, "$1: earthquake in $2; the fort collapsed and troops were lost."],
  [/^(.+) yabancı yardım(?: paketi)? aldı \(\+(\d+) altın\)\.$/u, "$1 received foreign aid (+$2 gold)."], [/^(.+) yönetiminde ayaklanma: (.+) bağımsız oldu\.$/u, "Uprising under $1: $2 became independent."],
  [/^(.+) yok oldu\. Son eyalet düştü\.$/u, "$1 was destroyed. Its last province fell."], [/^(.+) dünyanın dörtte birini \((\d+) eyalet\) ele geçirdi\.$/u, "$1 conquered a quarter of the world ($2 provinces)."], [/^Tur sınırı doldu\. En çok eyalet: (.+) \((\d+)\)\.$/u, "Turn limit reached. Most provinces: $1 ($2)."],
  [/^NÜKLEER KALKAN: (.+), (.+)'\p{L}+ nükleer bombasını havada düşürdü!$/u, "NUCLEAR SHIELD: $1 shot down $2's nuclear bomb in mid-air!"], [/^NÜKLEER SALDIRI: (.+), (.+) eyaletine nükleer bomba attı\. (\d+) asker yok oldu, dünya ayakta\.$/u, "NUCLEAR STRIKE: $1 dropped a nuclear bomb on $2. $3 troops were wiped out; the world is on its feet."],
  [/^(.+) ile savaşta değilsin\. Önce savaş ilan et\.$/u, "You are not at war with $1. Declare war first."], [/^(.+) ile savaşta değilsin\. Önce savaş ilan et \(sağdaki kart\), sonra yine$/u, "You are not at war with $1. Declare war first (card on the right), then use"],
  [/^(\d+) komşu eyaletten (\d+) asker (.+) eyaletinde toplandı\.$/u, "$2 troops from $1 neighboring provinces gathered in $3."], [/^(.+) için kale tamamlandı\. Savunma 1,5 kat\.$/u, "Fort completed in $1. Defense x1.5."],
  [/^(.+) eyaletinde (\d+) asker toplandı\. Kalan havuz: (\d+)\.$/u, "$2 troops recruited in $1. Pool left: $3."], [/^(.+) eyaletinin asker havuzu \(nüfus\) tükendi\..*$/u, "The manpower pool of $1 is exhausted. It regrows every turn; Population policy enlarges it."],
  [/^(.+) eyaletine (\d+) ([^ ]+(?: [^ ]+)?) eklendi \((\d+) altın\)\.$/u, "$2 × $3 added to $1 ($4 gold)."], [/^(\d+) (.+) için (\d+) altın gerekir\.$/u, "$3 gold is needed for $1 × $2."],
  [/^(.+) için Teknoloji seviye (\d+) gerekir \(şu an (\d+)\)\.$/u, "$1 needs Technology level $2 (currently $3)."], [/^(.+) zaten en üst seviyede\.$/u, "$1 is already at max level."], [/^(.+) için (\d+) altın gerekir\.$/u, "$2 gold is needed for $1."],
  [/^Gemiler için (\d+) altın gerekir\.$/u, "Ships need $1 gold."], [/^Hediye için (\d+) altın gerekir\.$/u, "A gift needs $1 gold."], [/^(.+) bu gün zaten cevap verdi\.(?: Yarın tekrar dene\.)?$/u, "$1 already answered today."],
  [/^(.+) barış (?:önerisini reddettin|teklifini reddetti)\.$/u, "$1 rejected the peace offer."], [/^(.+) barış teklifini kabul etti\.$/u, "$1 accepted the peace offer."], [/^(.+) ile barış yapıldı\.$/u, "Peace made with $1."], [/^(.+) oyuncusuna barış önerildi\.$/u, "Peace offered to player $1."],
  [/^(.+) saldırmazlık paktını kabul etti \((\d+) gün\)\.$/u, "$1 accepted the non-aggression pact ($2 days)."], [/^(.+) saldırmazlık önerini reddetti\..*$/u, "$1 rejected the non-aggression offer. Improve relations with a gift."], [/^(.+) ittifak önerini reddetti\..*$/u, "$1 rejected the alliance offer. A common enemy, a pact and high relations help."],
  [/^(.+) ticaret önerini reddetti\..*$/u, "$1 rejected the trade offer."], [/^(.+) ülkesine (\d+) altın gönderdin\. İlişki arttı\.$/u, "You sent $2 gold to $1. Relations improved."], [/^(.+) vasallıktan çıktı\.$/u, "$1 left vassalage."], [/^(.+) serbest bırakıldı\.$/u, "$1 was released."],
  [/^(.+) teslim olmayı reddetti\..*$/u, "$1 refused to surrender. To make it a vassal its power must be under 40% of yours."], [/^Senaryo: (.+)\. .*$/u, "Scenario: $1."],
  [/^(\d+) olay kayda geçti(?:, bunlardan (\d+) tanesi seni ilgilendiriyor)?\.$/u, (m, a, b) => `${a} events recorded${b ? `, ${b} concern you` : ""}.`],
  [/^Seni ilgilendirenler \((\d+)\)$/u, "Concerning you ($1)"], [/^Savaş cephesi \((\d+)\)$/u, "War front ($1)"], [/^Olaylar ve ekonomi \((\d+)\)$/u, "Events and economy ($1)"], [/^Diplomasi ve barış \((\d+)\)$/u, "Diplomacy and peace ($1)"],
  [/^(.+) · Gelişim$/u, "$1 · Development"], [/^İstatistik · (\d+)\. gün$/u, "Statistics · day $1"], [/^Son haberler · (\d+)\. gün$/u, "Latest news · day $1"], [/^Nasıl oynanır · (\d+) \/ (\d+)$/u, "How to play · $1 / $2"],
  [/^(\d+) barış önerisi var$/u, "$1 peace offers"], [/^Zafer · (\d+)\. gün · (.+)$/u, "Victory · day $1 · $2"], [/^Yenilgi · (\d+)\. gün · (.+)$/u, "Defeat · day $1 · $2"],
  [/^· (\d+)\/(\d+) oyuncu · (.+) · (bekliyor|oyun sürüyor)$/u, (m, n, mx, sc, st) => `· ${n}/${mx} players · ${EN_X[sc] || sc} · ${st === "bekliyor" ? "waiting" : "game running"}`],
  [/^(.+) · (\d+)\/(\d+) oyuncu · (.+) · (bekliyor|oyun sürüyor)$/u, (m, h, n, mx, sc, st) => `${h} · ${n}/${mx} players · ${EN_X[sc] || sc} · ${st === "bekliyor" ? "waiting" : "game running"}`],
  [/^Oyun sürüyor · (\d+)\. gün$/u, "Game in progress · day $1"],
  [/^(.+), (.+) ülkesinin başına geçti\.$/u, "$1 took charge of $2."], [/^(.+) oyundan ayrıldı; ülkeyi yapay zekâ yönetiyor\.$/u, "$1 left the game; an AI now runs the country."], [/^Oyuncular \(en fazla (\d+)\)$/u, "Players (up to $1)"],
  [/^Tur sınırı (\d+)\.$/u, "Turn limit $1."], [/^Gün (\d+)\.$/u, "Day $1."], [/^(\d+) tur geçti\.$/u, "$1 turns passed."],
  [/^(.+) sana ambargo uyguluyor$/u, "$1 is imposing an embargo on you"], [/^Ticaret anlaşması var \(ikiniz de kazanıyorsunuz\)\.$/u, "A trade agreement exists (you both gain)."]
];
const EN_REL = { "Düşman": "Enemy", "Soğuk": "Cold", "Tarafsız": "Neutral", "Dostane": "Friendly", "Yakın dost": "Close friend" };
const EN_DEV = { "ekonomi": "economy", "teknoloji": "technology", "nüfus politikası": "population policy" };
const enRel = (w) => EN_REL[w] || w, enDev = (f) => EN_DEV[f] || f, enNum = (a) => String(a).replace(",", ".");
function trEn(s) {
  const t = s.trim(); if (!t) return s;
  const lead = s.slice(0, s.indexOf(t)), tail = s.slice(s.indexOf(t) + t.length);
  let r = EN_X[t];
  if (r === undefined) for (const [re, to] of EN_P) { const m = t.match(re); if (m) { r = typeof to === "function" ? to(...m) : t.replace(re, to); break; } }
  return r === undefined ? s : lead + r + tail;
}
const I18N = { orig: new WeakMap(), cur: new WeakMap(), attr: new WeakMap(), obs: null };
const NOTR = "script,style,textarea,[translate=no],#chatLog .m,.slm";
/* Tüm diller: Türkçe ve English elle çevrili; diğerleri tarayıcının yerleşik (cihaz içi) Translator özelliğiyle */
const LANGS = [["tr", "Türkçe"], ["en", "English"], ["ar", "العربية"], ["az", "Azərbaycanca"], ["bg", "Български"], ["bn", "বাংলা"], ["ca", "Català"], ["cs", "Čeština"], ["da", "Dansk"], ["de", "Deutsch"], ["el", "Ελληνικά"], ["es", "Español"], ["et", "Eesti"], ["fa", "فارسی"], ["fi", "Suomi"], ["fr", "Français"], ["he", "עברית"], ["hi", "हिन्दी"], ["hr", "Hrvatski"], ["hu", "Magyar"], ["id", "Bahasa Indonesia"], ["it", "Italiano"], ["ja", "日本語"], ["kk", "Қазақша"], ["ko", "한국어"], ["lt", "Lietuvių"], ["lv", "Latviešu"], ["ms", "Bahasa Melayu"], ["nl", "Nederlands"], ["no", "Norsk"], ["pl", "Polski"], ["pt", "Português"], ["ro", "Română"], ["ru", "Русский"], ["sk", "Slovenčina"], ["sl", "Slovenščina"], ["sr", "Српски"], ["sv", "Svenska"], ["sw", "Kiswahili"], ["ta", "தமிழ்"], ["te", "తెలుగు"], ["th", "ไทย"], ["uk", "Українська"], ["ur", "اردو"], ["vi", "Tiếng Việt"], ["zh", "中文 (简体)"], ["zh-Hant", "中文 (繁體)"]];
const TX = { tr: null, lang: "", cache: {}, q: new Map(), run: 0, bad: new Set(), tok: 0, note: "", sv: 0, wait: false };
function txNote(m) { TX.note = m; const e = document.getElementById("langNote"); if (e) e.textContent = m; }
function txLoad(l) { try { TX.cache = JSON.parse(localStorage.getItem("kizilsinir.tx." + l) || "{}") || {}; } catch (e) { TX.cache = {}; } }
function txSave() {
  clearTimeout(TX.sv); TX.sv = setTimeout(() => {
    try { const k = Object.keys(TX.cache); if (k.length > 4000) k.slice(0, k.length - 4000).forEach((x) => delete TX.cache[x]); localStorage.setItem("kizilsinir.tx." + TX.lang, JSON.stringify(TX.cache)); } catch (e) { /* dolu */ }
  }, 1500);
}
const txMask = (t) => { const nums = []; const k = t.replace(/\d+/g, (m) => { nums.push(m); return "{" + nums.length + "}"; }); return [k, nums]; };
const txUnmask = (o, nums) => o.replace(/\{(\d+)\}/g, (m, i) => (nums[i - 1] !== undefined ? nums[i - 1] : m));
/* Bir metni (varsa) çevirir; önbellekte yoksa kuyruğa alır ve null döner */
function txGet(t, then) {
  const [k, nums] = txMask(t);
  const c = TX.cache[k];
  if (c !== undefined) return txUnmask(c, nums);
  if (!TX.tr || TX.bad.has(t)) return null;
  if (!TX.q.has(t)) TX.q.set(t, []);
  TX.q.get(t).push(then); txPump(); return null;
}
async function txPump() {
  if (TX.run >= 3) return;
  const tok = TX.tok; TX.run++;
  try {
    while (TX.tr && tok === TX.tok && TX.q.size) {
      const t = TX.q.keys().next().value, cbs = TX.q.get(t); TX.q.delete(t);
      const [k, nums] = txMask(t); let out = null;
      try {
        if (nums.length) { const o = await TX.tr.translate(k); if (nums.every((_, i) => o.includes("{" + (i + 1) + "}"))) { TX.cache[k] = o; out = txUnmask(o, nums); } }
        if (out === null) { out = await TX.tr.translate(t); if (!nums.length) TX.cache[k] = out; }
      } catch (e) { TX.bad.add(t); continue; }
      if (tok !== TX.tok) break;
      txSave(); cbs.forEach((f) => f(out));
    }
  } finally { TX.run--; }
}
function trNodeX(n) {
  if (n.nodeType === 3) {
    const p = n.parentElement; if (!p || p.closest(NOTR)) return;
    const v = n.nodeValue; if (I18N.cur.get(n) === v || !/\p{L}/u.test(v)) return;
    const t = v.trim(), lead = v.slice(0, v.indexOf(t)), tail = v.slice(v.indexOf(t) + t.length);
    const put = (o) => { if (n.nodeValue === v) { I18N.orig.set(n, v); const r = lead + o + tail; I18N.cur.set(n, r); n.nodeValue = r; } };
    const r = txGet(t, put); if (r !== null) put(r);
  } else if (n.nodeType === 1) {
    if (n.closest && n.closest(NOTR)) return;
    for (const a of ["title", "placeholder", "aria-label"]) {
      const v = n.getAttribute(a); if (!v || !/\p{L}/u.test(v)) continue;
      const m = I18N.attr.get(n) || {}; if (m[a] === v) continue;
      const put = (o) => { if (n.getAttribute(a) === v) { const k = "data-o-" + a; if (!n.hasAttribute(k)) n.setAttribute(k, v); (I18N.attr.get(n) || I18N.attr.set(n, {}).get(n))[a] = o; n.setAttribute(a, o); } };
      const r = txGet(v.trim(), put); if (r !== null) put(r);
    }
    for (let c = n.firstChild; c; c = c.nextSibling) trNodeX(c);
  }
}
function trNodeE(n) {
  if (n.nodeType === 3) {
    const p = n.parentElement; if (p && (/^(SCRIPT|STYLE)$/.test(p.tagName) || p.closest(NOTR))) return;
    const v = n.nodeValue; if (!/\S/.test(v)) return;
    const r = trEn(v); if (r !== v) { if (!I18N.orig.has(n)) I18N.orig.set(n, v); n.nodeValue = r; }
  } else if (n.nodeType === 1) {
    for (const a of ["title", "placeholder", "aria-label"]) { const v = n.getAttribute(a); if (v) { const r = EN_X["@" + a + ":" + v] || trEn(v); if (r !== v) { const k = "data-o-" + a; if (!n.hasAttribute(k)) n.setAttribute(k, v); n.setAttribute(a, r); } } }
    for (let c = n.firstChild; c; c = c.nextSibling) trNodeE(c);
  }
}
function trNode(n) { if (ST.lang === "en") trNodeE(n); else if (TX.tr) trNodeX(n); }
function i18nRestore() {
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { const o = I18N.orig.get(n); if (o !== undefined) { n.nodeValue = o; I18N.orig.delete(n); I18N.cur.delete(n); } }
  document.querySelectorAll("[data-o-title],[data-o-placeholder],[data-o-aria-label]").forEach((e) => { for (const a of ["title", "placeholder", "aria-label"]) { const k = "data-o-" + a; if (e.hasAttribute(k)) { e.setAttribute(a, e.getAttribute(k)); e.removeAttribute(k); } } I18N.attr.delete(e); });
}
function i18nWatch() {
  if (I18N.obs) I18N.obs.disconnect();
  I18N.obs = new MutationObserver((recs) => {
    for (const r of recs) {
      if (r.type === "childList") r.addedNodes.forEach(trNode);
      else if (r.type === "characterData") trNode(r.target);
      else if (r.type === "attributes") trNode(r.target);
    }
  });
  I18N.obs.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["title", "placeholder", "aria-label"] });
}
/* Tarayıcının yerleşik çevirmenini hazırlar; başarılıysa true */
async function txStart(lang, tok) {
  if (!("Translator" in self)) { txNote("Bu tarayıcı otomatik çeviriyi desteklemiyor (Chrome 138 ya da daha yenisi gerekir). Türkçe ve English her tarayıcıda çalışır."); return false; }
  try {
    txNote("Çeviri hazırlanıyor...");
    const av = await Promise.race([Translator.availability({ sourceLanguage: "tr", targetLanguage: lang }), new Promise((r) => setTimeout(() => r("timeout"), 8000))]);
    if (tok !== TX.tok) return false;
    if (av === "timeout") { txNote("Tarayıcının çeviri hizmeti yanıt vermedi. Türkçe ve English her zaman çalışır."); return false; }
    if (av === "unavailable") { txNote("Bu dil tarayıcının çeviri desteğinde yok."); return false; }
    if (av !== "available") txNote("Dil modeli indiriliyor (yalnızca ilk seferde)...");
    const mk = Translator.create({ sourceLanguage: "tr", targetLanguage: lang, monitor(m) { m.addEventListener("downloadprogress", (e) => txNote(`Dil modeli indiriliyor: %${Math.round((e.loaded || 0) * 100)}`)); } });
    const tr = av === "available" ? await Promise.race([mk, new Promise((_, rj) => setTimeout(() => rj(new Error("zaman aşımı")), 15000))]) : await mk;
    if (tok !== TX.tok) return false;
    TX.tr = tr; TX.lang = lang; TX.bad = new Set(); TX.q.clear(); txLoad(lang);
    txNote("");
    return true;
  } catch (e) {
    if (tok !== TX.tok) return false;
    if (e && e.name === "NotAllowedError") { txNote("Çeviri modelini indirmek için ekrana bir kez tıkla."); if (!TX.wait) { TX.wait = true; document.addEventListener("pointerdown", () => { TX.wait = false; if (ST.lang === lang && !TX.tr) setLang(lang, true); }, { once: true }); } }
    else txNote("Çeviri başlatılamadı: " + (e && e.message ? e.message : e));
    return false;
  }
}
async function setLang(lang, quiet) {
  if (!LANGS.some((l) => l[0] === lang)) lang = "tr";
  const tok = ++TX.tok;
  if (I18N.obs) { I18N.obs.disconnect(); I18N.obs = null; }
  i18nRestore(); TX.tr = null; TX.q.clear();
  ST.lang = lang; document.documentElement.lang = lang === "zh-Hant" ? "zh-Hant" : lang;
  txNote("");
  if (lang === "en") { saveJ(SET_KEY, ST); trNode(document.body); i18nWatch(); return true; }
  if (lang === "tr") { saveJ(SET_KEY, ST); return true; }
  const ok = await txStart(lang, tok);
  if (tok !== TX.tok) return false;
  if (!ok) { if (!quiet || !TX.wait) { ST.lang = "tr"; document.documentElement.lang = "tr"; } if (!TX.wait) saveJ(SET_KEY, ST); return false; }
  saveJ(SET_KEY, ST); trNode(document.body); i18nWatch();
  return true;
}
