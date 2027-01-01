import type { Metadata } from 'next';

export type BlogLanguage = 'et' | 'en';

export interface BlogPost {
  id: string;
  slug: string;
  category: string;
  categoryEt: string;
  categoryEn: string;
  title: Record<BlogLanguage, string>;
  excerpt: Record<BlogLanguage, string>;
  content: Record<BlogLanguage, string>;
  date: string;
  readTime: string;
  author: string;
  image: string;
  imageAlt: Record<BlogLanguage, string>;
  tags: string[];
  seo: {
    title: Record<BlogLanguage, string>;
    description: Record<BlogLanguage, string>;
    canonical: string;
  };
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    slug: 'koduserver-oma-pilv-ja-failikeskus',
    category: 'koduserver',
    categoryEt: 'Koduserver',
    categoryEn: 'Home Server',
    title: {
      et: 'Koduserveri lahendus: oma pilv ja failikeskus',
      en: 'Home Server Solution: Your Own Cloud and File Center',
    },
    excerpt: {
      et: 'Kuidas ehitada oma koduserver Raspberry Pi või vana arvuti põhjal. Failide jagamine, varukoopiad, mediaserver ja privaatne pilv ilma kuusmaksueta.',
      en: 'How to build a home server based on Raspberry Pi or an old computer. File sharing, backups, media server, and private cloud without monthly fees.',
    },
    content: {
      et: `<h2>Miks ehitada oma koduserver?</h2><p>Koduserver annab sul täieliku juurdekäiku oma andmetele ilma kuu- või aastamaksu peale. <a href="/" className="text-[#d99b26] font-bold">Alusta Canman kodulehelt</a>.</p><h2>Mis tarvitset?</h2><ul><li>Raspberry Pi 4 või 5 (või vana arvuti, kus on vähemalt 2 GB Mälu)</li><li>MicroSD kaart (mīnimum 32 GB)</li><li>Virtetoitekaabel ja võrgu-kaabel</li><li>Suur kõvaketas või SSD</li></ul><h2>Juhend samm-sammult</h2><ol><li>Paigalda Raspberry Pi OS lite versioon microSD kaardile.</li><li>Lülita SSH sisse.</li><li>Paigalda Samba failiserveri.</li><li>Paigalda Nextcloud või OwnCloud privaatse pilviks.</li><li>Seadista automaatsed varukoopiad.</li><li>Käivita mediaserver (Plex, Jellyfin või Emby).</li></ol><h2>Kulu ja säästmised</h2><p>Algsed kulud on umbes 80–150 €. Võrda seda kuumakulu pilveteenusega, ja koduserver maksab ennasti ära 1–1,5 aastas.</p><p>Soovite abi? <a href="/kontakt" className="text-[#d99b26] font-bold">Kontaktige Canman IT-teenustega</a>.</p><p>Vajate riistvara? <a href="/pood" className="text-[#d99b26] font-bold">Vaata Canman poodi</a>.</p>`,
      en: `<h2>Why build your own home server?</h2><p>A home server gives you full control over your data without monthly or annual fees. <a href="/" className="text-[#d99b26] font-bold">Start from Canman homepage</a>.</p><h2>What you need</h2><ul><li>Raspberry Pi 4 or 5 (or an old computer with at least 2 GB RAM)</li><li>MicroSD card (minimum 32 GB)</li><li>Power cable and network cable</li><li>Large hard drive or SSD</li></ul><h2>Step-by-step guide</h2><ol><li>Install Raspberry Pi OS Lite onto the microSD card.</li><li>Enable SSH.</li><li>Install Samba file server.</li><li>Install Nextcloud or OwnCloud for your private cloud.</li><li>Set up automatic backups.</li><li>Run a media server (Plex, Jellyfin, or Emby).</li></ol><h2>Cost and savings</h2><p>Initial costs are around €80–150. Compared to a cloud service subscription, the home server pays for itself in 1–1.5 years.</p><p>Need help? <a href="/kontakt" className="text-[#d99b26] font-bold">Contact Canman IT Services</a>.</p><p>Need hardware? <a href="/pood" className="text-[#d99b26] font-bold">View Canman store</a>.</p>`,
    },
    date: '2026-11-15',
    readTime: '5 min',
    author: 'Canman Tiim',
    image: '/images/blog/home-server.jpg',
    imageAlt: { et: 'Koduserver Raspberry Pi ja kõvaketas', en: 'Home server Raspberry Pi and hard drive' },
    tags: ['koduserver', 'Raspberry Pi', 'varukoopia', 'pilv'],
    seo: {
      title: { et: 'Koduserveri lahendus – oma pilv ja failikeskus | Canman', en: 'Home Server Solution – Your Own Cloud | Canman' },
      description: { et: 'Juheid koduserveri ehitamiseks Raspberry Pi põhjal.', en: 'Step-by-step guide to building a home server with Raspberry Pi.' },
      canonical: 'https://canman.eu/blog/koduserver-oma-pilv-ja-failikeskus',
    },
  },
  {
    id: '2',
    slug: 'linux-server-debian-algajatele',
    category: 'server',
    categoryEt: 'Serverid',
    categoryEn: 'Servers',
    title: {
      et: 'Linuxi server Debiani peal: juhend algajatele',
      en: 'Linux Server on Debian: Guide for Beginners',
    },
    excerpt: {
      et: 'Debiani paigaldus, SSH seadistus, tulemüür (UFW) ja veebiserveri (Nginx/Apache) käivitamine samm-sammult.',
      en: 'Debian installation, SSH setup, firewall (UFW), and running a web server (Nginx/Apache) step by step.',
    },
    content: {
      et: `<h2>Miks Debian?</h2><p>Debian on üks stabiirstest ja turvalisematest Linuxi distrooditest. <a href="/" className="text-[#d99b26] font-bold">Tagasi Canman avalehele</a>.</p><h2>Paigaldus</h2><ol><li>Laadi alla Debian ISO ametlikust veebisaidilt.</li><li>Kirivita see USB-mälukaardile.</li><li>Käivita arvuti USB-st ja vali "Graphical Install".</li><li>Vali keel, klaviatuuri jaotus ja võrgu seaded.</li><li>Loo kasutajakonto ja seadista root parool.</li><li>Vali tarkvara: "SSH server", "standard system utilities" ja "web server".</li></ol><h2>SSH seadistamine</h2><pre><code>ssh kasutaja@serveri-ip-aadress</code></pre><h2>Tulemüür (UFW)</h2><pre><code>sudo ufw allow ssh<br>sudo ufw allow http<br>sudo ufw allow https<br>sudo ufw enable</code></pre><h2>Veebiserver (Nginx)</h2><pre><code>sudo apt update<br>sudo apt install nginx<br>sudo systemctl start nginx<br>sudo systemctl enable nginx</code></pre><p>Nginx on nüüd kättesaadav brauseris aadressil <code>http://serveri-ip</code>.</p><p>Vajate serveriteenuseid? <a href="/teenused" className="text-[#d99b26] font-bold">Vaata Canman IT-teenuseid</a>.</p>`,
      en: `<h2>Why Debian?</h2><p>Debian is one of the most stable and secure Linux distributions. <a href="/" className="text-[#d99b26] font-bold">Back to Canman homepage</a>.</p><h2>Installation</h2><ol><li>Download the Debian ISO from the official website.</li><li>Flash it to a USB drive.</li><li>Boot from USB and select "Graphical Install".</li><li>Choose language, keyboard layout, and network settings.</li><li>Create a user account and set the root password.</li><li>Select software: "SSH server", "standard system utilities", and "web server".</li></ol><h2>SSH setup</h2><pre><code>ssh username@server-ip-address</code></pre><h2>Firewall (UFW)</h2><pre><code>sudo ufw allow ssh<br>sudo ufw allow http<br>sudo ufw allow https<br>sudo ufw enable</code></pre><h2>Web server (Nginx)</h2><pre><code>sudo apt update<br>sudo apt install nginx<br>sudo systemctl start nginx<br>sudo systemctl enable nginx</code></pre><p>Nginx is now available at <code>http://server-ip</code>.</p><p>Need server services? <a href="/teenused" className="text-[#d99b26] font-bold">View Canman IT Services</a>.</p>`,
    },
    date: '2026-11-10',
    readTime: '7 min',
    author: 'Canman Tiim',
    image: '/images/blog/debian-server.jpg',
    imageAlt: { et: 'Debian serveri ekraan', en: 'Debian server screen' },
    tags: ['Linux', 'Debian', 'SSH', 'veebiserver', 'Nginx'],
    seo: {
      title: { et: 'Linuxi server Debiani peal – juhend algajatele | Canman', en: 'Linux Server on Debian – Beginner Guide | Canman' },
      description: { et: 'Debiani paigaldus, SSH, UFW tulemüür ja Nginx veebiserver samm-sammult.', en: 'Debian installation, SSH, UFW firewall, and Nginx web server step by step.' },
      canonical: 'https://canman.eu/blog/linux-server-debian-algajatele',
    },
  },
  {
    id: '3',
    slug: 'lenovo-sulearvutid-2026-uudised',
    category: 'arvutid',
    categoryEt: 'Arvutid',
    categoryEn: 'Computers',
    title: {
      et: 'Lenovo sülearvutite uudised 2026: ThinkPad, IdeaPad, Legion',
      en: 'Lenovo Laptop News 2026: ThinkPad, IdeaPad, Legion',
    },
    excerpt: {
      et: 'Ülevaade Lenovo uuestest sülearvutitest: ekraanid, protsessorid ja akude eluiga.',
      en: 'Overview of Lenovo\'s new laptops: screens, processors, and battery life.',
    },
    content: {
      et: `<h2>Lenovo 2026 mudelid</h2><p>Lenovo on esitanud uusi sülearvuteid 2026. aasta mudelitega, mis hõlmavad ThinkPad, IdeaPad ja Legion sarju. <a href="/" className="text-[#d99b26] font-bold">Alusta Canman kodulehelt</a>.</p><h3>ThinkPad sarja</h3><p>Äriklaseli sülearvutid, mis on ditseeritud nende kestvuse, klaviatuuri kvaliteedi ja turvalisuse tuvastustehnoloogiate pools.</p><h3>IdeaPad sarja</h3><p>Kodukasutusele mõeldud arvutid, mis pakuvad hästi hinnakvaliteedi suhet ja puudutavate ekraanide valikut.</p><h3>Legion sarja</h3><p>Mänguarvutid, milles on tugevad graafikakaardid ja kiirendatud ekraanid (144 Hz+).</p><h2>Mida valida?</h2><ul><li><strong>Töö ja äri:</strong> ThinkPad T-sarja</li><li><strong>Kodu ja õppimine:</strong> IdeaPad 3 või 5</li><li><strong>Mängud:</strong> Legion 5 või 7</li></ul><p>Canman pakub kontrollitud kasutatud Lenovo arvuteid garantiiga. <a href="/pood" className="text-[#d99b26] font-bold">Vaata valimat</a>.</p>`,
      en: `<h2>Lenovo 2026 Models</h2><p>Lenovo has introduced new laptop models for 2026, covering ThinkPad, IdeaPad, and Legion series. <a href="/" className="text-[#d99b26] font-bold">Start from Canman homepage</a>.</p><h3>ThinkPad series</h3><p>Business-class laptops known for durability, keyboard quality, and security technologies.</p><h3>IdeaPad series</h3><p>Home-use computers with good price-to-quality ratio and touchscreen options.</p><h3>Legion series</h3><p>Gaming laptops with powerful graphics cards and high-refresh-rate screens (144 Hz+).</p><h2>What to choose?</h2><ul><li><strong>Work and business:</strong> ThinkPad T-series</li><li><strong>Home and study:</strong> IdeaPad 3 or 5</li><li><strong>Gaming:</strong> Legion 5 or 7</li></ul><p>Canman offers tested used Lenovo computers with warranty. <a href="/pood" className="text-[#d99b26] font-bold">View our selection</a>.</p>`,
    },
    date: '2026-11-05',
    readTime: '4 min',
    author: 'Canman Tiim',
    image: '/images/blog/lenovo-laptops.jpg',
    imageAlt: { et: 'Lenovo sülearvutid', en: 'Lenovo laptops' },
    tags: ['Lenovo', 'ThinkPad', 'IdeaPad', 'Legion', 'sülearvutid'],
    seo: {
      title: { et: 'Lenovo sülearvutid 2026 – ThinkPad, IdeaPad, Legion | Canman', en: 'Lenovo Laptops 2026 – ThinkPad, IdeaPad, Legion | Canman' },
      description: { et: 'Ülevaade Lenovo 2026 sülearvutite valikust: ThinkPad, IdeaPad ja Legion mudelid.', en: 'Overview of Lenovo 2026 laptop selection: ThinkPad, IdeaPad, and Legion models.' },
      canonical: 'https://canman.eu/blog/lenovo-sulearvutid-2026-uudised',
    },
  },
  {
    id: '4',
    slug: 'intel-uued-protsessorid-2026',
    category: 'riistvara',
    categoryEt: 'Riistvara',
    categoryEn: 'Hardware',
    title: {
      et: 'Inteli uued protsessorid 2026: Core Ultra ja i-sarjad – arvutite valiku juhend',
      en: "Intel's New Processors 2026: Core Ultra and i-series – Computer Selection Guide",
    },
    excerpt: {
      et: 'Mis on uut Inteli uuemates protsessori-sarjades ja mida valida oma arvutisse.',
      en: "What's new in Intel's latest processor series and what to choose for your computer.",
    },
    content: {
      et: `<h2>Intel 2026 protsessorid</h2><p>Intel on esitanud uusi protsessori-sarju 2026. aastal, sealhulgas Core Ultra ja värskendatud i-sarjad (i3, i5, i7, i9). <a href="/" className="text-[#d99b26] font-bold">Tagasi Canman avalehele</a>.</p><h3>Core Ultra</h3><p>Uue põlvkonna protsessorid, milles on eraldisatud NPU tehisintellekti töödeks ja P- ja E-yded jõudluse optimeerimiseks.</p><h3>i-sarjad</h3><p>Klassikalised protsessorid, mis on sobivad igavusele kasutusele ja mänguarvutitele.</p><h2>Mida valida?</h2><ul><li><strong>Põhiajaline kasutamine:</strong> Intel Core i3 või i5</li><li><strong>Töölaua arvutid ja multimeedia:</strong> Intel Core i7</li><li><strong>Mängud ja ressurssid claiming töö:</strong> Intel Core i9 või Core Ultra</li></ul><p>Küsi meilt pakkumist uue arvutiga või protsessori vahetusega. <a href="/kontakt" className="text-[#d99b26] font-bold">Kontaktige meid</a>.</p><p>Vali sobiv arvutivariant: <a href="/pood" className="text-[#d99b26] font-bold">Vaata Canman poodi</a>.</p>`,
      en: `<h2>Intel 2026 Processors</h2><p>Intel has introduced new processor series in 2026, including Core Ultra and updated i-series (i3, i5, i7, i9). <a href="/" className="text-[#d99b26] font-bold">Back to Canman homepage</a>.</p><h3>Core Ultra</h3><p>Next-generation processors with a dedicated NPU for AI tasks and P- and E-cores for performance optimization.</p><h3>i-series</h3><p>Classic processors suitable for everyday use and gaming computers.</p><h2>What to choose?</h2><ul><li><strong>Everyday use:</strong> Intel Core i3 or i5</li><li><strong>Desktop computers and multimedia:</strong> Intel Core i7</li><li><strong>Gaming and demanding work:</strong> Intel Core i9 or Core Ultra</li></ul><p>Ask us for a quote for a new computer or processor replacement. <a href="/kontakt" className="text-[#d99b26] font-bold">Contact us</a>.</p><p>Choose the right computer variant: <a href="/pood" className="text-[#d99b26] font-bold">View Canman store</a>.</p>`,
    },
    date: '2026-10-28',
    readTime: '5 min',
    author: 'Canman Tiim',
    image: '/images/blog/intel-processors.jpg',
    imageAlt: { et: 'Intel protsessorid', en: 'Intel processors' },
    tags: ['Intel', 'Core Ultra', 'protsessorid', 'riistvara'],
    seo: {
      title: { et: 'Inteli uued protsessorid 2026 – Core Ultra ja i-sarjad | Canman', en: "Intel's New Processors 2026 – Core Ultra and i-series | Canman" },
      description: { et: 'Inteli 2026 protsessori-sarjad: Core Ultra, i3/i5/i7/i9, P- ja E-yded.', en: "Intel's 2026 processor series: Core Ultra, i3/i5/i7/i9, P- and E-cores." },
      canonical: 'https://canman.eu/blog/intel-uued-protsessorid-2026',
    },
  },
  {
    id: '5',
    slug: 'multimeedia-seadmed-2026',
    category: 'lisaseadmed',
    categoryEt: 'Lisaseadmed',
    categoryEn: 'Accessories',
    title: {
      et: 'Multimedia seadmed 2026: kõlarid, klahviväljad ja monitorid',
      en: 'Multimedia Devices 2026: Speakers, Headphones, and Monitors',
    },
    excerpt: {
      et: 'Kuidas valida õiged kõlarid, klahviväljad, monitorid ja kaabelid kodutoele või kontorile.',
      en: 'How to choose the right speakers, headphones, monitors, and cables for home or office.',
    },
    content: {
      et: `<h2>Multimeedia seadmete valik 2026</h2><p>Õige multimeedia seadmete valik parandab töötaset, mängukogemust ja vabaaja kvaliteeti. <a href="/" className="text-[#d99b26] font-bold">Alusta Canman kodulehelt</a>.</p><h3>Kõlarid</h3><p>Vali stereo süsteem kodutoele või kompaktse klahviväljade valikubüroo kasutamiseks.</p><h3>Klahviväljad</h3><p>Langeta- ja langeta-vabade mudelite valik, mille hulka on ka mängimiseks sobivad variandid.</p><h3>Monitorid</h3><p>22–27 tolliseid monitore soovitatakse kodutoele, 27–32 tolliseid disaineridele ja mängijatele.</p><h2>Kabelid ja ühendused</h2><p>HDMI, DisplayPort, USB-C ja Thunderbolt on levinud liidendid, mille valiku peab vastama seadme väljunditele.</p><p><a href="/pood/monitorid" className="text-[#d99b26] font-bold">Vaata monitorite valikut</a> • <a href="/pood/kaabel" className="text-[#d99b26] font-bold">Vaata kaabelite valikut</a></p>`,
      en: `<h2>Multimedia Device Selection 2026</h2><p>Choosing the right multimedia devices improves work comfort, gaming experience, and leisure quality. <a href="/" className="text-[#d99b26] font-bold">Start from Canman homepage</a>.</p><h3>Speakers</h3><p>Choose a stereo system for home use or a compact set for office use.</p><h3>Headphones</h3><p>Wired and wireless models, including gaming variants.</p><h3>Monitors</h3><p>22–27 inch monitors recommended for home use, 27–32 inch for designers and gamers.</p><h2>Cables and connections</h2><p>HDMI, DisplayPort, USB-C, and Thunderbolt are common interfaces that must match device outputs.</p><p><a href="/pood/monitorid" className="text-[#d99b26] font-bold">View monitor selection</a> • <a href="/pood/kaabel" className="text-[#d99b26] font-bold">View cable selection</a></p>`,
    },
    date: '2026-10-20',
    readTime: '3 min',
    author: 'Canman Tiim',
    image: '/images/blog/multimedia.jpg',
    imageAlt: { et: 'Multimeedia seadmed', en: 'Multimedia devices' },
    tags: ['monitorid', 'klaaviatuurid', 'kõlarid', 'kaabelid'],
    seo: {
      title: { et: 'Multimeedia seadmed 2026 – kõlarid, klahviväljad ja monitorid | Canman', en: 'Multimedia Devices 2026 – Speakers, Headphones, and Monitors | Canman' },
      description: { et: 'Kuidas valida õiged kõlarid, klahviväljad, monitorid ja kaabelid kodutoele või kontorile.', en: 'How to choose the right speakers, headphones, monitors, and cables for home or office.' },
      canonical: 'https://canman.eu/blog/multimeedia-seadmed-2026',
    },
  },
  {
    id: '6',
    slug: 'arvutitohustuse-parandamine-viljutavad-nipid',
    category: 'nipid',
    categoryEt: 'Nipid',
    categoryEn: 'Tips',
    title: {
      et: 'Arvuti toimustuse parandamine: 7 viljutavat nippi',
      en: 'Improve Computer Performance: 7 Helpful Tips',
    },
    excerpt: {
      et: 'Kiirendage oma arvutit lihtsate sammuga, mis ei vajava kallist riistvara vahetamist.',
      en: 'Speed up your computer with simple steps that don’t require expensive hardware replacement.',
    },
    content: {
      et: `<h2>Miks arvutid aeganevad?</h2><p>Aja kulu kogunevad ajutised failid, käivitamisel käivuvad programmid ja kettale küllane andmed aeglistavad arvutit. <a href="/" className="text-[#d99b26] font-bold">Tagasi Canman avalehele</a>.</p><h2>1. Käivitusprogrammid</h2><p>Lülita välja programmid, mis käivituvad automaatselt arvuti käivitamisel.</p><h2>2. Kettastuht</h2><p>Kustuta ajutised failid ja kasutage "Disk Cleanup" või vanade ketade osas "Defragment and Optimize Drives".</p><h2>3. SSD uuendamine</h2><p>Kõige suurem jõudluse tõus saab SSD ketkest. Vanade HDD asemal SSD vähendab käivitusaega minutidest sekunditesse.</p><h2>4. Mälu (RAM)</h2><p>8 GB on minimeem, 16 GB soovitatav suurematele rakendustele.</p><h2>5. Vírusi ja tarkvara</h2><p>Käivita täiskaitse skaneerimine ja uninstallige kasutamata programmid.</p><h2>6. Termopasta ja puhastus</h2><p>Kui arvuti kuumeneb, võib tolmust puhastus ja termopasta vahetus aidata.</p><h2>7. Operatsioonisüsteemi uuendused</h2><p>Pidage Windows ja draiverid ajantasel.</p><p>Soovite professionaalset arvutitohustust? <a href="/teenused" className="text-[#d99b26] font-bold">Vaata IT-teenuseid</a>.</p><p>Vajate uusi osasid? <a href="/pood" className="text-[#d99b26] font-bold">Vaata Canman poodi</a>.</p>`,
      en: `<h2>Why computers slow down</h2><p>Over time, temporary files, startup programs, and full hard drives slow down your computer. <a href="/" className="text-[#d99b26] font-bold">Back to Canman homepage</a>.</p><h2>1. Startup programs</h2><p>Disable programs that start automatically when your computer boots.</p><h2>2. Disk cleanup</h2><p>Delete temporary files and use "Disk Cleanup" or "Defragment and Optimize Drives".</p><h2>3. SSD upgrade</h2><p>The biggest performance boost comes from SSDs. Replacing old HDDs with SSDs reduces boot time from minutes to seconds.</p><h2>4. Memory (RAM)</h2><p>8 GB is minimum, 16 GB recommended for larger applications.</p><h2>5. Viruses and software</h2><p>Run a full antivirus scan and uninstall unused programs.</p><h2>6. Thermal paste and cleaning</h2><p>If your computer overheats, dust cleaning and thermal paste replacement can help.</p><h2>7. OS updates</h2><p>Keep Windows and drivers up to date.</p><p>Need professional computer optimization? <a href="/teenused" className="text-[#d99b26] font-bold">View IT Services</a>.</p><p>Need new parts? <a href="/pood" className="text-[#d99b26] font-bold">View Canman store</a>.</p>`,
    },
    date: '2026-10-15',
    readTime: '4 min',
    author: 'Canman Tiim',
    image: '/images/blog/computer-tips.jpg',
    imageAlt: { et: 'Arvuti toimustuse parandamine', en: 'Computer performance improvement' },
    tags: ['toimustamine', 'SSD', 'nipid', 'hooldus'],
    seo: {
      title: { et: 'Arvuti toimustuse parandamine – 7 nippi | Canman', en: 'Improve Computer Performance – 7 Tips | Canman' },
      description: { et: 'Kiirendage oma arvutit lihtsate sammuga ilma kallist riistvara vahetamata.', en: 'Speed up your computer with simple steps without expensive hardware replacement.' },
      canonical: 'https://canman.eu/blog/arvutitohustuse-parandamine-viljutavad-nipid',
    },
  },
  {
    id: '7',
    slug: 'it-uudised-2026-arvutitehnika-maailm',
    category: 'it-uudised',
    categoryEt: 'IT Uudised',
    categoryEn: 'IT News',
    title: {
      et: 'IT uudised 2026: arvutitehnika maailmas toimuvad muudatused',
      en: 'IT News 2026: Changes in the Computer Technology World',
    },
    excerpt: {
      et: 'Ülevaade 2026. aasta olulisematest IT-uudistest: tehisintellekt, arvutite riistvara ja tarkanduse arendused.',
      en: 'Overview of the most important IT news of 2026: artificial intelligence, computer hardware, and software developments.',
    },
    content: {
      et: `<h2>IT uudised 2026</h2><p>2026. aastal toimuvad arvutitehnika alal olulised muudatused, mis mõjutavad nii ettevõtteid kui ka eraisikuid. <a href="/" className="text-[#d99b26] font-bold">Alusta Canman kodulehelt</a>.</p><h3>Tehisintellekt ja masinõpe</h3><p>Tehisintellekt on muutunud igapäevasemaks tööriistaks. Uued AI-põhised rakendused aidata töötöid automaatiseerida ja andmeid analüüsida kiiremini.</p><h3>Arvutite riistvara</h3><p>Uued protsessorid ja graafikakaardid pakuvad suuremmat jõudlust ja energiatõhusust. SSD ketkest on tulnud standard, mis vähendab käivitusaega oluliselt.</p><h3>Tarkvara ja turvalisus</h3><p>Operatsioonisüsteemide uuendused keskenduvad turvalisusele ja privaatsusele. Windows 11 ja Linuxi distroodid saavad uusi turvavorme.</p><h2>Mida oodata?</h2><ul><li>Enam AI-põhiseid tööriistu igapäevasesse kasutusele</li><li>Kiiremaid ja energiatõhusamaid arvuteid</li><li>Paremad turvavõimalused andmete kaitsmiseks</li></ul><p>Soovite IT-uudiste kohta rohkem teada saada? <a href="/kontakt" className="text-[#d99b26] font-bold">Kontaktige Canman IT-teenustega</a>.</p>`,
      en: `<h2>IT News 2026</h2><p>In 2026, significant changes are taking place in computer technology that affect both businesses and individuals. <a href="/" className="text-[#d99b26] font-bold">Start from Canman homepage</a>.</p><h3>Artificial Intelligence and Machine Learning</h3><p>Artificial intelligence has become an everyday tool. New AI-based applications help automate work tasks and analyze data faster.</p><h3>Computer Hardware</h3><p>New processors and graphics cards offer greater performance and energy efficiency. SSDs have become the standard, significantly reducing boot times.</p><h3>Software and Security</h3><p>Operating system updates focus on security and privacy. Windows 11 and Linux distributions receive new security features.</p><h2>What to expect?</h2><ul><li>More AI-based tools for everyday use</li><li>Faster and more energy-efficient computers</li><li>Better security options for data protection</li></ul><p>Want to know more about IT news? <a href="/kontakt" className="text-[#d99b26] font-bold">Contact Canman IT Services</a>.</p>`,
    },
    date: '2026-12-01',
    readTime: '6 min',
    author: 'Canman Tiim',
    image: '/images/blog/it-news-2026.jpg',
    imageAlt: { et: 'IT uudised 2026', en: 'IT News 2026' },
    tags: ['IT-uudised', 'tehisintellekt', 'riistvara', 'turvalisus'],
    seo: {
      title: { et: 'IT uudised 2026 – arvutitehnika muudatused | Canman', en: 'IT News 2026 – Computer Technology Changes | Canman' },
      description: { et: 'Ülevaade 2026. aasta olulisematest IT-uudistest.', en: 'Overview of the most important IT news of 2026.' },
      canonical: 'https://canman.eu/blog/it-uudised-2026-arvutitehnika-maailm',
    },
  },
  {
    id: '8',
    slug: 'windows-uuenduste-parandamine-juhend',
    category: 'windows-uuendused',
    categoryEt: 'Windows Uuendused',
    categoryEn: 'Windows Updates',
    title: {
      et: 'Windows uuenduste parandamine: juhend samm-sammult',
      en: 'Fixing Windows Updates: Step-by-Step Guide',
    },
    excerpt: {
      et: 'Kuidas parandada Windows uuenduste probleeme: uuenduste ei käivitu, viga ja muud tavalised probleemid.',
      en: 'How to fix Windows update problems: updates not starting, errors, and other common issues.',
    },
    content: {
      et: `<h2>Miks Windows uuendused ei tööta?</h2><p>Windows uuenduste probleemid on levinud. Selles juhendis näitame, kuidas neid parandada. <a href="/" className="text-[#d99b26] font-bold">Tagasi Canman avalehele</a>.</p><h2>1. Käivita Windows uuenduste tõrkeotsing</h2><p>Avage Seaded → Uuenduste ja turvalisuse osakond → Tõrkeotsingud → Muud tõrkeotsingud → Windows Uuendused.</p><h2>2. Käivita teenused uuenduste jaoks</h2><pre><code>net stop wuauserv<br>net stop cryptSvc<br>net stop bits<br>net stop msiserver<br>ren C:\\Windows\\SoftwareDistribution SoftwareDistribution.old<br>ren C:\\Windows\\System32\\catroot2 catroot2.old<br>net start wuauserv<br>net start cryptSvc<br>net start bits<br>net start msiserver</code></pre><h2>3. Käivita SFC ja DISM</h2><pre><code>sfc /scannow<br>DISM /Online /Cleanup-Image /RestoreHealth</code></pre><h2>4. Taasta arvuti</h2><p>Kui mikigi ei aitab, kasutage "Taasta arvuti" funktsiooni Seadetes.</p><p>Soovite abi Windows uuenduste parandamisel? <a href="/teenused" className="text-[#d99b26] font-bold">Vaata IT-teenuseid</a>.</p>`,
      en: `<h2>Why Windows Updates Don't Work</h2><p>Windows update problems are common. In this guide, we show how to fix them. <a href="/" className="text-[#d99b26] font-bold">Back to Canman homepage</a>.</p><h2>1. Run Windows Update Troubleshooter</h2><p>Go to Settings → Update & Security → Troubleshoot → Additional troubleshooters → Windows Update.</p><h2>2. Restart update services</h2><pre><code>net stop wuauserv<br>net stop cryptSvc<br>net stop bits<br>net stop msiserver<br>ren C:\\Windows\\SoftwareDistribution SoftwareDistribution.old<br>ren C:\\Windows\\System32\\catroot2 catroot2.old<br>net start wuauserv<br>net start cryptSvc<br>net start bits<br>net start msiserver</code></pre><h2>3. Run SFC and DISM</h2><pre><code>sfc /scannow<br>DISM /Online /Cleanup-Image /RestoreHealth</code></pre><h2>4. Reset the PC</h2><p>If nothing else helps, use the "Reset this PC" feature in Settings.</p><p>Need help fixing Windows updates? <a href="/teenused" className="text-[#d99b26] font-bold">View IT Services</a>.</p>`,
    },
    date: '2026-11-25',
    readTime: '5 min',
    author: 'Canman Tiim',
    image: '/images/blog/windows-updates.jpg',
    imageAlt: { et: 'Windows uuenduste parandamine', en: 'Fixing Windows Updates' },
    tags: ['Windows', 'uuendused', 'tõrkeotsing', 'juhend'],
    seo: {
      title: { et: 'Windows uuenduste parandamine – juhend | Canman', en: 'Fixing Windows Updates – Guide | Canman' },
      description: { et: 'Kuidas parandada Windows uuenduste probleeme samm-sammult.', en: 'How to fix Windows update problems step by step.' },
      canonical: 'https://canman.eu/blog/windows-uuenduste-parandamine-juhend',
    },
  },
  {
    id: '9',
    slug: 'windows-parandus-tavalised-probleemid',
    category: 'windows-parandus',
    categoryEt: 'Windows Parandus',
    categoryEn: 'Windows Repair',
    title: {
      et: 'Windows parandus: tavalised probleemid ja lahendused',
      en: 'Windows Repair: Common Problems and Solutions',
    },
    excerpt: {
      et: 'Kuidas parandada Windows arvutite tavalisi probleeme: sinine ekraan, aeglane töötamine ja käivitamise viga.',
      en: 'How to fix common Windows computer problems: blue screen, slow performance, and boot errors.',
    },
    content: {
      et: `<h2>Tavalised Windows probleemid</h2><p>Windows arvutitel võib esineda erinevaid probleeme. Selles artiklis käsitleme kõige levinumaid ja nende lahendusi. <a href="/" className="text-[#d99b26] font-bold">Alusta Canman kodulehelt</a>.</p><h2>1. Sinine ekraan (BSOD)</h2><p>Sinine ekraan ilmub, kui süsteem kohtub kriitilise viga. Proovige arvuti taaskäivitada ja kontrollige hiljuti installitud riistvara.</p><h2>2. Aeglane töötamine</h2><p>Kustuta ajutised failid, lülita välja tarbitamatud käivitusprogrammid ja kontrollige kettaruumi.</p><h2>3. Käivitamise viga</h2><p>Kui arvuti ei käivitu, proovige käivitada turvarežiimis (Safe Mode) ja kasutada süsteemitaastet.</p><h2>4. Draiverite probleemid</h2><p>Uuendage draivereid Seadmete halduri kaudu või tootja veebisaidilt.</p><h2>5. Tarkvara konflikti</h2><p>Eemaldage hiljuti installitud tarkvara, mis võib põhjustada konflikte.</p><p>Soovite professionaalset Windows parandust? <a href="/teenused" className="text-[#d99b26] font-bold">Vaata IT-teenuseid</a>.</p>`,
      en: `<h2>Common Windows Problems</h2><p>Windows computers can experience various problems. In this article, we cover the most common ones and their solutions. <a href="/" className="text-[#d99b26] font-bold">Start from Canman homepage</a>.</p><h2>1. Blue Screen (BSOD)</h2><p>A blue screen appears when the system encounters a critical error. Try restarting the computer and checking recently installed hardware.</p><h2>2. Slow Performance</h2><p>Delete temporary files, disable unused startup programs, and check disk space.</p><h2>3. Boot Errors</h2><p>If the computer won't boot, try starting in Safe Mode and use System Restore.</p><h2>4. Driver Problems</h2><p>Update drivers via Device Manager or from the manufacturer's website.</p><h2>5. Software Conflicts</h2><p>Uninstall recently installed software that may cause conflicts.</p><p>Need professional Windows repair? <a href="/teenused" className="text-[#d99b26] font-bold">View IT Services</a>.</p>`,
    },
    date: '2026-11-20',
    readTime: '5 min',
    author: 'Canman Tiim',
    image: '/images/blog/windows-repair.jpg',
    imageAlt: { et: 'Windows parandus', en: 'Windows Repair' },
    tags: ['Windows', 'parandus', 'BSOD', 'juhend'],
    seo: {
      title: { et: 'Windows parandus – tavalised probleemid | Canman', en: 'Windows Repair – Common Problems | Canman' },
      description: { et: 'Kuidas parandada Windows arvutite tavalisi probleeme.', en: 'How to fix common Windows computer problems.' },
      canonical: 'https://canman.eu/blog/windows-parandus-tavalised-probleemid',
    },
  },
  {
    id: '10',
    slug: 'intel-core-ultra-vs-core-i',
    category: 'riistvara',
    categoryEt: 'Riistvara',
    categoryEn: 'Hardware',
    title: {
      et: 'Intel Core Ultra vs Core i: erinevused ja millal valida',
      en: 'Intel Core Ultra vs Core i: Differences and When to Choose',
    },
    excerpt: {
      et: 'Inteli Core Ultra ja Core i protsessorite erinevused: NPU, P- ja E-yded, mängud, töölaukasutus ja mis valida oma arvutisse.',
      en: "Differences between Intel's Core Ultra and Core i processors: NPU, P- and E-cores, gaming, desktop use, and what to choose for your computer.",
    },
    content: {
      et: `<h2>Intel Core Ultra vs Core i – erinevused</h2><p>Inteli 2026. aasta valikus on kaks peamist protsessori-sarja: Core Ultra ja klassikaline Core i (i3, i5, i7, i9). Nende vahel on olulisi erinevusi, mille tunnetamine aidab valida sobiv arvuti. <a href="/" className="text-[#d99b26] font-bold">Tagasi Canman avalehele</a>.</p><h3>Core Ultra – AI ja uue põlvkonna jõudlus</h3><p>Core Ultra protsessorites on sisseehitatud NPU tehisintellekti tööde jaoks, P- ja E-yded jõudluse ja energiatõhususe tasakaalustamiseks ning tuki uudele DDR5 mälu ja Thunderbolt 4-ile. Sobib parimalt töölaua arvutitesse, kus tarvita AI-rakendusi, videotöötlust või multitasemelist töötamist.</p><h3>Core i – klassikaline valik igapäevasele ja mängudele</h3><p>Core i3, i5, i7 ja i9 on hinnalt kesksemad ja sobivad hästi kontori- ja kodukasutusse, veebisirvimisele, dokumendite töötlemisele ja mänguarvutitesse. Core i5 on populaarne valik keskmisele töölauale, i7 raskemale multimeediale ja i9 mängudesse ning ressursikohustavatele töödele.</p><h2>Mida valida?</h2><ul><li><strong>Kontor- ja kodukasutus, veeb, Office:</strong> Intel Core i3 või i5</li><li><strong>Töölaua arvutid, multimeedia, fototoötlus:</strong> Intel Core i7</li><li><strong>Mängud, 3D, video ja AI-töö:</strong> Intel Core i9 või Core Ultra</li></ul><p>Soovite abi sobiva protsessori valimisel või arvuti kokkuvõtte koostamisel? <a href="/kontakt" className="text-[#d99b26] font-bold">Kontaktige meid</a>.</p><p>Vali sobiv arvutivariant: <a href="/pood" className="text-[#d99b26] font-bold">Vaata Canman poodi</a>.</p>`,
      en: `<h2>Intel Core Ultra vs Core i – Differences</h2><p>Intel's 2026 lineup features two main processor series: Core Ultra and the classic Core i (i3, i5, i7, i9). There are important differences between them that help you choose the right computer. <a href="/" className="text-[#d99b26] font-bold">Back to Canman homepage</a>.</p><h3>Core Ultra – AI and next-generation performance</h3><p>Core Ultra processors include a built-in NPU (neural processing unit) for AI tasks, P- and E-cores to balance performance and energy efficiency, and support for newer DDR5 memory and Thunderbolt 4. Best suited for desktops that run AI applications, video editing, or multitasking workloads.</p><h3>Core i – classic choice for everyday use and gaming</h3><p>Core i3, i5, i7, and i9 are more affordable and fit office and home use, web browsing, document work, and gaming computers. Core i5 is a popular pick for mid-range desktops, i7 for heavier multimedia, and i9 for gaming and resource-intensive work.</p><h2>What to choose?</h2><ul><li><strong>Office and home use, web, Office:</strong> Intel Core i3 or i5</li><li><strong>Desktop computers, multimedia, photo editing:</strong> Intel Core i7</li><li><strong>Gaming, 3D, video, and AI work:</strong> Intel Core i9 or Core Ultra</li></ul><p>Need help choosing the right processor or building a computer? <a href="/kontakt" className="text-[#d99b26] font-bold">Contact us</a>.</p><p>Choose the right computer variant: <a href="/pood" className="text-[#d99b26] font-bold">View Canman store</a>.</p>`,
    },
    date: '2026-12-02',
    readTime: '5 min',
    author: 'Canman Tiim',
    image: '/images/blog/intel-core-ultra.jpg',
    imageAlt: { et: 'Intel Core Ultra ja Core i protsessorid', en: 'Intel Core Ultra and Core i processors' },
    tags: ['Intel', 'Core Ultra', 'Core i', 'protsessorid', 'riistvara'],
    seo: {
      title: { et: 'Intel Core Ultra vs Core i – mille valida? | Canman', en: 'Intel Core Ultra vs Core i – Which to Choose? | Canman' },
      description: { et: 'Inteli Core Ultra ja Core i protsessorite erinevused: NPU, P- ja E-yded, mängud ja töölaukasutus.', en: "Differences between Intel's Core Ultra and Core i processors: NPU, P- and E-cores, gaming, and desktop use." },
      canonical: 'https://canman.eu/blog/intel-core-ultra-vs-core-i',
    },
  },
  {
    id: '11',
    slug: 'windows-fast-startup-ssd',
    category: 'nipid',
    categoryEt: 'Nipid',
    categoryEn: 'Tips',
    title: {
      et: 'Windows Fast Startup: miks see ei sobi SSD-ketkidele ja kuidas see lülitada välja',
      en: 'Windows Fast Startup: Why It Is Not Suitable for SSD Drives and How to Turn It Off',
    },
    excerpt: {
      et: 'Microsofti soovitatud Kiire käitus (Fast Startup) võib olla kahjakul SSD-ketkidele ja vabale kettaruumile. Selgitame, miks see tuleb lülitada välja ja kuidas see õigesti teha.',
      en: "Microsoft's recommended Fast Startup can be harmful to SSD drives and free disk space. We explain why it should be turned off and how to do it correctly.",
    },
    content: {
      et: `<h2>Mis on Windows Fast Startup?</h2>
<p>Fast Startup (estnisest sageli „kiire käitus“ või „kiire algus“) on Windows 10 ja Windows 11 sisseehitatud funktsioon, mis on mõeldud arvuti käivitamise kiirendamiseks. Tekniliselt on see „hibridkäivitamine“: sammutamisel salvestab Windows süsteemi oleku ja käivitatud teenuste oleku kettale faili <code>hiberfil.sys</code>, samamoodi nagu hibernaadil. Käivitamisel laadib süsteem oleku tagasi, mistõttu arvuti käima saab sekundites. <a href="/" className="text-[#d99b26] font-bold">Tagasi Canman avalehele</a>.</p>
<h2>Miks Microsoft seda soovitab?</h2>
<p>Fast Startup on Windowsis vaikimisi sisse lülitatud ja Microsoft esitleb seda soovitatuna valikuna. Ideel on kiire käivitusaeg. See on mõistlik vanadele arvutitele, kus on tavaline kõvaketas (HDD), kuid SSD-ketkiga arvutitel see ei anna olulist eelise.</p>
<h2>Miks Fast Startup ei ole kasulik SSD-le?</h2>
<ul>
<li><strong>SSD käivub juba kiiresti.</strong> Kiire käituse annab suurimad eelised HDD-ketkide puhul, kus käivitusaega saab vähendada minutitest sekunditesse. SSD-põhisel arvutitel erinevus on nii väike, et seda enamasti ei märgi.</li>
<li><strong>hiberfil.sys võtab kettaruumi.</strong> Kiire käituse jaoks loodud hibernaatifail võib võtta endale mitmeid gigabaiti kettaruumi. Väikese SSD-ketka puhul see on tarbitu ruum, mida peaks kasutama oma failidele.</li>
<li><strong>Taritu kirjutuste koorma SSD-le.</strong> Igal sammutamisel kirjutab Windows süsteemi oleku SSD-le. See lisab taritu kirjutuste koormat SSD-le.</li>
</ul>
<h2>Muud Fast Startup puudused</h2>
<ul>
<li><strong>Dual-boot (Windows + Linux).</strong> Kiire käituse korral lukustab Windows kettasegamendi, mistõttu Linux ei saa Windowsi osakonnale juurde pääseda.</li>
<li><strong>Windows uuendused.</strong> Fast Startup võib põhjustada probleeme Windows uuenduste installimisel ja käivitamisel.</li>
<li><strong>Täielik taaskäivitamine on erinev.</strong> Arvuti taaskäivitamisel toimub alati täielik käivitamine, aga tavaline sammutamine ei ole selline.</li>
</ul>
<h2>Kuidas lülitada Fast Startup välja?</h2>
<p>Kiire käituse lülitamiseks on kaks kasutatamatut viisi.</p>
<h3>Valik 1: Juhtmiskatlas (soovitatav)</h3>
<ol>
<li>Ava <strong>Juhtmiskataloog</strong> → <strong>Voimavõimalused</strong>.</li>
<li>Klõpsa vasakul menüül <strong>„Valige, mida võimunupud teevad“</strong>.</li>
<li>Klõpsa <strong>„Muuda seadeid, mis on praegu saadaval“</strong> (võib vajada administraatori õigusi).</li>
<li>Eemalda märkrubriki <strong>„Lülita sisse kiire käitus (soovitatud)“</strong>.</li>
<li>Klõpsa <strong>„Salvesta muudatused“</strong>.</li>
</ol>
<h3>Valik 2: Käsurea (kiirem)</h3>
<ol>
<li>Ava <strong>Käsurea</strong> (Command Prompt) administraatorina.</li>
<li>Sisesta käsk ja vajuta Enter:</li>
</ol>
<pre><code>powercfg -h off</code></pre>
<p>Käsk lülitab kokku hibernaadi ja kiire käituse välja ja kustutab faili <code>hiberfil.sys</code>, vabastades kettaruumi.</p>
<h2>Kokkuvõte</h2>
<p>Fast Startup on mõistlik vanade arvutitel, kus on tavaline kõvaketas. Kui arvutis on SSD, on kiire käitus enamasti vajaduseta: see ei kiirenda käivitamist mõtteliselt, aga võtab ruumi ja lisab taritu kirjutuste koormat SSD-le. Soovitame seda lülitada välja, eriti väikese SSD-ketka arvutitel ja kui kasutate dual-booti.</p>
<p>Soovite abi Windowsi seadistamisega või arvuti toimustamisega? <a href="/kontakt" className="text-[#d99b26] font-bold">Kontaktige Canman IT-teenustega</a>.</p>
<p>Vajate SSD-ketka uuendamiseks? <a href="/pood" className="text-[#d99b26] font-bold">Vaata Canman poodi</a>.</p>`,
      en: `<h2>What Is Windows Fast Startup?</h2>
<p>Fast Startup is a built-in feature of Windows 10 and Windows 11, designed to speed up computer boot time. Technically it is a “hybrid boot”: when shutting down, Windows saves the system state and the state of running services to the disk file <code>hiberfil.sys</code>, similar to hibernation. On boot, the system loads the state back, so the computer is up in seconds.</p>
<h2>Why Microsoft Recommends It</h2>
<p>Fast Startup is enabled by default in Windows and Microsoft presents it as a recommended option. The idea is a faster boot time. This makes sense for older computers with a regular hard drive (HDD), but for computers with an SSD it no longer provides a meaningful advantage.</p>
<h2>Why Fast Startup Is Not Useful for SSDs</h2>
<ul>
<li><strong>An SSD already boots quickly.</strong> Fast Startup gives the biggest benefits with HDDs, where boot time can be reduced from minutes to seconds. On an SSD-based computer the difference is so small that it is usually not noticeable.</li>
<li><strong>hiberfil.sys takes up disk space.</strong> The hibernation file created for Fast Startup can occupy several gigabytes of disk space. On a small SSD this is wasted space that should be used for your files.</li>
<li><strong>Unnecessary write load on the SSD.</strong> On every shutdown, Windows writes the system state to the SSD. This adds unnecessary write load to the SSD.</li>
</ul>
<h2>Other Fast Startup Downsides</h2>
<ul>
<li><strong>Dual-boot (Windows + Linux).</strong> With Fast Startup on, Windows locks the disk partition, so Linux cannot access the Windows partition.</li>
<li><strong>Windows updates.</strong> Fast Startup can cause problems when installing and booting Windows updates.</li>
<li><strong>A full restart is different.</strong> Restarting the computer always performs a full boot, but a normal shutdown is not one – this can create unexpected results.</li>
</ul>
<h2>How to Turn Off Fast Startup?</h2>
<p>There are two common ways to turn off Fast Startup.</p>
<h3>Option 1: Control Panel (recommended)</h3>
<ol>
<li>Open <strong>Control Panel</strong> → <strong>Power Options</strong>.</li>
<li>Click <strong>“Choose what the power buttons do”</strong> in the left menu.</li>
<li>Click <strong>“Change settings that are currently unavailable”</strong> (may require administrator rights).</li>
<li>Uncheck <strong>“Turn on fast startup (recommended)”</strong>.</li>
<li>Click <strong>“Save changes”</strong>.</li>
</ol>
<h3>Option 2: Command Prompt (faster)</h3>
<ol>
<li>Open <strong>Command Prompt</strong> as administrator.</li>
<li>Enter the command and press Enter:</li>
</ol>
<pre><code>powercfg -h off</code></pre>
<p>The command turns off both hibernation and Fast Startup and deletes the <code>hiberfil.sys</code> file, freeing up disk space.</p>
<h2>Conclusion</h2>
<p>Fast Startup makes sense on older computers with a regular hard drive. If the computer has an SSD, Fast Startup is usually unnecessary: it does not meaningfully speed up booting, but takes up space and adds unnecessary write load to the SSD. We recommend turning it off, especially on computers with a small SSD and if you use dual-boot.</p>
<p>Need help configuring Windows or optimizing your computer? <a href="/kontakt" className="text-[#d99b26] font-bold">Contact Canman IT Services</a>.</p>
<p>Need to upgrade to an SSD? <a href="/pood" className="text-[#d99b26] font-bold">View Canman store</a>.</p>`,
    },
    date: '2027-01-01',
    readTime: '5 min',
    author: 'Canman Tiim',
    image: '/images/blog/windows-fast-startup.jpg',
    imageAlt: { et: 'Windows Fast Startup ja SSD ketas', en: 'Windows Fast Startup and SSD drive' },
    tags: ['Windows', 'SSD', 'Fast Startup', 'kiire käitus', 'nipid'],
    seo: {
      title: { et: 'Windows Fast Startup: miks see ei sobi SSD-ketkidele | Canman', en: 'Windows Fast Startup: Why Not for SSD Drives | Canman' },
      description: { et: 'Microsofti soovitatud Kiire käitus (Fast Startup) võib olla kahjakul SSD-ketkidele. Selgitame, miks see tuleb lülitada välja.', en: "Microsoft's recommended Fast Startup can be harmful to SSD drives. We explain why it should be turned off." },
      canonical: 'https://canman.eu/blog/windows-fast-startup-ssd',
    },
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getAllBlogSlugs(): string[] {
  return BLOG_POSTS.map((post) => post.slug);
}

export function getBlogMetadata(lang: BlogLanguage, slug?: string): Metadata {
  if (slug) {
    const post = getBlogPostBySlug(slug);
    if (!post) {
      return {
        title: 'Blogipostitus ei leitud | Canman',
        description: 'Otsitav blogipostitus pole olemas.',
      };
    }
    return {
      title: post.seo.title[lang],
      description: post.seo.description[lang],
      alternates: {
        canonical: post.seo.canonical,
        languages: {
          et: 'https://canman.eu/blog/' + post.slug,
          en: 'https://canman.eu/en/blog/' + post.slug,
        },
      },
      openGraph: {
        title: post.seo.title[lang],
        description: post.seo.description[lang],
        type: 'article',
        publishedTime: post.date,
        authors: [post.author],
        images: [
          {
            url: post.image,
            width: 1200,
            height: 630,
            alt: post.imageAlt[lang],
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title: post.seo.title[lang],
        description: post.seo.description[lang],
        images: [post.image],
      },
    };
  }
  return {
    title: 'IT Blogi – IT uudised ja juhendid | Canman',
    description: 'Praktikalisi artikleid koduserverite, Linuxi serverite, arvutihardware ja IT-uudiste kohta.',
    openGraph: {
      title: 'IT Blogi – IT uudised ja juhendid | Canman',
      description: 'Praktikalisi artikleid koduserverite, Linuxi serverite, arvutihardware ja IT-uudiste kohta.',
      type: 'website',
      images: [
        {
          url: '/images/blog/blog-hero.jpg',
          width: 1200,
          height: 630,
          alt: 'Canman IT Blogi',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'IT Blogi – IT uudised ja juhendid | Canman',
      description: 'Praktikalisi artikleid koduserverite, Linuxi serverite, arvutihardware ja IT-uudiste kohta.',
      images: ['/images/blog/blog-hero.jpg'],
    },
  };
}
