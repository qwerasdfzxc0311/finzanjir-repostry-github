import { useEffect, useMemo, useRef, useState } from 'react';
import { api, auth } from './platform';
import {
  ArrowDownToLine,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CloudUpload,
  FileArchive,
  FileAudio,
  FileImage,
  FileText,
  FileVideo,
  FolderOpen,
  HardDrive,
  LockKeyhole,
  LogIn,
  LogOut,
  Menu,
  Search,
  ShieldCheck,
  Trash2,
  UserRound,
  X,
} from 'lucide-react';

type Material = {
  id: string;
  title: string;
  description: string;
  category: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  chunkCount: number;
  createdAt: string;
};
const categories = [
  'Barchasi',
  'Konsepsiya va dossier',
  'Texnik hujjatlar',
  'Audit va tahlil',
  'Taqdimotlar',
  'Rasm va media',
  'Video va audio',
  'Boshqa materiallar',
];
const chapters = [
  [
    '01',
    'Loyiha asoslari, muammo va maqsad',
    'Konsepsiya, muammo doirasi, maqsadlar va hamkorlik modeli.',
  ],
  [
    '02',
    'Platforma funksiyalari, prototip va MVP',
    'Fuqarolar, banklar va operatorlar uchun funksional yo‘nalishlar.',
  ],
  [
    '03',
    'Moliyaviy xavfsizlik, risk va signal',
    'Risk Engine, izohlanadigan risk bahosi, signal va noaniqlik.',
  ],
  [
    '04',
    'Texnik arxitektura va infratuzilma',
    'Tizim arxitekturasi, monitoring, SOC va uzluksizlik.',
  ],
  [
    '05',
    'Ma’lumot, integratsiya va audit',
    'Data provenance, API/Data Exchange, RBAC va audit izi.',
  ],
  [
    '06',
    'AI va bilim manbalarini boshqarish',
    'RAG, bilimlar bazasi, AI ishonchliligi va manba nazorati.',
  ],
  [
    '07',
    'Fuqaro tajribasi, e’tiroz va tiklash',
    'Tushunarli axborot, e’tiroz va FIN-RECOVERY.',
  ],
  [
    '08',
    'Bank va PSP bilan integratsiya',
    'Bank vakolati, ruxsat etilgan ma’lumot va integratsiya shartlari.',
  ],
  [
    '09',
    'Xavfsizlik, maxfiylik va vakolat',
    'Maxfiylik, ma’lumot hayot sikli va kirish huquqlari.',
  ],
  [
    '10',
    'Case, dalil va inson nazorati',
    'Case Management, dalillar, Timeline va Human Review.',
  ],
  [
    '11',
    '16 qatlam va sinovlar reyestri',
    'Talab → sinov → dalil → holat tamoyili.',
  ],
  [
    '12',
    'Pilotga tayyorgarlik va ekspert tasdiqlari',
    'Pilot doirasi, mutaxassislar va qabul mezonlari.',
  ],
  [
    '13',
    'KPI, o‘lchash va mustaqil audit',
    'Natijalarni o‘lchash, mustaqil baholash va audit.',
  ],
  [
    '14',
    'Cheklovlar va huquqiy ehtiyotkorlik',
    'Tizim imkoniyatlari, cheklovlari va javobgarlik chegaralari.',
  ],
  [
    '15',
    'Muallif qarashi va kelajak yo‘nalishi',
    'Muallifning uzoq muddatli rivojlanish tasavvuri.',
  ],
];
const layers = [
  [
    'L01',
    'Evidence & Data Provenance',
    'Har bir muhim ma’lumot manbasi, vaqti, olish usuli va versiyasi bilan saqlanadi.',
  ],
  [
    'L02',
    'Data Quality & Reliability',
    'Ma’lumot sifati, eskirish, dublikat va zid qiymatlar ko‘rsatiladi.',
  ],
  [
    'L03',
    'Risk & Uncertainty',
    'Risk sababi, noaniqligi va yetishmayotgan dalil ajratiladi.',
  ],
  [
    'L04',
    'Human Oversight & Correction',
    'Yuqori ta’sirli holatlar inson ko‘rigidan o‘tadi; tuzatish izi saqlanadi.',
  ],
  [
    'L05',
    'Rule & Model Governance',
    'Qoidalar va modellar versiyasi, egasi va o‘zgarishlari nazorat qilinadi.',
  ],
  [
    'L06',
    'Data Disclosure & Sharing Control',
    'Ma’lumot faqat ruxsat etilgan doirada va zarur hajmda almashiladi.',
  ],
  [
    'L07',
    'Automation Safety & Control',
    'Avtomatlashtirish chegaralari, tasdiqlash va to‘xtatish mexanizmlari belgilanadi.',
  ],
  [
    'L08',
    'Transaction Chain & Case Correlation',
    'Tranzaksiya zanjiri va bog‘liq hodisalar Case doirasida bog‘lanadi.',
  ],
  [
    'L09',
    'Citizen Transparency & Appeal',
    'Fuqaro tushunarli izoh, e’tiroz va tuzatish yo‘liga ega bo‘ladi.',
  ],
  [
    'L10',
    'Privacy & Data Lifecycle',
    'Ma’lumotni yig‘ish, saqlash, foydalanish va o‘chirish davri boshqariladi.',
  ],
  [
    'L11',
    'Security Incident Response',
    'Xavfsizlik hodisalariga javob va tiklash tartibi belgilanadi.',
  ],
  [
    'L12',
    'Knowledge Governance & AI Reliability',
    'AI bilim manbalari, ishonchliligi va javob chegaralari nazorat qilinadi.',
  ],
  [
    'L13',
    'Testing & Independent Evaluation',
    'Sinovlar va mustaqil baholash orqali natijalar tekshiriladi.',
  ],
  [
    'L14',
    'Bank Integration Readiness',
    'Bank integratsiyasi faqat kelishuv, ruxsat va tayyorgarlik bilan amalga oshadi.',
  ],
  [
    'L15',
    'Performance & Capacity Management',
    'Yuklama, tezlik, sig‘im va uzluksizlik kuzatiladi.',
  ],
  [
    'L16',
    'Impact & Harm Reduction',
    'Tizimning fuqaroga ta’siri va ehtimoliy zararlar baholanadi.',
  ],
];
const sizeText = (n: number) =>
  n < 1024
    ? n + ' B'
    : n < 1048576
      ? (n / 1024).toFixed(1) + ' KB'
      : n < 1073741824
        ? (n / 1048576).toFixed(1) + ' MB'
        : (n / 1073741824).toFixed(2) + ' GB';
const FileIcon = ({ type }: { type: string }) => {
  const I = type.startsWith('image/')
    ? FileImage
    : type.startsWith('video/')
      ? FileVideo
      : type.startsWith('audio/')
        ? FileAudio
        : /zip|rar|7z/.test(type)
          ? FileArchive
          : FileText;
  return <I size={22} />;
};

export default function App() {
  const [user, setUser] = useState<any>(null),
    [files, setFiles] = useState<Material[]>([]),
    [loading, setLoading] = useState(true);
  const [query, setQuery] = useState(''),
    [category, setCategory] = useState('Barchasi'),
    [expanded, setExpanded] = useState('L01');
  const [modal, setModal] = useState(false),
    [title, setTitle] = useState(''),
    [description, setDescription] = useState(''),
    [uploadCategory, setUploadCategory] = useState(categories[1]);
  const [selected, setSelected] = useState<File[]>([]),
    [busy, setBusy] = useState(false),
    [progress, setProgress] = useState(''),
    [notice, setNotice] = useState(''),
    [menu, setMenu] = useState(false);
  const picker = useRef<HTMLInputElement>(null);
  const isOwner = user?.role === 'owner';
  async function refresh() {
    setLoading(true);
    try {
      const r = await api.get('/api/files');
      setFiles(r.data.files || []);
    } catch {
      setNotice('Kutubxonani yuklab bo‘lmadi. Sahifani yangilang.');
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    let alive = true;
    auth
      .getUser()
      .then(u => {
        if (alive) setUser(u);
      })
      .catch(() => {});
    refresh();
    return () => {
      alive = false;
    };
  }, []);
  const visible = useMemo(
    () =>
      files.filter(
        f =>
          (category === 'Barchasi' || f.category === category) &&
          (f.title + ' ' + f.description + ' ' + f.fileName)
            .toLowerCase()
            .includes(query.toLowerCase())
      ),
    [files, category, query]
  );
  async function login() {
    try {
      await auth.signInWithRedirect();
    } catch (e: any) {
      setNotice(e?.message || 'Kirish amalga oshmadi. Qayta urinib ko‘ring.');
    }
  }
  async function logout() {
    await auth.signOut();
    setUser(null);
  }
  async function upload() {
    if (!selected.length || !title.trim()) {
      setNotice('Material nomi va kamida bitta faylni tanlang.');
      return;
    }
    setBusy(true);
    setNotice('');
    try {
      for (let fi = 0; fi < selected.length; fi++) {
        const f = selected[fi],
          uploadId = crypto.randomUUID(),
          chunkSize = 300 * 1024,
          chunkCount = Math.ceil(f.size / chunkSize);
        for (let i = 0; i < chunkCount; i++) {
          const bytes = new Uint8Array(
            await f
              .slice(i * chunkSize, Math.min(f.size, (i + 1) * chunkSize))
              .arrayBuffer()
          );
          let binary = '';
          for (let j = 0; j < bytes.length; j += 0x8000)
            binary += String.fromCharCode(...bytes.subarray(j, j + 0x8000));
          await api.post('/api/uploads/chunk', {
            uploadId,
            index: i,
            content: btoa(binary),
            contentType: f.type || 'application/octet-stream',
          });
          setProgress(
            f.name + ' · ' + Math.round(((i + 1) / chunkCount) * 100) + '%'
          );
        }
        await api.post('/api/uploads/finish', {
          uploadId,
          title: selected.length === 1 ? title.trim() : f.name,
          description,
          category: uploadCategory,
          fileName: f.name,
          fileType: f.type || 'application/octet-stream',
          fileSize: f.size,
          chunkCount,
        });
      }
      setSelected([]);
      setTitle('');
      setDescription('');
      setModal(false);
      setNotice('Fayllar kutubxonaga joylandi.');
      await refresh();
    } catch (e: any) {
      setNotice(
        e?.response?.data?.error || e?.message || 'Yuklash amalga oshmadi.'
      );
    } finally {
      setBusy(false);
      setProgress('');
    }
  }
  async function download(f: Material) {
    setBusy(true);
    setProgress('Yuklab olish tayyorlanmoqda…');
    try {
      const r = await api.get(
        '/api/files/' + encodeURIComponent(f.id) + '/download'
      );
      const parts = await Promise.all(
        (r.data.urls as string[]).map(async u => {
          const res = await fetch(u);
          if (!res.ok) throw new Error('Fayl qismini olishda xatolik.');
          return res.blob();
        })
      );
      const url = URL.createObjectURL(
          new Blob(parts, { type: f.fileType || 'application/octet-stream' })
        ),
        a = document.createElement('a');
      a.href = url;
      a.download = f.fileName;
      a.click();
      URL.revokeObjectURL(url);
      setNotice(f.fileName + ' yuklab olindi.');
    } catch (e: any) {
      setNotice(e?.message || 'Yuklab olishda xatolik.');
    } finally {
      setBusy(false);
      setProgress('');
    }
  }
  async function remove(f: Material) {
    if (!confirm('«' + f.fileName + '» fayli butunlay o‘chirilsinmi?')) return;
    try {
      await api.delete('/api/files/' + encodeURIComponent(f.id));
      setFiles(old => old.filter(x => x.id !== f.id));
      setNotice('Fayl o‘chirildi.');
    } catch (e: any) {
      setNotice(e?.response?.data?.error || 'O‘chirib bo‘lmadi.');
    }
  }
  const jump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenu(false);
  };
  return (
    <div className="site">
      <header className="header">
        <a className="brand" href="#top">
          <span className="mark">F</span>
          <span>
            <b>FINZANJIR</b>
            <small>Moliyaviy xavfsizlik — har bir fuqaro uchun</small>
          </span>
        </a>
        <nav className={menu ? 'nav open' : 'nav'}>
          {[
            ['top', 'Asosiy'],
            ['dossier', 'Dossier'],
            ['history', 'Tarix'],
            ['layers', '16 qatlam'],
            ['pilot', 'Pilot'],
            ['author', 'Muallif'],
            ['library', 'Fayllar markazi'],
          ].map(x => (
            <button key={x[0]} onClick={() => jump(x[0])}>
              {x[1]}
            </button>
          ))}
        </nav>
        <div className="headActions">
          {user ? (
            <button className="login" onClick={logout}>
              <UserRound size={15} />
              {user.name || 'Hisob'}
              <LogOut size={14} />
            </button>
          ) : (
            <button className="login" onClick={login}>
              <LogIn size={15} /> Kirish
            </button>
          )}
          <button className="menuBtn" onClick={() => setMenu(!menu)}>
            <Menu />
          </button>
        </div>
      </header>
      <main id="top">
        <section className="hero wrap">
          <div>
            <span className="eyebrow">
              ● PROFESSIONAL PROJECT DOSSIER · 2026
            </span>
            <h1>
              Moliyaviy xavfsizlikni <em>odamdan</em> boshlash.
            </h1>
            <p>
              FINZANJIR — fuqarolar, banklar va to‘lov infratuzilmasi uchun
              raqamli moliyaviy xavfsizlik platformasi konsepsiyasi. Xavfni
              tushunish, zarar ehtimolini kamaytirish va har bir hodisadan bilim
              olishga qaratilgan yondashuv.
            </p>
            <div className="actions">
              <a className="primary" href="#dossier">
                Loyiha dossieri <ArrowRight size={17} />
              </a>
              <a className="secondary" href="#library">
                Hujjatlarni ko‘rish <FolderOpen size={16} />
              </a>
            </div>
            <div className="source">
              <ShieldCheck size={16} /> Konsepsiya, reja va prototip maqomlari
              alohida ko‘rsatiladi.
            </div>
          </div>
          <div className="heroVisual">
            <div className="ring r1" />
            <div className="ring r2" />
            <div className="seal">
              <strong>F</strong>
              <b>FINZANJIR</b>
              <small>HIMOYA · TUSHUNISH · RIVOJLANISH</small>
            </div>
            <div className="float f1">
              <ShieldCheck />
              <span>
                <b>Inson nazorati</b>
                <small>Yakuniy vakolat insonda</small>
              </span>
            </div>
            <div className="float f2">
              <BookOpen />
              <span>
                <b>16 qatlam</b>
                <small>Yagona himoya yondashuvi</small>
              </span>
            </div>
          </div>
        </section>
        <section className="intro">
          <div className="wrap introGrid">
            <div>
              <span className="kicker">01 · LOYIHA MAQSADI</span>
              <h2>
                Texnologiya rivojlanar ekan, xavfsizlik ham rivojlanishi kerak.
              </h2>
            </div>
            <div>
              <p>
                Raqamli to‘lovlar va internet xizmatlari qulaylik yaratadi. Shu
                bilan birga, ulardan noto‘g‘ri foydalanish xavfi ham ortadi.
                FINZANJIR fuqarolarning moliyaviy xavfsizligini kuchaytirishga
                xizmat qiladigan yondashuvni izlaydi.
              </p>
              <p className="muted">
                Loyiha barcha muammolarni birdaniga yo‘q qilishni va’da
                qilmaydi.
              </p>
            </div>
          </div>
        </section>
        <section className="wrap valueGrid">
          {[
            [
              '01',
              'Xavfni erta anglash',
              'Muammoga chuqur kirib ketishdan oldin xavfni tushunish va ehtiyotkor qaror qabul qilish.',
            ],
            [
              '02',
              'Zararni kamaytirish',
              'Moliyaviy hodisa yuz berganda oqibatlarni kamaytirishga xizmat qiladigan yechimlarni izlash.',
            ],
            [
              '03',
              'Bilimni oshirish',
              'Moliyaviy xavflarni tushunarli tilda anglash va qonuniy yordam yo‘lini topishga ko‘maklashish.',
            ],
            [
              '04',
              'Doimiy rivojlanish',
              'Yangi xavflar paydo bo‘lsa, himoya yondashuvlarini tajriba asosida takomillashtirish.',
            ],
          ].map(x => (
            <article className="value" key={x[0]}>
              <span>{x[0]}</span>
              <h3>{x[1]}</h3>
              <p>{x[2]}</p>
            </article>
          ))}
        </section>
        <section className="quote" id="author">
          <div className="wrap quoteInner">
            <span className="kicker">02 · MUALLIF QARASHI</span>
            <blockquote>
              “Men loyiha natijasini hamma muammo tugaydi degan nuqtada emas,
              balki har bir tajribadan keyin himoya yanada yaxshilanadigan
              doimiy jarayonda ko‘raman.”
            </blockquote>
            <p>FINZANJIR 15-bob · Muallifning kelajak haqidagi qarashi</p>
            <img
              className="authorPhoto"
              src="https://finzanjir-0ac46s.v2.appdeploy.ai/resources/finzanjir-author-photo.jpg"
              alt="Salamat Smaylov Tangrbergen uli — FINZANJIR loyihasi muallifi"
            />
            <div className="author">
              <span>SS</span>
              <div>
                <b>Salamat Smaylov Tangrbergen uli</b>
                <small>FINZANJIR loyihasi muallifi</small>
              </div>
            </div>
          </div>
        </section>
        <section className="wrap section" id="dossier">
          <div className="sectionHead">
            <div>
              <span className="kicker">03 · KENGAYTIRILGAN DOSSIER</span>
              <h2>FINZANJIR — loyiha tizimi sifatida.</h2>
            </div>
            <p>
              15 boblik konsepsiya, platforma funksiyalari, risk signallari,
              audit va vakolat chegaralari, texnik arxitektura, bank/PSP
              integratsiyasi va pilot talablari.
            </p>
          </div>
          <div className="chapters">
            {chapters.map(c => (
              <a href="#library" className="chapter" key={c[0]}>
                <span>{c[0]}</span>
                <div>
                  <b>{c[1]}</b>
                  <small>{c[2]}</small>
                </div>
                <ChevronRight size={17} />
              </a>
            ))}
          </div>
          <div className="notice">
            <CheckCircle2 size={18} />
            <span>
              <b>Holatlarni aralashtirmaslik:</b> mavjud demo/prototip,
              rejalashtirilgan funksiya va ekspert tasdig‘i talab qiladigan
              masalalar alohida ko‘rsatiladi.
            </span>
          </div>
        </section>
        <section className="history">
          <div className="wrap section" id="history">
            <span className="kicker">04 · HUJJATLAR EVOLYUTSIYASI</span>
            <h2>Hujjatlar bir urinishda tayyor bo‘lmagan.</h2>
            <p className="lead">
              Hujjat yozish, kodlash, prototipni sinash va materiallarni
              birlashtirish jarayonidagi qiyinchiliklar loyiha tarixining ochiq
              qismi sifatida qayd etiladi.
            </p>
            <div className="historyGrid">
              {[
                [
                  '01',
                  'Dastlabki ish',
                  'Muallif g‘oya va yo‘nalish asosida prototipni amalda sinashga kirishgan. Telefon va Termux muhitidagi cheklovlar qayta urinishlarni talab qilgan.',
                ],
                [
                  '02',
                  'V14 asosiy konsepsiya',
                  'V14 asosiy konsepsiya sifatida alohida saqlanadi. Keyingi qo‘shimcha hujjatlar uni almashtirish uchun emas, aniqlashtirish uchun tuziladi.',
                ],
                [
                  '03',
                  'Keyingi hujjatlar',
                  'Keyingi hujjatlarda ayrim masalalar chuqurroq yoziladi. Qarama-qarshi ma’lumotlar manbasi va maqomi bilan ko‘rsatiladi.',
                ],
              ].map(x => (
                <article key={x[0]}>
                  <span>{x[0]}</span>
                  <h3>{x[1]}</h3>
                  <p>{x[2]}</p>
                </article>
              ))}
            </div>
            <div className="openNote">
              <b>Ochiq tan olinadigan qiyinchiliklar</b>
              <ul>
                <li>
                  FDP va ishchi hujjatlarda keyinchalik aniqlashtirilgan joylar
                  bo‘lishi mumkin.
                </li>
                <li>
                  Telefon/Termux muhitining texnik cheklovlari ishlab chiqishni
                  qiyinlashtirgan.
                </li>
                <li>
                  Hujjatda yozilgan narsa avtomatik ravishda dasturda ishlaydi
                  degani emas.
                </li>
                <li>
                  Qarama-qarshi ma’lumotlar ekspert ko‘rib chiqishi uchun ochiq
                  qoldiriladi.
                </li>
              </ul>
            </div>
          </div>
        </section>
        <section className="wrap section">
          <span className="kicker">05 · ASOSIY BOSHQARUV PRINSIPI</span>
          <h2 className="wide">
            Signal ayb emas. Case hukm emas. AI vakolatli qaror egasi emas.
          </h2>
          <p className="lead">
            Risk signali tekshiruv uchun indikator. Signal aybdorlikni
            isbotlamaydi. Case yakuniy qaror emas. AI bank nomidan bloklash yoki
            huquqiy qaror qabul qilmaydi. Bank vakolati bankning o‘zida qoladi.
          </p>
          <div className="principles">
            {[
              [
                'Dalil',
                'Manba, vaqt, versiya va noaniqlik bilan ajratilgan ma’lumot.',
              ],
              [
                'Signal',
                'Tekshiruvni boshlashga yordam beruvchi indikator, yakuniy hukm emas.',
              ],
              [
                'Inson nazorati',
                'Yuqori ta’sirli yoki noaniq holatda inson ko‘rigi va tuzatish izi.',
              ],
            ].map(x => (
              <article key={x[0]}>
                <ShieldCheck />
                <h3>{x[0]}</h3>
                <p>{x[1]}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="layers">
          <div className="wrap section" id="layers">
            <div className="sectionHead">
              <div>
                <span className="kicker">06 · 16 QATLAM</span>
                <h2>Talab → sinov → dalil → holat.</h2>
              </div>
              <p>
                Reyestr bandlari taklif va tekshirilishi kerak bo‘lgan talablar
                sifatida ko‘rsatiladi. Bu ro‘yxat real kod auditi yoki ekspert
                tasdig‘ining o‘rnini bosmaydi.
              </p>
            </div>
            <div className="layerGrid">
              {layers.map(l => (
                <button
                  className={'layer ' + (expanded === l[0] ? 'selected' : '')}
                  key={l[0]}
                  onClick={() => setExpanded(expanded === l[0] ? '' : l[0])}
                >
                  <div>
                    <span>{l[0]}</span>
                    <b>{l[1]}</b>
                    <small>TAKLIF / TASDIQLANMAGAN</small>
                    {expanded === l[0] ? <ChevronDown /> : <ChevronRight />}
                  </div>
                  {expanded === l[0] && <p>{l[2]}</p>}
                </button>
              ))}
            </div>
          </div>
        </section>
        <section className="wrap section" id="pilot">
          <span className="kicker">07 · PILOT VA RIVOJLANISH</span>
          <h2 className="wide">G‘oyadan nazoratli pilotgacha.</h2>
          <div className="roadmap">
            {[
              ['01', 'Browser prototip', 'Namoyish va konsepsiyani tekshirish'],
              ['02', 'Android APK demo', 'Mobil interfeys va mahalliy sinov'],
              [
                '03',
                'MVP',
                'Mutaxassislar bilan talab va xavfsizlik tekshiruvi',
              ],
              ['04', 'Pilot', 'Bank/hamkor kelishuvi va cheklangan sinov'],
              ['05', 'Production', 'Mustaqil audit, monitoring va ruxsatlar'],
            ].map(x => (
              <article key={x[0]}>
                <span>{x[0]}</span>
                <b>{x[1]}</b>
                <small>{x[2]}</small>
              </article>
            ))}
          </div>
          <p className="muted footnote">
            Bank API, real bank ma’lumotlari yoki ishlab turgan bank
            integratsiyasi mavjud deb da’vo qilinmaydi. Pilot uchun tegishli
            kelishuv, mutaxassislar va mustaqil tekshiruv zarur.
          </p>
        </section>
        <section className="wrap section" id="professional-dossier">
          <span className="kicker">08 · QO‘SHIMCHA PROFESSIONAL DOSSIER</span>
          <h2 className="wide">FINZANJIR loyihasining kengaytirilgan hujjat portali.</h2>
          <p className="lead">
            Asosiy sayt bilan bir qatorda, loyiha tarixi, 15 bobli konsepsiya,
            16 qatlam reyestri, pilot tayyorgarligi va muallif qarashini alohida
            portalda ko‘rishingiz mumkin.
          </p>
          <div className="principles">
            <article>
              <BookOpen />
              <h3>15 bobli dossier</h3>
              <p>Loyiha asoslari, texnik arxitektura, risk, ma’lumotlar, AI, fuqaro huquqlari, pilot va kelajak yo‘nalishlari.</p>
            </article>
            <article>
              <Search />
              <h3>16 qatlam qidiruvi</h3>
              <p>Talablar reyestrini mavzu bo‘yicha qidirish, qatlam holatini va izohlarini alohida ko‘rish.</p>
            </article>
            <article>
              <ShieldCheck />
              <h3>Shaffof hujjat tarixi</h3>
              <p>Dastlabki ishlar, V14 asosiy konsepsiyasi va keyingi hujjatlar evolyutsiyasi hamda tasdiqlanmagan takliflar holati.</p>
            </article>
          </div>
          <div className="presentationActions">
            <a className="primary" href="https://finzanjir-professional-project-dossier-923xg3.v2.appdeploy.ai/" target="_blank" rel="noreferrer">
              Professional dossier saytini ochish <ArrowRight size={16} />
            </a>
          </div>
          <p className="muted footnote">
            Bu alohida sayt. Undagi konsepsiya va qatlamlar taklif holatida bo‘lishi mumkin;
            ular ekspert tasdig‘i yoki ishlab turgan bank integratsiyasi sifatida talqin qilinmaydi.
          </p>
        </section>
        <section className="library" id="library">
          <div className="wrap section">
            <div className="libraryHead">
              <div>
                <span className="kicker">08 · HUJJATLAR VA MEDIA MARKAZI</span>
                <h2>Hujjatlar, fayllar va bilimlar kutubxonasi.</h2>
                <p>
                  Materiallarni qidiring, ko‘ring va telefon yoki
                  kompyuteringizga yuklab oling.
                </p>
              </div>
              {isOwner && (
                <button className="primary" onClick={() => setModal(true)}>
                  <CloudUpload size={17} /> Fayl yuklash
                </button>
              )}
            </div>
            <section className="featuredVideo" aria-labelledby="featured-video-title">
              <div className="featuredVideoHead">
                <span className="kicker">VIDEO · LOYIHA TAQDIMOTI</span>
                <h3 id="featured-video-title">FINZANJIR — loyiha haqida qisqacha</h3>
                <p>Platformaning maqsadi, asosiy yo‘nalishlari va moliyaviy xavfsizlikka yondashuvi bilan tanishing.</p>
              </div>
              <div className="featuredVideoFrame">
                <video controls playsInline preload="metadata" aria-label="FINZANJIR loyihasi haqida qisqacha video">
                  <source src="https://finzanjir-0ac46s.v2.appdeploy.ai/resources/finzanjir-overview.mp4" type="video/mp4" />
                  Brauzeringiz video formatini qo‘llab-quvvatlamaydi.
                </video>
              </div>
            </section>
            <section className="featuredVideo" aria-labelledby="extra-video-title">
              <div className="featuredVideoHead">
                <span className="kicker">VIDEO · QO‘SHIMCHA MATERIALLAR</span>
                <h3 id="extra-video-title">FINZANJIR — qo‘shimcha video 02</h3>
                <p>Loyiha bo‘yicha qo‘shimcha videomaterial.</p>
              </div>
              <div className="featuredVideoFrame">
                <video controls playsInline preload="metadata" aria-label="FINZANJIR qo‘shimcha video 02">
                  <source src="https://finzanjir-0ac46s.v2.appdeploy.ai/resources/finzanjir-qoshimcha-video-02.mp4" type="video/mp4" />
                  Brauzeringiz video formatini qo‘llab-quvvatlamaydi.
                </video>
              </div>
            </section>
            <section className="featuredVideo" aria-labelledby="extra-video-three-title">
              <div className="featuredVideoHead">
                <span className="kicker">VIDEO · QO‘SHIMCHA MATERIALLAR</span>
                <h3 id="extra-video-three-title">FINZANJIR — qo‘shimcha video 03</h3>
                <p>Loyiha bo‘yicha uchinchi qo‘shimcha videomaterial.</p>
              </div>
              <div className="featuredVideoFrame">
                <video controls playsInline preload="metadata" aria-label="FINZANJIR qo‘shimcha video 03">
                  <source src="https://finzanjir-0ac46s.v2.appdeploy.ai/resources/finzanjir-qoshimcha-video-03.mp4" type="video/mp4" />
                  Brauzeringiz video formatini qo‘llab-quvvatlamaydi.
                </video>
              </div>
            </section>
            <section className="featuredDocs" aria-labelledby="featured-docs-title">
              <div className="featuredDocsHead">
                <span className="kicker">RASMIY TAQDIMOT · PDF VA POWERPOINT</span>
                <h3 id="featured-docs-title">FINZANJIR loyiha taqdimoti</h3>
                <p>Loyihaning PDF hujjatini shu sahifada ko‘rish yoki PowerPoint slaydlarini alohida yuklab olish mumkin.</p>
              </div>
              <div className="presentationGrid">
                <article className="presentationCard">
                  <div className="presentationMeta"><FileText size={22} /><span>PDF hujjat</span></div>
                  <b>FINZANJIR — loyiha taqdimoti</b>
                  <p>Ko‘rish uchun oching yoki qurilmangizga saqlang.</p>
                  <div className="presentationActions">
                    <a className="primary" href="https://finzanjir-0ac46s.v2.appdeploy.ai/resources/finzanjir-loyiha-taqdimoti.pdf" target="_blank" rel="noreferrer">PDFni ko‘rish <ArrowRight size={16} /></a>
                    <a className="secondary" href="https://finzanjir-0ac46s.v2.appdeploy.ai/resources/finzanjir-loyiha-taqdimoti.pdf" download>Yuklab olish <ArrowDownToLine size={16} /></a>
                  </div>
                  <details className="pdfPreview">
                    <summary>PDFni sahifa ichida ko‘rish</summary>
                    <iframe title="FINZANJIR loyiha taqdimoti PDF" src="https://finzanjir-0ac46s.v2.appdeploy.ai/resources/finzanjir-loyiha-taqdimoti.pdf" />
                  </details>
                </article>
                <article className="presentationCard">
                  <div className="presentationMeta"><BookOpen size={22} /><span>PowerPoint slaydlar</span></div>
                  <b>FINZANJIR — taqdimot slaydlari</b>
                  <p>Tahrirlash va namoyish qilish uchun asl PPTX fayl.</p>
                  <div className="presentationActions">
                    <a className="primary" href="https://finzanjir-0ac46s.v2.appdeploy.ai/resources/finzanjir-loyiha-slaydlari.pptx" download>Slaydlarni yuklab olish <ArrowDownToLine size={16} /></a>
                  </div>
                </article>
              </div>
            </section>
            <div className="toolbar">
              <div className="search">
                <Search />
                <input
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Hujjat, fayl yoki kalit so‘z bo‘yicha qidirish…"
                />
              </div>
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
              >
                {categories.map(c => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="stats">
              <span>
                <FolderOpen /> {files.length} ta material
              </span>
              <span>
                <LockKeyhole /> Ommaviy yuklab olish
              </span>
              <span>
                <HardDrive /> Bulutli xotira
              </span>
            </div>
            {loading ? (
              <div className="empty">Materiallar yuklanmoqda…</div>
            ) : visible.length ? (
              <div className="fileGrid">
                {visible.map(f => (
                  <article className="fileCard" key={f.id}>
                    <div className="fileIcon">
                      <FileIcon type={f.fileType} />
                    </div>
                    <div className="fileInfo">
                      <span>{f.category}</span>
                      <b>{f.title}</b>
                      <p>{f.description || f.fileName}</p>
                      <small>
                        {f.fileName} · {sizeText(f.fileSize)}
                      </small>
                    </div>
                    <div className="fileButtons">
                      <button onClick={() => download(f)} disabled={busy}>
                        <ArrowDownToLine size={16} /> Yuklab olish
                      </button>
                      {isOwner && (
                        <button
                          className="delete"
                          onClick={() => remove(f)}
                          aria-label="Faylni o‘chirish"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty">
                <FileText size={28} />
                <b>
                  {query || category !== 'Barchasi'
                    ? 'Mos material topilmadi'
                    : 'Kutubxona materiallarni kutmoqda'}
                </b>
                <span>
                  PDF, Word, ZIP, rasm, video, audio va boshqa fayllar shu yerda
                  joylashadi.
                </span>
                {isOwner && (
                  <button className="secondary" onClick={() => setModal(true)}>
                    <CloudUpload size={16} /> Birinchi faylni yuklash
                  </button>
                )}
              </div>
            )}
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap footer">
          <a className="brand" href="#top">
            <span className="mark">F</span>
            <span>
              <b>FINZANJIR</b>
              <small>Moliyaviy xavfsizlik — har bir fuqaro uchun</small>
            </span>
          </a>
          <span>Konsepsiya · Himoya · Tushunish · Rivojlanish</span>
          <small>© 2026 FINZANJIR</small>
        </div>
      </footer>
      {notice && (
        <div className="toast" role="status">
          {notice}
          <button onClick={() => setNotice('')}>
            <X size={16} />
          </button>
        </div>
      )}
      {busy && progress && <div className="progress">{progress}</div>}
      {modal && (
        <div className="backdrop" onClick={() => !busy && setModal(false)}>
          <section className="modal" onClick={e => e.stopPropagation()}>
            <div className="modalHead">
              <div>
                <span className="kicker">ADMINISTRATOR PANELI</span>
                <h2>Yangi material yuklash</h2>
              </div>
              <button onClick={() => setModal(false)} disabled={busy}>
                <X />
              </button>
            </div>
            <label>
              Material nomi
              <input
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="Masalan: FINZANJIR to‘liq konsepsiyasi"
              />
            </label>
            <label>
              Qisqacha tavsif
              <textarea
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Fayl mazmuni haqida qisqacha…"
              />
            </label>
            <label>
              Kategoriya
              <select
                value={uploadCategory}
                onChange={e => setUploadCategory(e.target.value)}
              >
                {categories.slice(1).map(c => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
            <button className="drop" onClick={() => picker.current?.click()}>
              <CloudUpload size={28} />
              <b>Fayllarni tanlash</b>
              <span>
                PDF, DOCX, ZIP, rasm, video, audio va boshqa formatlar
              </span>
              <small>
                {selected.length
                  ? selected
                      .map(f => f.name + ' · ' + sizeText(f.size))
                      .join(' | ')
                  : 'Bir yoki bir nechta faylni tanlang'}
              </small>
            </button>
            <input
              ref={picker}
              type="file"
              multiple
              hidden
              onChange={e => setSelected(Array.from(e.target.files || []))}
            />
            <div className="modalFoot">
              <span>
                <LockKeyhole size={14} /> Faqat sayt egasi yuklay oladi
              </span>
              <button
                className="primary"
                disabled={busy || !selected.length}
                onClick={upload}
              >
                {busy ? (
                  'Yuklanmoqda…'
                ) : (
                  <>
                    <CloudUpload size={16} /> Yuklash
                  </>
                )}
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
