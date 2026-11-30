import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  ArrowUpRight, ArrowRight, Download, Menu, X, Linkedin, Github,
  Instagram, Mail, MapPin, Phone, Code2, Layers, ShoppingBag,
  Monitor, Palette, ExternalLink, MoveUpRight, Sparkles, BriefcaseBusiness,
  GraduationCap, Globe2, MousePointer2, ChevronDown
} from 'lucide-react';
import heroImage from './assets/krishna-hero.png';

const experiences = [
  { date: 'AUG 2025 — PRESENT', role: 'Frontend Developer', company: 'Music & More Distribution Company Pvt. Ltd.', bullets: [
    'Develop and maintain responsive interfaces using React.js, JavaScript, HTML5, CSS3, Bootstrap and PHP.',
    'Build e-commerce product pages, reusable components and responsive experiences across devices.',
    'Translate Figma and Photoshop designs into production-ready pages and support deployment through cPanel.'
  ]},
  { date: 'OCT 2023 — APR 2025', role: 'Frontend Developer', company: 'Web Smile India Company', bullets: [
    'Developed responsive websites using HTML, CSS, JavaScript, Bootstrap, React.js and PHP.',
    'Customized WordPress, Webflow and Wix websites to meet client requirements.',
    'Handled website updates, hosting and deployment while improving cross-device usability.'
  ]},
  { date: 'JUL 2023 — SEP 2023', role: 'Web Development Intern', company: 'Maxtra Technologies', bullets: [
    'Supported frontend development using HTML, CSS and JavaScript.',
    'Assisted with responsive pages, website updates, maintenance and client web projects.'
  ]}
];

const projects = [
  { id:'01', name:'OnStage India', type:'E-commerce', tags:['React.js','JavaScript','CSS3','Bootstrap'], url:'https://www.onstageindia.in/', tone:'guitar', summary:'Musical instruments e-commerce website with responsive product displays, categories, filters, cart and wishlist interfaces.' },
  { id:'02', name:'AVRO Furniture', type:'Corporate website', tags:['HTML','CSS','JavaScript','Responsive UI'], url:'https://www.avrofurniture.com/', tone:'furniture', summary:'Corporate and product website presenting furniture collections and business information.' },
  { id:'03', name:'Surplus & Prime', type:'Business website', tags:['WordPress','UI implementation','Responsive'], url:'https://www.surplusandprime.com/', tone:'business', summary:'Business website focused on service presentation, clear content hierarchy and responsive layouts.' },
  { id:'04', name:'MOBATIME', type:'Product solutions', tags:['Web development','Responsive UI'], url:'https://www.mobatime.com/', tone:'time', summary:'Corporate product-solutions website with structured information and responsive page layouts.' },
  { id:'05', name:'Nooob', type:'Business website', tags:['Frontend','Responsive UI'], url:'https://www.nooob.in/', tone:'creative', summary:'Business web project with a focus on accessible content and clear interface structure.' },
  { id:'06', name:'IGL Online', type:'Business website', tags:['Frontend','Website development'], url:'https://www.iglonline.net/', tone:'digital', summary:'Business web project with responsive page layouts and content presentation.' }
];

const skills = [
  { icon:<Code2/>, title:'Frontend development', list:['React.js','JavaScript','HTML5','CSS3','Bootstrap','Responsive design'] },
  { icon:<Layers/>, title:'Web & CMS platforms', list:['WordPress','Webflow','Wix','PHP'] },
  { icon:<Palette/>, title:'Design implementation', list:['Figma','Adobe Photoshop','Canva','UI/UX implementation'] },
  { icon:<Monitor/>, title:'Delivery & maintenance', list:['cPanel','Deployment','API integration','Cross-browser testing'] }
];

const social = [
  {icon:<Linkedin/>, label:'LinkedIn', href:'https://www.linkedin.com/'},
  {icon:<Github/>, label:'GitHub', href:'https://github.com/'},
  {icon:<Instagram/>, label:'Instagram', href:'https://www.instagram.com/'},
  {icon:<Mail/>, label:'Email', href:'mailto:gopalsaraswat9675@gmail.com'}
];

function Reveal({children, delay=0, className=''}) {
  return <motion.div className={className} initial={{opacity:0,y:26}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.14}} transition={{duration:.65,delay,ease:[.2,.75,.25,1]}}>{children}</motion.div>;
}

function TiltCard({children, className='', intensity=7}) {
  const [rotation,setRotation] = useState({x:0,y:0});
  const ref = useRef(null);
  const move = (e) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX-r.left)/r.width;
    const y = (e.clientY-r.top)/r.height;
    setRotation({x:(.5-y)*intensity,y:(x-.5)*intensity});
  };
  return <motion.div ref={ref} className={className} onMouseMove={move} onMouseLeave={()=>setRotation({x:0,y:0})}
    animate={{rotateX:rotation.x,rotateY:rotation.y}} transition={{type:'spring',stiffness:180,damping:18}} style={{transformStyle:'preserve-3d'}}>{children}</motion.div>;
}

function Header() {
  const [open,setOpen] = useState(false);
  const links = [['About','about'],['Experience','experience'],['Skills','skills'],['Projects','projects'],['Contact','contact']];
  return <header className="header">
    <a href="#home" className="brand"><span className="brand-mark">KG</span><span><b>Krishna Gopal Sharma</b><small>Frontend Developer</small></span></a>
    <button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button>
    <nav className={open?'nav nav-open':'nav'}>{links.map(([label,id])=><a key={id} href={'#'+id} onClick={()=>setOpen(false)}>{label}</a>)}<a className="nav-resume" href="/Krishna-Gopal-Sharma-Resume.pdf" download><Download size={15}/> Download CV</a></nav>
  </header>;
}

function SocialLinks(){return <div className="socials">{social.map(s=><a key={s.label} href={s.href} aria-label={s.label} target={s.label==='Email'?undefined:'_blank'} rel="noreferrer">{s.icon}</a>)}</div>}

function ProjectVisual({project}) {
  return <div className={'project-visual '+project.tone}>
    <div className="browser-bar"><span/><span/><span/><i>{project.name.toLowerCase().replaceAll(' ','')}.com</i></div>
    <div className="preview-content">
      <span className="preview-eyebrow">{project.type.toUpperCase()}</span>
      <strong>{project.name}</strong>
      <div className="preview-lines"><i/><i/><i/></div>
      <div className="preview-shapes"><span/><span/><span/></div>
    </div>
    <span className="preview-caption">PROJECT PREVIEW</span>
  </div>;
}

export default function App() {
  const [filter,setFilter] = useState('All');
  const [activeExperience,setActiveExperience] = useState(0);
  const [menuOpen,setMenuOpen] = useState(false);
  const heroRef = useRef(null);
  const {scrollYProgress} = useScroll();
  const scaleX = useSpring(scrollYProgress,{stiffness:100,damping:25,restDelta:.001});
  const filtered = projects.filter(p=>filter==='All'||p.type===filter);
  const filters = ['All','E-commerce','Corporate website','Business website','Product solutions'];

  return <>
    <motion.div className="scroll-progress" style={{scaleX}}/>
    <Header/>
    <main>
      <section className="hero" id="home" ref={heroRef}>
        <div className="hero-grid"/>
        <div className="hero-copy">
          <motion.div className="eyebrow" initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} transition={{delay:.15}}> <span/> HELLO, I'M KRISHNA GOPAL SHARMA</motion.div>
          <motion.h1 initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{duration:.75,delay:.25}}>Building thoughtful<br/><em>digital experiences.</em></motion.h1>
          <motion.h2 initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.5}}>Frontend Developer <b>|</b> <span>React.js Developer</span></motion.h2>
          <motion.p initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.6}}>I build modern, responsive and user-friendly web experiences with a passion for clean code, creative design and seamless functionality.</motion.p>
          <motion.div className="hero-actions" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.7}}>
            <a className="btn btn-primary" href="#projects">View My Work <ArrowRight size={16}/></a>
            <a className="btn btn-outline" href="#contact">Contact Me <ArrowUpRight size={16}/></a>
            <a className="btn btn-quiet" href="/Krishna-Gopal-Sharma-Resume.pdf" download><Download size={15}/> Download Resume</a>
          </motion.div>
          <motion.div className="hero-social" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.85}}><SocialLinks/><span><i/> India <b>·</b> Available for opportunities</span></motion.div>
        </div>
        <div className="hero-art">
          <motion.div className="portrait-backdrop" initial={{scale:.8,opacity:0,rotate:-7}} animate={{scale:1,opacity:1,rotate:0}} transition={{duration:1,delay:.2}}/>
          <motion.div className="portrait-wrap" initial={{opacity:0,y:40}} animate={{opacity:1,y:0}} transition={{duration:.8,delay:.35}}>
            <img src={heroImage} alt="Krishna Gopal Sharma"/>
          </motion.div>
          <motion.div className="floating-chip chip-role" animate={{y:[0,-8,0]}} transition={{duration:4,repeat:Infinity,ease:'easeInOut'}}><Code2/><span><b>React.js</b><small>Developer</small></span><i/></motion.div>
          <motion.div className="floating-chip chip-years" animate={{y:[0,8,0]}} transition={{duration:4.5,repeat:Infinity,ease:'easeInOut'}}><strong>3+</strong><span><b>Years of</b><small>Experience</small></span></motion.div>
          <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
          <span className="hero-dots">••••<br/>••••<br/>••••</span>
        </div>
        <a className="scroll-cue" href="#about">SCROLL TO EXPLORE <ChevronDown size={15}/></a>
      </section>

      <section className="stats-strip">
        <div><Code2/><strong>3+</strong><span>Years Experience</span></div>
        <div><Layers/><strong>25+</strong><span>Selected Projects</span></div>
        <div><BriefcaseBusiness/><strong>3</strong><span>Work Experiences</span></div>
        <div><Globe2/><strong>100%</strong><span>Responsive Mindset</span></div>
      </section>

      <section className="about-section section" id="about">
        <Reveal><div className="section-kicker">01 <span>ABOUT ME</span><i/></div></Reveal>
        <div className="about-grid">
          <Reveal className="about-copy"><h2>A passionate<br/><em>Frontend Developer.</em></h2><p>I'm Krishna Gopal Sharma, a frontend developer with 3+ years of web development experience, including an internship. I enjoy turning design concepts into clean, responsive and user-friendly digital experiences.</p><p>My work spans React interfaces, e-commerce experiences and CMS-based business websites — with a focus on reusable components and consistent UI.</p><a className="text-link" href="/Krishna-Gopal-Sharma-Resume.pdf" download>Download my resume <MoveUpRight size={15}/></a></Reveal>
          <Reveal className="about-facts" delay={.1}>
            <div className="fact"><MapPin/><span><small>LOCATION</small><b>India</b></span></div>
            <div className="fact"><GraduationCap/><span><small>EDUCATION</small><b>BCA · 2022</b></span></div>
            <div className="fact"><BriefcaseBusiness/><span><small>EXPERIENCE</small><b>3+ Years</b></span></div>
            <div className="fact"><MousePointer2/><span><small>FOCUS</small><b>React & Responsive UI</b></span></div>
          </Reveal>
          <Reveal className="about-highlight" delay={.2}><div className="highlight-icon"><Sparkles/></div><h3>Design-minded<br/>development.</h3><p>From pixel-aware implementation to reusable components, I care about the details that make digital products feel intuitive.</p><span>THOUGHTFUL BY DESIGN</span></Reveal>
        </div>
      </section>

      <section className="skills-section section" id="skills">
        <Reveal><div className="section-kicker">02 <span>TECHNICAL SKILLS</span><i/></div></Reveal>
        <div className="section-heading"><Reveal><h2>The right tools<br/><em>for the right build.</em></h2></Reveal><Reveal><p>A practical toolkit for creating, refining and maintaining modern web experiences.</p></Reveal></div>
        <div className="skills-grid">{skills.map((s,i)=><Reveal key={s.title} delay={i*.07}><TiltCard className="skill-card"><div className="skill-card-top"><span>{s.icon}</span><small>0{i+1}</small></div><h3>{s.title}</h3><div className="skill-tags">{s.list.map(item=><span key={item}>{item}</span>)}</div><div className="skill-card-glow"/></TiltCard></Reveal>)}</div>
      </section>

      <section className="experience-section section" id="experience">
        <Reveal><div className="section-kicker">03 <span>EXPERIENCE</span><i/></div></Reveal>
        <div className="section-heading"><Reveal><h2>Experience that<br/><em>shapes the work.</em></h2></Reveal><Reveal><p>Learning, building and improving through hands-on work across web development and digital experiences.</p></Reveal></div>
        <div className="experience-layout">
          <div className="experience-tabs">{experiences.map((e,i)=><button key={e.company} className={activeExperience===i?'active':''} onClick={()=>setActiveExperience(i)}><span>0{i+1}</span><span><b>{e.company}</b><small>{e.date}</small></span><ArrowUpRight/></button>)}</div>
          <motion.div className="experience-detail" key={activeExperience} initial={{opacity:0,x:18}} animate={{opacity:1,x:0}} transition={{duration:.35}}>
            <div className="detail-top"><span>{experiences[activeExperience].date}</span><span>0{activeExperience+1} / 03</span></div>
            <h3>{experiences[activeExperience].role}</h3><h4>{experiences[activeExperience].company}</h4>
            <ul>{experiences[activeExperience].bullets.map(b=><li key={b}>{b}</li>)}</ul>
            <div className="detail-watermark">KG</div>
          </motion.div>
        </div>
      </section>

      <section className="projects-section section" id="projects">
        <Reveal><div className="section-kicker">04 <span>SELECTED PROJECTS</span><i/></div></Reveal>
        <div className="section-heading"><Reveal><h2>Selected work.<br/><em>Built for the real world.</em></h2></Reveal><Reveal><p>A selection of live websites and project work from e-commerce, corporate and business web experiences.</p></Reveal></div>
        <div className="project-filters">{filters.map(f=><button key={f} onClick={()=>setFilter(f)} className={filter===f?'selected':''}>{f}</button>)}</div>
        <div className="projects-grid">{filtered.map((p,i)=><Reveal key={p.id} delay={(i%3)*.07}><TiltCard className="project-card" intensity={5}>
          <a href={p.url} target="_blank" rel="noreferrer" className="project-link" aria-label={'Open '+p.name}>
            <ProjectVisual project={p}/>
            <div className="project-info"><div><span className="project-number">{p.id} / {p.type}</span><h3>{p.name}</h3></div><span className="project-arrow"><ArrowUpRight/></span></div>
            <p>{p.summary}</p><div className="project-tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div>
          </a>
        </TiltCard></Reveal>)}</div>
        <p className="project-note">Project previews are editable visual placeholders. Open each project to view the live website.</p>
      </section>

      <section className="education-section section">
        <Reveal><div className="section-kicker">05 <span>EDUCATION</span><i/></div></Reveal>
        <div className="education-grid"><Reveal><h2>Grounded in learning.<br/><em>Driven by curiosity.</em></h2></Reveal><div className="education-list">
          <Reveal><article><span>2022</span><div><b>Bachelor of Computer Applications (BCA)</b><small>Maharaja Agrasen Himalayan Garhwal University</small></div></article></Reveal>
          <Reveal><article><span>2018</span><div><b>Class XII · UP Board</b><small>Gandhi Inter College Chandaus, Aligarh</small></div></article></Reveal>
          <Reveal><article><span>2016</span><div><b>Class X · UP Board</b><small>Gandhi Inter College Chandaus, Aligarh</small></div></article></Reveal>
        </div></div>
      </section>

      <section className="contact-section section" id="contact">
        <Reveal><div className="contact-panel">
          <div className="contact-decoration"><span/><span/><span/></div>
          <div className="contact-copy"><span className="contact-eyebrow">HAVE A PROJECT IN MIND?</span><h2>Let’s build something<br/><em>meaningful together.</em></h2><p>Have an opportunity, an idea or a project to discuss? I’d love to hear from you.</p><a href="mailto:gopalsaraswat9675@gmail.com" className="contact-button">Get in touch <ArrowUpRight/></a></div>
          <div className="contact-details"><div><Mail/><span><small>EMAIL</small><a href="mailto:gopalsaraswat9675@gmail.com">gopalsaraswat9675@gmail.com</a></span></div><div><Phone/><span><small>PHONE</small><a href="tel:+919045452420">+91 9045452420</a></span></div><div><MapPin/><span><small>LOCATION</small><b>India</b></span></div><SocialLinks/></div>
        </div></Reveal>
      </section>
    </main>
    <footer className="footer"><a href="#home" className="brand"><span className="brand-mark">KG</span><span><b>Krishna Gopal Sharma</b><small>Frontend Developer</small></span></a><span>© {new Date().getFullYear()} KRISHNA GOPAL SHARMA</span><a href="#home">BACK TO TOP ↑</a></footer>
  </>;
}