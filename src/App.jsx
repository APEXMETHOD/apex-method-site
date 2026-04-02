import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Mountain,
  ChevronRight,
  Shield,
  Flame,
  Compass,
  Users,
  ArrowRight,
  CheckCircle2,
  Target,
  Phone,
  Mail,
  TimerReset,
  Brain,
  Activity,
  Trophy,
  Quote,
  CalendarDays,
  PlayCircle,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

function Section({ id, eyebrow, title, subtitle, children }) {
  return (
    <section id={id} className="section">
      <div className="container">
        {(eyebrow || title || subtitle) && (
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="section-head"
          >
            {eyebrow && <div className="eyebrow">{eyebrow}</div>}
            {title && <h2>{title}</h2>}
            {subtitle && <p className="section-subtitle">{subtitle}</p>}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}

function Button({ children, href = "#apply", variant = "primary" }) {
  return (
    <a href={href} className={`btn btn-${variant}`}>
      {children}
    </a>
  );
}

function Card({ className = "", children }) {
  return <div className={`card ${className}`.trim()}>{children}</div>;
}

function Stat({ value, label }) {
  return (
    <Card>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </Card>
  );
}

function BenefitCard({ icon: Icon, title, text }) {
  return (
    <Card className="benefit-card">
      <div className="icon-pill">
        <Icon size={24} />
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
    </Card>
  );
}

function ProcessCard({ day, title, text }) {
  return (
    <Card className="process-card">
      <div className="mini-eyebrow">{day}</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </Card>
  );
}

function TestimonialCard({ quote, name, role }) {
  return (
    <Card className="testimonial-card">
      <Quote className="quote-icon" size={28} />
      <p className="testimonial-quote">“{quote}”</p>
      <div className="testimonial-name">{name}</div>
      <div className="testimonial-role">{role}</div>
    </Card>
  );
}

function PricingCard({ title, price, fit, features, featured = false }) {
  return (
    <Card className={`pricing-card ${featured ? "pricing-featured" : ""}`}>
      {featured && <div className="feature-badge">Most Requested</div>}
      <div className="pricing-title">{title}</div>
      <div className="pricing-price">{price}</div>
      <p className="pricing-fit">{fit}</p>
      <div className="pricing-features">
        {features.map((feature) => (
          <div key={feature} className="feature-row">
            <CheckCircle2 size={16} />
            <span>{feature}</span>
          </div>
        ))}
      </div>
      <Button href="#apply">Apply Now</Button>
    </Card>
  );
}

export default function App() {
  const [roi, setRoi] = useState({
    teamSize: 10,
    revenuePerLeader: 1000000,
    gap: 15,
  });

  const annualLoss = useMemo(() => {
    return roi.teamSize * roi.revenuePerLeader * (roi.gap / 100);
  }, [roi]);

  const fmt = (n) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(n);

  return (
    <div className="site-shell">
      <header className="topbar">
        <div className="container topbar-inner">
          <a href="#top" className="brand">
            <div className="brand-mark">
              <Mountain size={18} />
            </div>
            <div>
              <div className="brand-title">APEX METHOD</div>
              <div className="brand-subtitle">EARN YOUR EDGE</div>
            </div>
          </a>

          <nav className="nav desktop-only">
            <a href="#why">Why Apex</a>
            <a href="#experience">Experience</a>
            <a href="#roi">ROI</a>
            <a href="#pricing">Investment</a>
            <a href="#apply">Apply</a>
          </nav>

          <Button href="#apply">Book a Discovery Call</Button>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-glow hero-glow-1" />
          <div className="hero-glow hero-glow-2" />
          <div className="grid-overlay" />
          <div className="container hero-grid">
            <motion.div initial="hidden" animate="show" variants={fadeUp} className="hero-copy">
              <div className="eyebrow">Leadership Under Pressure</div>
              <h1>
                Leadership isn&apos;t built in comfort.{" "}
                <span>It&apos;s proven under pressure.</span>
              </h1>
              <p className="hero-text">
                Apex Expeditions are immersive, high-performance experiences designed
                to expand leadership capacity so executives, sales teams, and
                entrepreneurs perform when it matters most.
              </p>
              <div className="hero-actions">
                <Button href="#apply">
                  Apply for an Expedition <ArrowRight size={16} />
                </Button>
                <Button href="#founder-video" variant="secondary">
                  Watch Founder Video
                </Button>
              </div>
              <div className="hero-points">
                <div><Shield size={16} /> Selective acceptance</div>
                <div><Users size={16} /> Executive & team cohorts</div>
                <div><CalendarDays size={16} /> Custom formats available</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="hero-card-wrap"
            >
              <Card className="hero-card">
                <div className="hero-card-bg">
                  <div className="hero-mountain-watermark">
                    <Mountain size={220} strokeWidth={1.15} />
                  </div>
                  <div className="hero-card-panel">
                    <div className="hero-card-topline">
                      <span>Apex Method</span>
                      <span>Proving Ground</span>
                    </div>
                    <div className="hero-card-title">Capacity &gt; Knowledge</div>
                    <p>
                      No slides. No fluff. No hiding. Just pressure, reflection,
                      and the truth about how leaders respond when it counts.
                    </p>
                    <div className="mini-grid">
                      <div className="mini-panel">
                        <div className="mini-label">Format</div>
                        <div className="mini-value">3-Day Expedition</div>
                      </div>
                      <div className="mini-panel">
                        <div className="mini-label">Investment</div>
                        <div className="mini-value">$25K–$80K</div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </section>

        <Section
          id="trust"
          eyebrow="Why leaders buy"
          title="Apex solves the problem most leadership development ignores."
          subtitle="Your team probably does not have a knowledge issue. They have an execution issue under pressure. Apex exposes that gap and expands the capacity required to lead through it."
        >
          <div className="grid grid-4">
            <Stat value="3 Days" label="Immersive pressure-based experience" />
            <Stat value="$25K–$80K" label="Corporate engagements based on scope" />
            <Stat value="Small Cohorts" label="High-touch, high-impact delivery" />
            <Stat value="Real Transfer" label="Built for business application, not inspiration" />
          </div>
        </Section>

        <Section
          id="why"
          eyebrow="The difference"
          title="Most retreats create a moment. Apex creates a shift in operating system."
          subtitle="Leadership is revealed when the body is taxed, the mind is foggy, the path is uncertain, and the clock is still ticking. That is where clarity, composure, accountability, and resilience are forged."
        >
          <div className="grid grid-4">
            <BenefitCard
              icon={Flame}
              title="Pressure as a teacher"
              text="We replace passive learning with controlled adversity that reveals how people actually lead when comfort disappears."
            />
            <BenefitCard
              icon={Brain}
              title="Capacity expansion"
              text="Participants strengthen their response under fatigue, uncertainty, stress, and real-time decision load."
            />
            <BenefitCard
              icon={Users}
              title="Team truth"
              text="Apex makes hidden team dynamics visible: trust gaps, avoidance, leadership drift, and accountability breakdowns."
            />
            <BenefitCard
              icon={Trophy}
              title="Business transfer"
              text="Every challenge is translated into practical leadership application for sales, operations, growth, and culture."
            />
          </div>
        </Section>

        <Section
          id="problem"
          eyebrow="The business case"
          title="The cost of underperformance under pressure is bigger than most companies admit."
          subtitle="Burnout, stalled execution, weak accountability, poor decisions, and leader inconsistency quietly erode revenue, retention, and team trust. Apex addresses the root, not the symptom."
        >
          <div className="grid grid-2">
            <Card className="tone-red">
              <div className="icon-pill red-pill">
                <Target size={24} />
              </div>
              <h3>What leaders feel now</h3>
              <div className="stack">
                <p>• High performers carrying too much while others hide in ambiguity</p>
                <p>• Teams that talk a strong game but fragment when pressure rises</p>
                <p>• Leadership development that sounds good but fails in the field</p>
                <p>• A culture that confuses activity with true capacity</p>
              </div>
            </Card>
            <Card className="tone-gold">
              <div className="icon-pill">
                <Compass size={24} />
              </div>
              <h3>What Apex changes</h3>
              <div className="stack">
                <p>• Better decisions under stress</p>
                <p>• Stronger accountability and ownership</p>
                <p>• Sharper communication and trust inside the team</p>
                <p>• Leaders who respond instead of react</p>
              </div>
            </Card>
          </div>
        </Section>

        <Section
          id="experience"
          eyebrow="The experience"
          title="How an Apex Expedition works"
          subtitle="Every engagement is customized to your team and goals, but the core arc remains the same: exposure, pressure, integration."
        >
          <div className="grid grid-3">
            <ProcessCard
              day="Day 1"
              title="Exposure"
              text="Baseline challenges reveal how individuals and teams currently operate. Identity, mindset, communication, effort, and ownership become visible fast."
            />
            <ProcessCard
              day="Day 2"
              title="Pressure"
              text="Endurance-based and cognitive challenges create fatigue, uncertainty, and decision stress. This is where true leadership behavior emerges."
            />
            <ProcessCard
              day="Day 3"
              title="Integration"
              text="We translate the experience into business language: leadership standards, response patterns, accountability systems, and practical next steps."
            />
          </div>
          <div className="grid grid-4 top-gap">
            <BenefitCard
              icon={Activity}
              title="Endurance challenges"
              text="Rucking, carries, terrain work, and team problem-solving that reveal grit, pace, and response."
            />
            <BenefitCard
              icon={TimerReset}
              title="Decision making under pressure"
              text="Timed scenarios and incomplete information sharpen leadership presence in uncertainty."
            />
            <BenefitCard
              icon={Brain}
              title="Mental performance tools"
              text="Breathwork, reset protocols, and response-gap training give leaders tools they can use immediately."
            />
            <BenefitCard
              icon={Shield}
              title="Recovery + reflection"
              text="The experience includes guided decompression, insight capture, and transfer to daily leadership demands."
            />
          </div>
        </Section>

        <Section
          id="founder-video"
          eyebrow="Founder message"
          title="Use this section for your real founder video."
          subtitle="Replace the placeholder with your embedded Vimeo, YouTube, or self-hosted video. This section is placed high on the page because it pre-sells the call."
        >
          <div className="grid grid-2 founder-grid">
            <Card className="video-placeholder">
              <div className="video-box">
                <PlayCircle size={64} />
                <div className="video-title">Founder Video Placeholder</div>
                <p>Swap this block for your real embed code or video player.</p>
              </div>
            </Card>
            <Card>
              <h3>Suggested supporting copy</h3>
              <p className="section-subtitle">
                “I built Apex because I saw firsthand that leaders do not break from a lack of knowledge.
                They break from a lack of capacity.”
              </p>
              <div className="stack">
                <p>Use this video to explain why Apex exists, what makes it different, and why it matters now.</p>
                <p>Best practice: 45–75 seconds, strong hook in the first 3 seconds, direct CTA at the end.</p>
              </div>
              <div className="hero-actions top-gap-sm">
                <Button href="#apply">Apply Now</Button>
                <Button href="#pricing" variant="secondary">See Investment Options</Button>
              </div>
            </Card>
          </div>
        </Section>

        <Section
          id="audience"
          eyebrow="Who it is for"
          title="Built for high performers. Not designed for passive participants."
          subtitle="Apex works best for organizations and leaders who are serious about raising standards, strengthening culture, and building the capacity to lead when the stakes are high."
        >
          <div className="grid grid-2">
            <Card>
              <h3>Ideal clients</h3>
              <div className="stack">
                <div className="list-row"><CheckCircle2 size={16} /> Executive teams needing a sharper operating rhythm</div>
                <div className="list-row"><CheckCircle2 size={16} /> Sales organizations that want stronger consistency under pressure</div>
                <div className="list-row"><CheckCircle2 size={16} /> Founders and entrepreneurs building resilient leaders</div>
                <div className="list-row"><CheckCircle2 size={16} /> Companies navigating growth, integration, or culture reset</div>
              </div>
            </Card>
            <Card>
              <h3>Not a fit if you want</h3>
              <div className="stack">
                <div className="list-row muted"><ChevronRight size={16} /> Comfort over challenge</div>
                <div className="list-row muted"><ChevronRight size={16} /> Motivation without accountability</div>
                <div className="list-row muted"><ChevronRight size={16} /> A typical retreat with lectures and slides</div>
                <div className="list-row muted"><ChevronRight size={16} /> Passive attendance instead of active transformation</div>
              </div>
            </Card>
          </div>
        </Section>

        <Section
          id="roi"
          eyebrow="ROI calculator"
          title="Show the cost of the problem before you ever discuss price."
          subtitle="Use this calculator in a sales conversation or on your site to expose the financial cost of inconsistency under pressure."
        >
          <div className="grid grid-roi">
            <Card>
              <div className="form-grid">
                <div>
                  <label>Team Size</label>
                  <input
                    type="number"
                    value={roi.teamSize}
                    onChange={(e) => setRoi({ ...roi, teamSize: Number(e.target.value) })}
                  />
                </div>
                <div>
                  <label>Avg. Revenue Per Leader</label>
                  <input
                    type="number"
                    value={roi.revenuePerLeader}
                    onChange={(e) => setRoi({ ...roi, revenuePerLeader: Number(e.target.value) })}
                  />
                </div>
                <div>
                  <label>Performance Gap %</label>
                  <input
                    type="number"
                    value={roi.gap}
                    onChange={(e) => setRoi({ ...roi, gap: Number(e.target.value) })}
                  />
                </div>
              </div>
              <div className="roi-box">
                <div className="mini-label">Estimated annual performance leakage</div>
                <div className="roi-value">{fmt(annualLoss)}</div>
                <p>
                  A conservative estimate of what inconsistency under pressure could be costing
                  the business every year.
                </p>
              </div>
            </Card>

            <Card className="tone-gold">
              <h3>How to use this in a sales conversation</h3>
              <div className="stack">
                <p>1. Ask how many leaders or reps are on the team.</p>
                <p>2. Ask for average revenue, managed book, or contribution per person.</p>
                <p>3. Ask what percentage is being lost due to inconsistency under pressure.</p>
                <p>4. Compare that number to a $25K–$80K Apex engagement.</p>
              </div>
              <div className="quote-box">
                “If this gap is costing you seven figures annually, Apex is not a discretionary spend. It is a strategic intervention.”
              </div>
            </Card>
          </div>
        </Section>

        <Section
          id="proof"
          eyebrow="Social proof"
          title="Swap these placeholders with your real client testimonials."
          subtitle="Use testimonials that speak to business outcomes, leadership behavior, and what changed after the experience."
        >
          <div className="grid grid-3">
            <TestimonialCard
              quote="This exposed things in our team we have never been able to surface in a boardroom. The transfer back to business was immediate."
              name="Future Client Name"
              role="VP of Sales"
            />
            <TestimonialCard
              quote="Apex did not motivate our leaders. It recalibrated them. They came back with sharper standards and stronger ownership."
              name="Future Client Name"
              role="CEO"
            />
            <TestimonialCard
              quote="You can feel the difference between inspiration and transformation. This was transformation."
              name="Future Client Name"
              role="Founder"
            />
          </div>
        </Section>

        <Section
          id="pricing"
          eyebrow="Investment"
          title="Three ways to bring Apex into your organization"
          subtitle="Every engagement is tailored to your goals, people, and environment. These ranges create clarity while keeping the offer premium."
        >
          <div className="grid grid-3">
            <PricingCard
              title="Core Cohort"
              price="$25K"
              fit="Best for smaller leadership groups and high-potential teams who need a sharp reset."
              features={[
                "Small-team expedition format",
                "Leadership under pressure curriculum",
                "Guided reflection and business translation",
                "Post-event debrief summary",
              ]}
            />
            <PricingCard
              title="Leadership Team"
              price="$50K"
              fit="Best for regional leaders, department heads, and teams needing alignment, accountability, and sharper execution."
              featured
              features={[
                "Mid-size customized expedition",
                "Pressure-based team challenges",
                "Integrated leadership operating system",
                "Executive debrief + recommendations",
              ]}
            />
            <PricingCard
              title="Executive Experience"
              price="$80K"
              fit="Best for executive teams and founder-led organizations wanting a premium, customized proving ground."
              features={[
                "Full customization to business objectives",
                "White-glove planning and facilitation",
                "Higher-touch executive integration",
                "Premium environment and follow-up support",
              ]}
            />
          </div>
        </Section>

        <Section
          id="cta-band"
          eyebrow="Not another retreat"
          title="This is a proving ground for leaders who need to handle more."
          subtitle="If your organization needs stronger leadership under pressure, tighter culture, and more consistent execution, start the conversation now."
        >
          <div className="cta-band">
            <div>
              <h3>Ready to explore an Apex engagement?</h3>
              <p>
                Book a discovery call, request a proposal, or apply for an upcoming expedition.
                Every inquiry is reviewed directly.
              </p>
            </div>
            <div className="cta-buttons">
              <Button href="#apply">Book a Discovery Call</Button>
              <Button href="#apply" variant="secondary">Request a Proposal</Button>
            </div>
          </div>
        </Section>

        <Section
          id="apply"
          eyebrow="Application"
          title="Apply to bring Apex to your team"
          subtitle="This form is wired for Formspree. Replace the action URL with your own endpoint or form provider."
        >
          <div className="grid grid-apply">
            <Card>
              <form
                action="https://formspree.io/f/your-form-id"
                method="POST"
                className="form-stack"
              >
                <div className="form-grid-2">
                  <div>
                    <label>Full Name</label>
                    <input name="name" type="text" placeholder="Your name" required />
                  </div>
                  <div>
                    <label>Company</label>
                    <input name="company" type="text" placeholder="Company name" required />
                  </div>
                  <div>
                    <label>Email</label>
                    <input name="email" type="email" placeholder="Email address" required />
                  </div>
                  <div>
                    <label>Team Size</label>
                    <input name="team_size" type="text" placeholder="Approximate participants" />
                  </div>
                </div>
                <div>
                  <label>What is the biggest challenge your team is facing right now?</label>
                  <textarea
                    name="biggest_challenge"
                    placeholder="Describe the gap in performance, leadership, culture, or execution."
                    rows="5"
                    required
                  />
                </div>
                <div>
                  <label>Why now?</label>
                  <textarea
                    name="why_now"
                    placeholder="What makes this important to solve in the next 30–90 days?"
                    rows="5"
                    required
                  />
                </div>
                <div>
                  <label>Budget Range</label>
                  <select name="budget_range" defaultValue="">
                    <option value="" disabled>Select a range</option>
                    <option>$25K</option>
                    <option>$50K</option>
                    <option>$80K+</option>
                    <option>Not sure yet</option>
                  </select>
                </div>
                <button type="submit" className="btn btn-primary submit-btn">Submit Application</button>
                <p className="helper-text">Selective acceptance. Serious inquiries only.</p>
              </form>
            </Card>

            <div className="side-stack">
              <Card>
                <h3>What happens next</h3>
                <div className="stack">
                  <p>1. We review your application and business context.</p>
                  <p>2. We schedule a discovery call to diagnose the real gap.</p>
                  <p>3. You receive a tailored recommendation and proposal.</p>
                </div>
              </Card>
              <Card>
                <h3>Direct contact</h3>
                <div className="stack">
                  <div className="list-row"><Phone size={16} /> Add your booking link here</div>
                  <div className="list-row"><Mail size={16} /> tim@apexmethod.com</div>
                </div>
              </Card>
            </div>
          </div>
        </Section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div className="brand">
            <div className="brand-mark">
              <Mountain size={18} />
            </div>
            <div>
              <div className="brand-title">APEX METHOD</div>
              <div className="brand-subtitle">EARN YOUR EDGE</div>
            </div>
          </div>
          <div className="footer-note">
            Designed to generate interest, qualify buyers, and convert high-value engagements.
          </div>
        </div>
      </footer>
    </div>
  );
}