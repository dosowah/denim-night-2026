"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown, ArrowLeft, ArrowRight, CalendarDays, Check, ChevronDown,
  Clock3, Disc3, Headphones, MapPin, Menu, Music2, Play, Pause,
  Shirt, Sparkles, Ticket, X, Camera, Heart, Volume2, VolumeX
} from "lucide-react";

const programme = [
  ["4:30 PM", "Arrival of Guests"],
  ["5:00 PM", "Opening Prayer", "Rev. Akoto"],
  ["", "Introduction of Management and Guests"],
  ["", "MD's Address"],
  ["", "Music Interlude – Carol", "Maria, Kweku & Benjamin"],
  ["", "Season's Greetings", "DJ"],
  ["", "EOY Committee Launch"],
  ["", "Dance and Socialisation | Open Eating"],
  ["", "Continue the Lyrics"],
  ["", "Wish and Throw"],
  ["", "Team Bonding Activity 1"],
  ["", "Gen Z vs Millennial Singing Competition", "🎤"],
  ["", "Continue the Sentence"],
  ["", "Open Floor"],
  ["", "Team Bonding Activity 2"],
  ["", "Alphabetical Singing Competition", "🎤"],
  ["", "Open Floor"]
];

const milestones = [
  { quarter: "01", label: "Q1 · JAN—MAR", title: "A year of new beginnings", copy: "A fresh chapter, new goals and the people who make the work matter.", image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=85" },
  { quarter: "02", label: "Q2 · APR—JUN", title: "People. Purpose. Progress.", copy: "Celebrating the everyday commitment, collaboration and service behind every milestone.", image: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1000&q=85" },
  { quarter: "03", label: "Q3 · JUL—SEP", title: "Better, together", copy: "The ideas, teamwork and shared wins that kept us moving forward.", image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1000&q=85" },
  { quarter: "04", label: "Q4 · OCT—DEC", title: "And now, we celebrate", copy: "One team. One year. One night to let go, reconnect and own the night.", image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1000&q=85" }
];

const cards = [
  { title: "The Official Invitation", kicker: "YOU ARE INVITED", body: "An evening to celebrate the people and moments that made 2026.", foot: "18 DECEMBER 2026", icon: Ticket },
  { title: "The Dress Code", kicker: "WHITE ON DENIM", body: "Bring your own style. Keep it relaxed, confident and celebration-ready.", foot: "BE YOU. OWN THE NIGHT.", icon: Shirt },
  { title: "The Night's Highlights", kicker: "GOOD PEOPLE. GREAT ENERGY.", body: "Music, laughter, team challenges and moments worth remembering.", foot: "DENIM NIGHT 2026", icon: Sparkles }
];

const nav = [
  { id: "home", label: "Home", icon: Sparkles },
  { id: "programme", label: "Schedule", icon: CalendarDays },
  { id: "dress-code", label: "Dress code", icon: Shirt },
  { id: "song-request", label: "Song request", icon: Music2 },
  { id: "moments", label: "Moments", icon: Camera }
];

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [active, setActive] = useState("home");
  const [card, setCard] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [audioOn, setAudioOn] = useState(false);
  const [form, setForm] = useState({ name: "", department: "", songTitle: "", artist: "", dedication: "" });
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const sections = nav.map(n => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(e => e.isIntersecting).sort((a,b) => b.intersectionRatio-a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: "-20% 0px -60% 0px", threshold: [0, .2, .5] });
    sections.forEach(s => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const update = (key: keyof typeof form, value: string) => setForm(prev => ({ ...prev, [key]: value }));
  const submitSong = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true); setMessage(""); setSuccess(false);
    try {
      const response = await fetch("/api/song-requests", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to submit request.");
      setSuccess(true); setMessage("Your song is on the list. Thank you!");
      setForm({ name: "", department: "", songTitle: "", artist: "", dedication: "" });
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Something went wrong.");
    } finally { setSending(false); }
  };

  return (
    <main className="pb-24">
      <AnimatePresence>
        {!opened && (
          <motion.div className="invitation-opening fixed inset-0 z-[100] flex items-center justify-center px-6 text-center"
            initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: .8 }}>
            <div className="absolute inset-0 opacity-20 denim-texture" />
            <motion.div className="relative max-w-md" initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: .25 }}>
              <div className="mx-auto mb-5 w-full max-w-[260px]"><img src="/uil-logo-from-flyer.png" alt="Unique Insurance Limited" className="w-full object-contain" /></div>
              <p className="eyebrow text-[#0f4f26]">INVITES YOU TO CELEBRATE</p>
              <h1 className="display-font mt-4 text-6xl leading-[.88] text-[#153552] sm:text-7xl">Denim<br/><i className="text-[#a83f91]">Night</i></h1>
              <p className="mt-5 text-xs font-semibold tracking-[.2em] text-[#0f4f26]">18 DECEMBER 2026 &nbsp; · &nbsp; UIL HEAD OFFICE</p>
              <p className="mt-5 text-sm italic text-[#153552]">Celebrating success in one night, be you and own the night.</p>
              <button onClick={() => setOpened(true)} className="dn-button mt-9">
                <Sparkles size={16}/> Open your invitation <ArrowRight size={16}/>
              </button>
              <p className="mt-6 text-[10px] tracking-[.18em] text-[#738397]">WHITE ON DENIM · A FESTIVE CELEBRATION</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <header id="home" className="hero-image relative flex min-h-[92svh] items-end overflow-hidden text-white">
        <div className="absolute right-6 top-6 z-10 flex items-center gap-2 rounded-full border border-white/30 bg-black/20 px-3 py-2 text-[10px] backdrop-blur">
          <button onClick={() => setAudioOn(!audioOn)} className="flex items-center gap-2" aria-label="Toggle audio">
            {audioOn ? <Volume2 size={15}/> : <VolumeX size={15}/>} {audioOn ? "SOUND ON" : "SOUND OFF"}
          </button>
        </div>
        <div className="section-shell relative z-[1] pb-24 pt-32">
          <img src="/uil-logo-from-flyer.png" alt="Unique Insurance Limited" className="hero-logo mb-8 w-[230px] max-w-full"/>
          <p className="eyebrow mb-5 text-[#0f4f26]">YOU ARE INVITED TO</p>
          <h1 className="display-font max-w-4xl text-7xl leading-[.82] text-[#153552] sm:text-9xl">DENIM<br/><i className="font-normal text-[#a83f91]">NIGHT.</i></h1>
          <p className="mt-8 max-w-lg text-sm leading-7 text-[#153552] sm:text-base">Celebrating success in one night.<br/>Be you and own the night.</p>
          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-[10px] font-bold tracking-[.18em] text-[#0f4f26]">
            <span className="flex items-center gap-2"><CalendarDays size={14}/> 18 DECEMBER 2026</span>
            <span className="flex items-center gap-2"><MapPin size={14}/> UIL HEAD OFFICE</span>
          </div>
          <a href="#year-in-review" className="mt-14 inline-flex items-center gap-3 text-[10px] uppercase tracking-[.2em] text-[#153552]">Scroll to explore <ArrowDown size={15}/></a>
        </div>
        <div className="absolute bottom-0 right-0 h-44 w-44 translate-x-1/3 translate-y-1/3 rounded-full border border-white/20" />
      </header>

      <section className="bg-[#f5f2eb] py-7">
        <div className="section-shell flex flex-wrap items-center justify-between gap-4">
          <div><p className="eyebrow text-[#249e49]">SAVE THE DATE</p><p className="display-font mt-1 text-2xl">Friday, 18 December 2026</p></div>
          <div className="flex items-center gap-3 text-xs text-[#606960]"><Clock3 size={16}/> From 4:30 PM <span className="mx-1 text-[#a83f91]">✦</span><MapPin size={16}/> UIL Head Office</div>
        </div>
      </section>

      <section id="year-in-review" className="section-pad bg-[#fbfaf7]">
        <div className="section-shell">
          <div className="max-w-2xl">
            <p className="eyebrow text-[#a83f91]">THE YEAR THAT BROUGHT US HERE</p>
            <h2 className="section-title mt-5">A year of work.<br/><i className="font-normal text-[#249e49]">A night to celebrate.</i></h2>
            <p className="mt-6 max-w-xl text-sm leading-7 text-[#69736b]">Every milestone has a story. Every success has a team behind it. Tonight, we celebrate the people, the effort and the moments that made 2026 ours.</p>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {milestones.map((m, i) => (
              <motion.article key={m.quarter} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i*.08 }} className="group grid overflow-hidden rounded-2xl bg-white shadow-sm sm:grid-cols-[.9fr_1.1fr]">
                <div className="min-h-56 overflow-hidden"><img src={m.image} alt="Team celebration" className="h-full w-full object-cover transition duration-700 group-hover:scale-105"/></div>
                <div className="flex flex-col justify-center p-7">
                  <p className="eyebrow text-[#a83f91]">{m.label}</p><h3 className="display-font mt-4 text-3xl">{m.title}</h3><p className="mt-3 text-xs leading-6 text-[#707771]">{m.copy}</p>
                </div>
              </motion.article>
            ))}
          </div>
          <p className="mt-5 text-[10px] text-[#8a918b]">Photo and milestone placeholders: replace with verified UIL 2026 highlights before publishing.</p>
        </div>
      </section>

      <section className="section-pad overflow-hidden bg-[#0f4f26] text-white">
        <div className="section-shell grid items-center gap-14 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <p className="eyebrow text-[#c5e7cb]">A LITTLE SOMETHING FOR YOU</p>
            <h2 className="section-title mt-5">Your invitation.<br/><i className="font-normal text-[#c9a2c0]">Your night.</i></h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-white/65">Swipe through the details and get ready for an evening of style, laughter, music and good company.</p>
            <div className="mt-8 flex gap-3">
              <button onClick={() => setCard((card+2)%3)} className="rounded-full border border-white/30 p-3 hover:bg-white/10" aria-label="Previous card"><ArrowLeft size={17}/></button>
              <button onClick={() => setCard((card+1)%3)} className="rounded-full border border-white/30 p-3 hover:bg-white/10" aria-label="Next card"><ArrowRight size={17}/></button>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <AnimatePresence mode="wait">
              <motion.div key={card} drag="x" dragConstraints={{ left: 0, right: 0 }} onDragEnd={(_, info) => { if(info.offset.x < -60) setCard((card+1)%3); if(info.offset.x > 60) setCard((card+2)%3); }}
                initial={{ opacity: 0, x: 50, rotate: 4 }} animate={{ opacity: 1, x: 0, rotate: 0 }} exit={{ opacity: 0, x: -50, rotate: -4 }} transition={{ duration: .35 }}
                className="card-shadow relative min-h-[420px] cursor-grab overflow-hidden rounded-[28px] bg-[#f7f5ee] p-8 text-[#17241b] active:cursor-grabbing">
                <div className="absolute inset-0 opacity-[.07] denim-texture"/>
                <div className="relative flex h-full min-h-[355px] flex-col justify-between">
                  <div className="flex items-center justify-between"><span className="eyebrow text-[#0f4f26]">UNIQUE INSURANCE LTD.</span><span className="text-xs text-[#a83f91]">0{card+1} / 03</span></div>
                  <div><p className="eyebrow text-[#a83f91]">{cards[card].kicker}</p><h3 className="display-font mt-5 text-5xl leading-[.98]">{cards[card].title}</h3><p className="mt-5 max-w-xs text-sm leading-7 text-[#667068]">{cards[card].body}</p></div>
                  <div className="flex items-center justify-between border-t border-[#d8ddd5] pt-5"><span className="text-[9px] font-bold tracking-[.15em]">{cards[card].foot}</span><div className="rounded-full bg-[#0f4f26] p-3 text-white"><CardIcon index={card}/></div></div>
                </div>
              </motion.div>
            </AnimatePresence>
            <p className="mt-5 text-center text-[10px] tracking-[.16em] text-white/50">TAP THE ARROWS OR SWIPE THE CARD</p>
          </div>
        </div>
      </section>

      <section id="programme" className="section-pad bg-[#f5f2eb]">
        <div className="section-shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div><p className="eyebrow text-[#a83f91]">THE EVENING'S LINE-UP</p><h2 className="section-title mt-5">The programme.</h2></div>
            <p className="max-w-xs text-xs leading-6 text-[#707771]">A little ceremony, a lot of laughter, friendly competition and plenty of time on the dance floor.</p>
          </div>
          <div className="mt-12 grid gap-10 lg:grid-cols-[.65fr_1.35fr]">
            <div className="denim-texture relative flex min-h-64 flex-col justify-between overflow-hidden rounded-2xl p-8 text-white">
              <span className="eyebrow text-white/70">FRIDAY</span><div><p className="display-font text-7xl">18</p><p className="eyebrow mt-1">DECEMBER · 2026</p></div><p className="text-xs text-white/70">UIL HEAD OFFICE · FROM 4:30 PM</p>
            </div>
            <div className="divide-y divide-[#d9ded6] border-t border-[#d9ded6]">
              {programme.map(([time, title, note], i) => (
                <div key={i} className="grid grid-cols-[82px_1fr] gap-4 py-4 sm:grid-cols-[105px_1fr]">
                  <span className="pt-1 text-[10px] font-bold tracking-wider text-[#249e49]">{time || "COMING UP"}</span>
                  <div><p className="text-sm font-semibold">{title}</p>{note && <p className="mt-1 text-xs text-[#7b827c]">{note}</p>}</div>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-5 text-[10px] text-[#8a918b]">Programme order and timings are based on the details supplied; only confirmed times are displayed.</p>
        </div>
      </section>

      <section id="dress-code" className="section-pad bg-white">
        <div className="section-shell grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-[#a83f91]">COME AS YOU ARE. JUST ADD DENIM.</p>
            <h2 className="section-title mt-5">White on<br/><i className="font-normal text-[#249e49]">denim.</i></h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-[#707771]">Dress down, show up stylish and own the night in your best denim and white accents. Make it yours—smart, relaxed and full of personality.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-full bg-[#173e5d] px-4 py-2 text-[10px] font-bold tracking-wider text-white">DENIM</span>
              <span className="rounded-full border border-[#d9ded6] bg-white px-4 py-2 text-[10px] font-bold tracking-wider">WHITE</span>
              <span className="rounded-full bg-[#a83f91] px-4 py-2 text-[10px] font-bold tracking-wider text-white">A TOUCH OF VIOLET</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="aspect-[4/5] overflow-hidden rounded-2xl"><img className="h-full w-full object-cover" src="https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=800&q=85" alt="Denim outfit inspiration"/></div>
            <div className="mt-10 aspect-[4/5] overflow-hidden rounded-2xl"><img className="h-full w-full object-cover" src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=85" alt="Fashion inspiration"/></div>
          </div>
        </div>
      </section>

      <section id="song-request" className="section-pad bg-[#f5f2eb]">
        <div className="section-shell grid gap-12 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <p className="eyebrow text-[#a83f91]">YOU CONTROL THE VIBE</p>
            <h2 className="section-title mt-5">Take over<br/><i className="font-normal text-[#249e49]">the playlist.</i></h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-[#707771]">What song gets you moving? Send your request to the DJ and help build the soundtrack for Denim Night.</p>
            <div className="mt-9 flex items-center gap-3 text-sm"><span className="rounded-full bg-[#0f4f26] p-3 text-white"><Headphones size={18}/></span><span><strong>One song. One good memory.</strong><br/><span className="text-xs text-[#7b827c]">Make your request below.</span></span></div>
          </div>
          <form onSubmit={submitSong} className="rounded-3xl bg-white p-6 shadow-sm sm:p-9">
            <h3 className="display-font text-3xl">Make a song request</h3>
            <p className="mt-2 text-xs leading-6 text-[#7b827c]">Fields marked with * are required.</p>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <label className="text-xs font-semibold">Your name *<input required maxLength={100} className="field mt-2" value={form.name} onChange={e=>update("name",e.target.value)} placeholder="Full name"/></label>
              <label className="text-xs font-semibold">Department / Branch<input maxLength={120} className="field mt-2" value={form.department} onChange={e=>update("department",e.target.value)} placeholder="e.g. Claims / Head Office"/></label>
              <label className="text-xs font-semibold sm:col-span-2">Song title *<input required maxLength={150} className="field mt-2" value={form.songTitle} onChange={e=>update("songTitle",e.target.value)} placeholder="Name of the song"/></label>
              <label className="text-xs font-semibold sm:col-span-2">Artist<input maxLength={120} className="field mt-2" value={form.artist} onChange={e=>update("artist",e.target.value)} placeholder="Artist or group"/></label>
              <label className="text-xs font-semibold sm:col-span-2">Dedication or message (optional)<textarea maxLength={500} rows={3} className="field mt-2 resize-y" value={form.dedication} onChange={e=>update("dedication",e.target.value)} placeholder="Who is this song for? Add a short message..."/></label>
            </div>
            {message && <p role="status" className={`mt-5 rounded-xl p-3 text-xs ${success ? "bg-green-50 text-green-800" : "bg-rose-50 text-rose-700"}`}>{message}</p>}
            <button disabled={sending} className="dn-button mt-6 w-full disabled:cursor-not-allowed disabled:opacity-60" type="submit">{sending ? "Sending request..." : "Send my song request"} <ArrowRight size={15}/></button>
            <p className="mt-4 text-center text-[10px] leading-5 text-[#8a918b]">Your request will be shared privately with the event organisers and DJ.</p>
          </form>
        </div>
      </section>

      <section id="moments" className="section-pad bg-[#0f4f26] text-white">
        <div className="section-shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div><p className="eyebrow text-[#c9a2c0]">THE PEOPLE. THE ENERGY. THE MEMORIES.</p><h2 className="section-title mt-5">Moments worth<br/><i className="font-normal">keeping.</i></h2></div>
            <p className="max-w-xs text-xs leading-6 text-white/60">A place for the snapshots that tell our story. The event album will grow with the night's memories.</p>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
              "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=700&q=85",
              "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=700&q=85",
              "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=700&q=85",
              "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=700&q=85"
            ].map((src,i)=><div key={src} className={`overflow-hidden rounded-xl ${i===1?"aspect-[3/4] md:mt-12":"aspect-square"}`}><img src={src} alt="Celebration gallery placeholder" className="h-full w-full object-cover transition duration-700 hover:scale-105"/></div>)}
          </div>
          <p className="mt-5 text-[10px] text-white/45">These are sample images. Replace them with approved UIL event photographs.</p>
        </div>
      </section>

      <section className="bg-[#f5f2eb] py-20 text-center">
        <div className="section-shell">
          <p className="eyebrow text-[#a83f91]">18 · 12 · 26</p>
          <h2 className="display-font mt-5 text-5xl sm:text-7xl">See you on the<br/><i className="font-normal text-[#249e49]">dance floor.</i></h2>
          <p className="mt-6 text-xs tracking-wider text-[#707771]">DENIM NIGHT 2026 · UNIQUE INSURANCE LTD.</p>
        </div>
      </section>

      <footer className="bg-[#101b14] px-6 py-10 text-center text-white">
        <p className="eyebrow text-white/60">UNIQUE INSURANCE LTD.</p>
        <p className="display-font mt-3 text-3xl">Denim Night 2026</p>
        <p className="mt-3 text-xs text-white/50">Celebrating success in one night. Be you and own the night.</p>
        <p className="mt-8 text-[9px] tracking-widest text-white/35">…WHERE YOUR NEEDS COME FIRST</p>
      </footer>

      <nav className="nav-glass fixed bottom-3 left-1/2 z-50 flex w-[min(620px,calc(100%-24px))] -translate-x-1/2 items-center justify-around rounded-full px-2 py-3">
        {nav.map(item => { const Icon = item.icon; return <a key={item.id} href={`#${item.id}`} onClick={()=>setActive(item.id)} className={`nav-item ${active===item.id?"active":""}`}><Icon size={18}/><span>{item.label}</span></a>; })}
      </nav>
    </main>
  );
}

function CardIcon({index}:{index:number}) {
  const Icon = [Ticket, Shirt, Sparkles][index] || Sparkles;
  return <Icon size={18}/>;
}
