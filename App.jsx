import { useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles, Environment } from "@react-three/drei";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, MoveUpRight, Instagram, Linkedin, Dribbble } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  { no: "01", title: "NOVA RESIDENCE", type: "Architecture · Visual direction", year: "2026", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85" },
  { no: "02", title: "FORM / LIVING", type: "Interior · Art direction", year: "2025", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85" },
  { no: "03", title: "THE GREEN HOUSE", type: "Digital experience · 3D", year: "2025", image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85" }
];

function FloatingShape() {
  const mesh = useRef();
  useFrame((state, delta) => {
    if (!mesh.current) return;
    mesh.current.rotation.x += delta * 0.12;
    mesh.current.rotation.y += delta * 0.2;
    mesh.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.12;
  });
  return (
    <Float speed={1.1} rotationIntensity={0.35} floatIntensity={0.5}>
      <mesh ref={mesh} scale={1.15}>
        <torusKnotGeometry args={[0.8, 0.22, 180, 28, 2, 5]} />
        <MeshDistortMaterial color="#39C96A" metalness={0.72} roughness={0.2} distort={0.2} speed={1.4} />
      </mesh>
    </Float>
  );
}

function ThreeAccent() {
  return <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }} dpr={[1, 1.5]}>
    <ambientLight intensity={0.7} />
    <pointLight position={[3, 3, 4]} intensity={2.4} color="#39C96A" />
    <pointLight position={[-3, -2, 2]} intensity={1.2} color="#A31C1B" />
    <FloatingShape />
    <Sparkles count={65} scale={5} size={2} speed={0.25} color="#b9ffcb" />
    <Environment preset="city" />
  </Canvas>;
}

function Header() {
  return <header className="header">
    <a className="logo" href="#home"><span>A</span>—FORM<sup>®</sup></a>
    <nav><a href="#home">HOME</a><a href="#about">ABOUT</a><a href="#work">PROJECTS</a><a href="#services">SERVICES</a><a href="#contact">CONTACT</a></nav>
    <a className="talk-link" href="#contact">LET'S TALK <ArrowUpRight size={15}/></a>
  </header>;
}

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    let raf;
    const loop = (time) => { lenis.raf(time); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    lenis.on("scroll", ScrollTrigger.update);
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".reveal").forEach((el) => gsap.fromTo(el,
        { y: 38, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" } }
      ));
    });
    return () => { ctx.revert(); cancelAnimationFrame(raf); lenis.destroy(); };
  }, []);

  return <>
    <Header />
    <main>
      <section className="hero" id="home">
        <div className="hero-photo" />
        <div className="hero-vignette" />
        <div className="hero-copy">
          <p className="eyebrow"><i/> CREATIVE DESIGNER / PORTFOLIO 2026</p>
          <h1>BUILT<br/><em>DIFFERENTLY</em><b>.</b></h1>
          <p className="hero-description">Designer&nbsp; | &nbsp;5+ Years Experience<br/>Turning ideas into stunning visuals.</p>
          <a className="outline-button" href="#work">EXPLORE MY WORK <ArrowUpRight size={16}/></a>
        </div>
        <div className="hero-counter">01<br/><span>03</span><i/></div>
        <div className="scroll-note"><ArrowDown size={14}/> SCROLL TO EXPLORE</div>
      </section>

      <section className="about" id="about">
        <div className="portrait">
          <div className="portrait-frame"/>
          <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=85" alt="Designer portrait placeholder"/>
          <span className="vertical-label">ABOUT ME</span>
        </div>
        <div className="about-copy reveal">
          <p className="section-label">01 / ABOUT ME</p>
          <h2>I'm a <span>Designer</span><br/>with <b>5+ Years</b> of Experience</h2>
          <p>I create meaningful and visually striking designs that help brands grow, connect and inspire. I combine creative thinking, thoughtful details and modern digital craft.</p>
          <a className="text-link" href="#contact">KNOW MORE <ArrowUpRight size={15}/></a>
        </div>
        <div className="skill-grid">
          {["Ps|Photoshop","Ai|Illustrator","Ae|After Effects","Fg|Figma","3D|3D Design","Bl|Blender"].map((s) => {
            const [symbol, label] = s.split("|");
            return <div className="skill" key={label}><strong>{symbol}</strong><small>{label}</small></div>;
          })}
        </div>
      </section>

      <section className="work section-pad" id="work">
        <div className="section-top"><span>02 / SELECTED PROJECTS</span><a href="#contact">VIEW ALL PROJECTS <ArrowUpRight size={14}/></a></div>
        <div className="work-heading reveal"><h2>Featured <span>Works</span></h2><p>Selected ideas, made real.<br/>A few projects I’m proud of.</p></div>
        <div className="project-grid">
          {projects.map((p, i) => <motion.a href="#contact" className="project" key={p.no}
            initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: .7, delay: i * .1 }}>
            <div className="project-image"><img src={p.image} alt={p.title}/><span>{p.no}</span><b><ArrowUpRight/></b></div>
            <div className="project-info"><div><h3>{p.title}</h3><p>{p.type}</p></div><small>{p.year}</small></div>
          </motion.a>)}
        </div>
      </section>

      <section className="services section-pad" id="services">
        <div className="section-top"><span>03 / WHAT I DO</span><span>CREATIVE SERVICES</span></div>
        <div className="services-layout">
          <div className="service-title reveal"><p className="section-label">IDEAS INTO EXPERIENCE</p><h2>DESIGN<br/>WITH <span>IMPACT.</span></h2><div className="three-wrap"><ThreeAccent/></div></div>
          <div className="service-list">
            {[
              ["01","Brand Identity","Visual systems, logo design and brand guidelines."],
              ["02","UI / UX Design","Digital products, web interfaces and user journeys."],
              ["03","3D & Motion Design","Immersive 3D visuals, animation and storytelling."],
              ["04","Creative Direction","Concept development, campaigns and art direction."]
            ].map(([n,t,d]) => <div className="service-row" key={n}><small>{n}</small><div><h3>{t}</h3><p>{d}</p></div><ArrowUpRight/></div>)}
          </div>
        </div>
      </section>

      <section className="contact section-pad" id="contact">
        <p className="section-label">04 / CONTACT</p>
        <p className="contact-kicker">HAVE A PROJECT IN MIND?</p>
        <h2>LET'S CREATE<br/><span>SOMETHING GREAT.</span></h2>
        <a className="contact-email" href="mailto:hello@yourportfolio.com">hello@yourportfolio.com <ArrowUpRight/></a>
        <div className="contact-bottom"><span>AVAILABLE FOR SELECT PROJECTS</span><div><a href="#contact"><Instagram/></a><a href="#contact"><Linkedin/></a><a href="#contact"><Dribbble/></a></div></div>
      </section>
    </main>
    <footer><a className="logo" href="#home"><span>A</span>—FORM<sup>®</sup></a><small>DESIGNED WITH INTENT © 2026</small><a href="#home">BACK TO TOP ↑</a></footer>
  </>;
}
