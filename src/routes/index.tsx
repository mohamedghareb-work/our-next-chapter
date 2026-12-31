import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

// Add your own files at these paths; missing photos keep their empty frames.
const PHOTO_ASSETS = {
  gaming: "/images/shared/gaming-together.jpg",
  music: "/images/shared/music-moments.jpg",
  funny: "/images/shared/funny-moments.jpg",
  everyday: "/images/shared/everyday-memories.jpg",
  outings: "/images/outings/our-outings.jpg",
  dates: "/images/outings/our-dates.jpg",
  trips: "/images/outings/our-trips.jpg",
  university: "/images/achievements/university-memories.jpg",
  achievements: "/images/achievements/her-achievements.jpg",
  studying: "/images/achievements/studying-and-special-moments.jpg",
  newYearMessages: "/images/messages/last-years-new-year-messages.jpg",
  friendsWishes: "/images/messages/friends-wishes.jpg",
  myMessages: "/images/messages/my-messages.jpg",
  graduation: "/images/graduation/graduation-photos.jpg",
  celebration: "/images/graduation/graduation-celebration.jpg",
  wedding: "/images/wedding/bride-and-groom.jpg",
} as const;

type PhotoKey = keyof typeof PHOTO_ASSETS;
type Photo = { key: PhotoKey; label: string; message?: boolean; wide?: boolean };
type Scene = {
  title: string;
  paragraphs: string[];
  photos: Photo[];
  style?: "graduation" | "dream" | "finale";
  closing?: string;
};

const SCENES: Scene[] = [
  {
    title: "أحلى حاجة إننا بنشارك كل حاجة",
    paragraphs: [
      "حلو إننا لقينا حد نشاركه كل حاجة.. من أتفه النكت لأكبر المشاكل. نلعب سوا، نسمع مزيكا، نهزر، ونقف جنب بعض مهما حصل.",
    ],
    photos: [
      { key: "gaming", label: "لقطات اللعب سوا" },
      { key: "music", label: "لحظات المزيكا" },
      { key: "funny", label: "مواقفنا المضحكة" },
      { key: "everyday", label: "ذكرياتنا اليومية" },
    ],
  },
  {
    title: "أماكن كتير.. وذكريات أكتر",
    paragraphs: [
      "مش مهم رحنا فين.. المهم إن كل مكان كان أحلى عشان كنتي معايا. وأجمل حاجة إن لسه عندنا أماكن كتير نفسنا نروحها سوا.",
    ],
    photos: [
      { key: "outings", label: "خروجاتنا" },
      { key: "dates", label: "مواعيدنا الحلوة" },
      { key: "trips", label: "رحلاتنا" },
    ],
  },
  {
    title: "حكايتك اللي أنا فخور بيها",
    paragraphs: [
      "شوفت تعبك، وشوفت إصرارك، وشوفتك بتكبري وتحققي أحلامك خطوة بخطوة. وكل مرة كنتي بتنجحي فيها كنت ببقى فخور بيكي أكتر.",
    ],
    photos: [
      { key: "university", label: "ذكريات الجامعة" },
      { key: "achievements", label: "إنجازاتك" },
      { key: "studying", label: "مذاكرة ولحظات مميزة" },
    ],
  },
  {
    title: "فاكرة كنا بنتمنى إيه؟",
    paragraphs: [
      "من سنة بالظبط كانت عندنا أمنيات كتير للسنة الجديدة.. والنهارده بنبص ورا ونشوف قد إيه حاجات كتير اتغيرت وحاجات كتير اتحققت.",
    ],
    photos: [
      { key: "newYearMessages", label: "رسايل السنة اللي فاتت", message: true },
      { key: "friendsWishes", label: "أمنيات صحابنا", message: true },
      { key: "myMessages", label: "رسايلي ليكي", message: true },
    ],
  },
  {
    title: "وأخيراً.. بقيتي خريجة!",
    paragraphs: [
      "من أول المشوار لحد اليوم ده.. تعب وسهر ومواقف كتير، وفي الآخر وصلتي. فخور بيكي وبكل حاجة عملتيها، ومبسوط إني كنت موجود أشوف الرحلة دي.",
    ],
    photos: [
      { key: "graduation", label: "صور تخرجك" },
      { key: "celebration", label: "فرحة التخرج", wide: true },
    ],
    style: "graduation",
    closing: "مبروك يا أجمل خريجة ❤️",
  },
  {
    title: "السنة دي.. عندي أمنية مختلفة",
    paragraphs: [
      "كل سنة كان لكل واحد فينا أحلامه وطموحاته اللي بيجري وراها..",
      "بس المرة دي، نفسي يكون عندنا حلم واحد.",
      "إننا نكمل الطريق سوا، ونفضل نختار بعض، ونكون موجودين في كل تفاصيل حياة بعض.",
      "يا رب السنة دي تكون بداية إن حلمنا اللي بنتمناه سوا يقرب ويبقى حقيقة..",
      "ويا رب في يوم من الأيام نبقى إحنا العريس والعروسة.",
    ],
    photos: [{ key: "wedding", label: "صورة العريس والعروسة" }],
    style: "dream",
  },
  {
    title: "طب كفاية رومانسيات بقى 😂",
    paragraphs: [],
    photos: [],
    style: "finale",
  },
];

const CAIRO_MIDNIGHT_2027 = Date.parse("2027-01-01T00:00:00+02:00");
const DAY = 24 * 60 * 60 * 1000;
const HOUR = 60 * 60 * 1000;
const MINUTE = 60 * 1000;
const ARABIC_NUMBER = new Intl.NumberFormat("ar-EG", {
  minimumIntegerDigits: 2,
  useGrouping: false,
});

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "One More Year, One More Dream ❤️" },
      {
        name: "description",
        content: "حكايتنا.. سنة جديدة وحلم بنحلمه سوا.",
      },
      { property: "og:title", content: "One More Year, One More Dream ❤️" },
      {
        property: "og:description",
        content: "حكايتنا.. سنة جديدة وحلم بنحلمه سوا.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [now, setNow] = useState(() => Date.now());
  const [sceneIndex, setSceneIndex] = useState(0);
  const [loadedPhotos, setLoadedPhotos] = useState<Record<string, boolean>>({});
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [audioHint, setAudioHint] = useState("");
  const audioRef = useRef<HTMLAudioElement>(null);
  const unlocked = now >= CAIRO_MIDNIGHT_2027;
  const scene = SCENES[sceneIndex];

  useEffect(() => {
    if (unlocked) return;
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [unlocked]);

  if (!scene) return null;

  const remaining = Math.max(0, CAIRO_MIDNIGHT_2027 - now);
  const countdown = [
    { value: Math.floor(remaining / DAY), label: "يوم" },
    { value: Math.floor((remaining % DAY) / HOUR), label: "ساعة" },
    { value: Math.floor((remaining % HOUR) / MINUTE), label: "دقيقة" },
    { value: Math.floor((remaining % MINUTE) / 1000), label: "ثانية" },
  ];

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      return;
    }
    void audio
      .play()
      .then(() => setAudioHint(""))
      .catch(() => {
        setAudioPlaying(false);
        setAudioHint("لما تضيفي ملف final-joke.mp3، المفاجأة هتشتغل ❤️");
      });
  };

  return (
    <div className="page-shell" dir="rtl">
      <header className="site-header">
        <div className="brand-lockup">
          <span className="brand-seal" aria-hidden="true">♥</span>
          <p className="brand-name">One More Year, One More Dream ❤️</p>
        </div>
        <span className="header-note">رسالة صغيرة لبداية سنة جديدة</span>
      </header>

      <main className="main-area">
        {!unlocked ? (
          <section className="countdown-card" aria-labelledby="countdown-title">
            <div className="countdown-heart" aria-hidden="true">♥</div>
            <p className="eyebrow">حكايتنا · ٢٠٢٧</p>
            <h1 className="countdown-title" id="countdown-title">
              في حكايات تستاهل تبدأ سنة جديدة معاها ❤️
            </h1>
            <p className="countdown-subtitle">استني شوية.. عندي ليكي حاجة صغيرة.</p>
            <div className="countdown-rule" />
            <div className="countdown-grid" aria-label="الوقت المتبقي لبداية السنة الجديدة">
              {countdown.map(({ value, label }) => (
                <div className="countdown-unit" key={label}>
                  <span className="countdown-value">{ARABIC_NUMBER.format(value)}</span>
                  <span className="countdown-label">{label}</span>
                </div>
              ))}
            </div>
            <p className="countdown-date">١ يناير ٢٠٢٧ · منتصف الليل · القاهرة</p>
          </section>
        ) : (
          <div className="story-wrap">
            <div className="story-intro">
              <div>
                <p className="eyebrow">من قلبي ليكي · ٢٠٢٧</p>
                <h1 className="story-intro-title">حكاية سنة.. وحلم عمره لسه بيبدأ</h1>
              </div>
              <span className="scene-count">
                {ARABIC_NUMBER.format(sceneIndex + 1)} / {ARABIC_NUMBER.format(SCENES.length)}
              </span>
            </div>

            <section
              className={`story-card${scene.style ? ` story-card--${scene.style}` : ""}`}
              aria-labelledby="scene-title"
              key={sceneIndex}
            >
              {scene.style === "finale" ? (
                <div className="finale-content">
                  <p className="eyebrow">المشهد الأخير · على خفيف بقى</p>
                  <h2 className="scene-title" id="scene-title">{scene.title}</h2>
                  <div className="scene-copy-rule" />
                  <div className="audio-player">
                    <button className="audio-play" onClick={toggleAudio} type="button">
                      <span className="audio-play-mark" aria-hidden="true">
                        {audioPlaying ? "Ⅱ" : "▶"}
                      </span>
                      {audioPlaying ? "وقّفي الصوت شوية" : "شغّلي المفاجأة الصوتية"}
                    </button>
                    <audio
                      ref={audioRef}
                      className="audio-element"
                      preload="none"
                      src="/audio/final-joke.mp3"
                      onPlay={() => setAudioPlaying(true)}
                      onPause={() => setAudioPlaying(false)}
                      onEnded={() => setAudioPlaying(false)}
                      onError={() => {
                        setAudioPlaying(false);
                        setAudioHint("لما تضيفي ملف final-joke.mp3، المفاجأة هتشتغل ❤️");
                      }}
                    />
                  </div>
                  <p className="audio-hint" aria-live="polite">{audioHint}</p>
                  <p className="finale-signoff">
                    الفيلم خلص.. بس حكايتنا لسه في أولها ❤️
                    <br />
                    كل سنة وإنتي معايا، وكل سنة وإنتي أجمل حاجة في أي سنة.
                  </p>
                </div>
              ) : (
                <>
                  <div className="story-copy">
                    <p className="eyebrow">المشهد {ARABIC_NUMBER.format(sceneIndex + 1)}</p>
                    <h2 className="scene-title" id="scene-title">{scene.title}</h2>
                    <div className="scene-copy-rule" />
                    {scene.paragraphs.map((paragraph) => (
                      <p className="scene-paragraph" key={paragraph}>{paragraph}</p>
                    ))}
                    {scene.closing && <p className="scene-closing">{scene.closing}</p>}
                  </div>
                  <div className="story-gallery" aria-label="مساحات الصور الخاصة بالمشهد">
                    {scene.photos.map((photo) => {
                      const src = PHOTO_ASSETS[photo.key];
                      return (
                        <div
                          className={`photo-frame${photo.message ? " photo-frame--message" : ""}${photo.wide ? " photo-frame--wide" : ""}${loadedPhotos[photo.key] ? " photo-frame--ready" : ""}`}
                          key={photo.key}
                        >
                          <span className="photo-label">{photo.label} · مكان صورتك هنا</span>
                          <img
                            src={src}
                            alt={photo.label}
                            loading="lazy"
                            onLoad={() => setLoadedPhotos((current) => ({ ...current, [photo.key]: true }))}
                            onError={(event) => event.currentTarget.remove()}
                          />
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
            </section>

            <nav className="story-controls" aria-label="التنقل بين المشاهد">
              <div className="progress-meta">
                <span>خطوات حكايتنا</span>
                <span>{ARABIC_NUMBER.format(SCENES.length)} مشاهد</span>
              </div>
              <div className="progress-track" role="progressbar" aria-valuemin={1} aria-valuemax={SCENES.length} aria-valuenow={sceneIndex + 1} aria-label="التقدم في الحكاية">
                {SCENES.map((_, index) => (
                  <span
                    className={`progress-segment${index <= sceneIndex ? " progress-segment--done" : ""}`}
                    key={index}
                  />
                ))}
              </div>
              <div className="navigation-row">
                <button
                  className="nav-button"
                  disabled={sceneIndex === 0}
                  onClick={() => setSceneIndex((current) => Math.max(0, current - 1))}
                  type="button"
                >
                  <span className="nav-arrow" aria-hidden="true">›</span>
                  اللي قبله
                </button>
                {sceneIndex < SCENES.length - 1 ? (
                  <button
                    className="nav-button nav-button--next"
                    onClick={() => setSceneIndex((current) => Math.min(SCENES.length - 1, current + 1))}
                    type="button"
                  >
                    اللي بعده
                    <span className="nav-arrow" aria-hidden="true">‹</span>
                  </button>
                ) : <span aria-hidden="true" />}
              </div>
            </nav>
          </div>
        )}
      </main>

      <footer className="site-footer">
        <p className="footer-note">بكل حب.. ليكي إنتي وبس</p>
      </footer>
    </div>
  );
}