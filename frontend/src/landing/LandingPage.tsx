import { Link } from 'react-router'
import type { ReactNode } from 'react'
import { ButtonLink } from '../components/ui'
import { Icon } from '../components/Icon'
import styles from './landing.module.css'

const questions = [
  {
    question: 'What knowledge can I give my assistant?',
    answer: 'Upload text-based PDF or DOCX files, such as shipping policies, returns information, and product guides. Ready files can be used in the Playground; processing or failed files are not used for answers.',
  },
  {
    question: 'Can I change how my assistant sounds?',
    answer: 'Yes. Choose a name, role, response style, tone, brand colors, and the fallback message it uses when its knowledge does not contain an answer.',
  },
  {
    question: 'What happens when it doesn’t know an answer?',
    answer: 'The assistant uses the fallback message you configured instead of guessing about your business.',
  },
  {
    question: 'Can I test it before customers see it?',
    answer: 'Yes. Use the private Playground to ask questions and review answers before publishing.',
  },
  {
    question: 'How do I add the assistant to my website?',
    answer: 'After publishing, copy the JavaScript embed snippet and add it to your website.',
  },
]

function Brand({ footer = false }: { footer?: boolean }) {
  return <Link className={`${styles.brand} ${footer ? styles.footerBrand : ''}`} to="/" aria-label="AI Assistant Builder home">
    <span className={styles.brandIcon}><Icon name="brand" /></span>
    <span className={styles.brandText}>AI Assistant{' '}<br className={styles.mobileBrandBreak} />Builder</span>
  </Link>
}

function SectionHeading({ eyebrow, title, copy, centered = false }: {
  eyebrow: string; title: ReactNode; copy?: string; centered?: boolean
}) {
  return <div className={`${styles.sectionHeading} ${centered ? styles.centered : ''}`}>
    <p className={styles.eyebrow}>{eyebrow}</p>
    <h2>{title}</h2>
    {copy && <p className={styles.sectionCopy}>{copy}</p>}
  </div>
}

function KnowledgePreview() {
  return <div className={styles.productCard} aria-label="Illustrative assistant preview">
    <div className={styles.productTopline}>
      <div><p className={styles.eyebrow}>FROM YOUR KNOWLEDGE TO AN ANSWER</p><h2>Knowledge, meet conversation.</h2></div>
      <span className={styles.demoBadge}>BLOOM DEMO</span>
    </div>
    <div className={styles.productBody}>
      <section className={styles.knowledgePanel} aria-label="Sample connected knowledge">
        <p className={styles.panelLabel}>THE KNOWLEDGE BEHIND THE ANSWER</p>
        <DocumentRow name="Shipping policy.pdf" detail="PDF · Ready to use" ready />
        <DocumentRow name="Returns & refunds.pdf" detail="PDF · Sample document" />
        <DocumentRow name="Product catalog.docx" detail="DOCX · Sample document" />
        <p className={styles.previewNote}>Bloom &amp; Co. is a fictional sample business. These are demo documents.</p>
      </section>
      <section className={styles.chatPreview} aria-label="Sample Bloom Support conversation">
        <div className={styles.chatHeader}>
          <span className={styles.avatar}><Icon name="sparkles" /></span>
          <div><strong>Bloom Support</strong><span>Fictional business · Demo</span></div>
          <span className={styles.onlineDot} aria-label="Sample preview" />
        </div>
        <div className={styles.chatContent}>
          <div className={styles.chatBubble}>Hi there! I’m Bloom Support. How can I help?</div>
          <div className={`${styles.chatBubble} ${styles.visitorBubble}`}>Do you ship to Portland? How long does it take?</div>
          <div className={styles.answerBubble}>
            <p>Yes, we ship to Portland and across the US! Standard delivery takes 3–5 business days.</p>
            <div className={styles.citation}><span aria-hidden="true">↳</span> Shipping policy.pdf · Page 1</div>
          </div>
          <p className={styles.fictionNote}>Illustrative Bloom &amp; Co. demo · Sample policies, not product promises.</p>
        </div>
        <div className={styles.chatInput} aria-hidden="true"><span>Ask Bloom Support a question…</span><span className={styles.sendIcon}>↑</span></div>
      </section>
    </div>
  </div>
}

function DocumentRow({ name, detail, ready = false }: { name: string; detail: string; ready?: boolean }) {
  return <div className={styles.documentRow}>
    <span className={styles.fileIcon}><Icon name="files" /></span>
    <span className={styles.documentText}><strong>{name}</strong><small>{detail}</small></span>
    {ready && <span className={styles.readyCheck} aria-label="Ready">✓</span>}
  </div>
}

function ConfigurationPreview() {
  return <div className={`${styles.miniCard} ${styles.configurationCard}`}>
    <div className={styles.miniCardHeading}><span className={styles.avatar}><Icon name="sparkles" /></span><div><strong>Bloom Support</strong><small>Sample assistant configuration</small></div></div>
    <div className={styles.formPreview}>
      <span className={styles.fieldLabel}>Tone of voice</span>
      <div className={styles.choices}><span className={styles.choiceSelected}>Friendly <b>✓</b></span><span>Professional</span><span>Casual</span></div>
      <div className={styles.colorFields}><div><span className={styles.fieldLabel}>Primary color</span><span className={styles.colorValue}><i /> #635BFF</span></div><div><span className={styles.fieldLabel}>Accent color</span><span className={styles.colorValue}><i className={styles.accentSwatch} /> #F0EEFF</span></div></div>
      <span className={styles.fieldLabel}>Fallback message</span>
      <p className={styles.fallbackPreview}>“I’m not sure about that just yet. Please email hello@bloomandco.com and our team will be happy to help.”</p>
    </div>
  </div>
}

function PublishedPreview() {
  return <div className={`${styles.miniCard} ${styles.publishCard}`}>
    <div className={styles.publishHead}><div className={styles.avatar}><Icon name="sparkles" /></div><div><strong>Bloom Support</strong><small>Sample publish state · Not a live assistant</small></div><span className={styles.publishedBadge}>Published</span></div>
    <div className={styles.checkList}><p><i>✓</i> Knowledge files connected</p><p><i>✓</i> Voice and colors configured</p><p><i>✓</i> Test answers reviewed</p></div>
    <div className={styles.snippetPreview}><span>Copy your embed code</span><code>&lt;script src="your-site/widget.js"&gt;&lt;/script&gt;</code></div>
    <small className={styles.publishFootnote}>Customers see it only after you install the code.</small>
  </div>
}

function DemoConversation() {
  return <div className={styles.demoConversation}>
    <div className={styles.demoConversationHeader}><span className={styles.avatar}><Icon name="sparkles" /></span><div><strong>Bloom Support</strong><small>Fictional business · Demo</small></div><span className={styles.demoLabel}>SAMPLE DEMO</span></div>
    <div className={styles.demoMessage}><p>Hi there! I’m Bloom Support. How can I help?</p><span>What’s your return policy?</span></div>
    <div className={styles.demoAnswer}><p>You can return an unused item in its original packaging within 30 days of delivery. Email hello@bloomandco.com with your order number to get started.</p><div className={styles.citation}><span aria-hidden="true">↳</span> Returns &amp; refunds.pdf · Page 2</div></div>
    <div className={styles.demoFeedback}><span>Was this answer helpful?</span><span aria-hidden="true">♡　♧</span></div>
    <p className={styles.demoDisclaimer}>Bloom policies and answers are fictional demo content. AI can make mistakes; review important answers before sharing them.</p>
    <div className={styles.demoPrompt} aria-hidden="true">Ask Bloom Support a question… <span>↑</span></div>
  </div>
}

export function LandingPage() {
  return <div className={styles.page}>
    <a className={styles.skipLink} href="#main">Skip to content</a>
    <header className={styles.header}>
      <div className={styles.navInner}>
        <Brand />
        <nav className={styles.desktopNav} aria-label="Explore">
          <a href="#how-it-works">How it works</a><a href="#features">Features</a><a href="#demo">Demo</a><a href="#faq">FAQ</a>
        </nav>
        <div className={styles.navActions}><Link className={styles.loginLink} to="/login">Login</Link><ButtonLink to="/register" className={styles.navCta}>Get Started</ButtonLink></div>
        <div className={styles.mobileNavActions}><Link className={styles.mobileLogin} to="/login">Login</Link><Link className={styles.mobileGetStarted} to="/register">Get Started</Link></div>
      </div>
    </header>

    <main id="main">
      <section className={styles.hero}>
        <div className={styles.heroGlow} aria-hidden="true" />
        <div className={styles.heroContent}>
          <span className={styles.heroBadge}><span className={styles.badgeSparkle}>✦</span> Your knowledge. A more helpful conversation.</span>
          <h1>Your customers have questions.<br className={styles.desktopBreak} /> <span>Your AI assistant has answers.</span></h1>
          <p>Turn your business documents into a helpful website assistant. Shape its voice, review its answers, and publish on your terms.</p>
          <div className={styles.heroActions}><ButtonLink to="/register">Get Started <span aria-hidden="true">↗</span></ButtonLink><a className={styles.exploreLink} href="#demo">Explore the demo <span aria-hidden="true">↓</span></a></div>
          <div className={styles.heroPath}><span>Your documents</span><i>→</i><span>Your voice</span><i>→</i><span>Your website</span></div>
        </div>
        <div className={styles.previewWrap}><KnowledgePreview /></div>
      </section>

      <section className={styles.problemSection}>
        <div className={styles.problemInner}><p className={styles.eyebrow}>LESS SEARCHING. MORE HELPING.</p><h2>The answer exists.<br /><span>Help customers find it.</span></h2><p>Shipping policies in one file. Return details in another. Your customers shouldn’t have to piece it all together—and your team shouldn’t have to repeat it.</p><div className={styles.problemCallout}><span><Icon name="sparkles" /></span><p>Bring that knowledge into one conversation, with a voice you choose and sources you can review.</p></div></div>
      </section>

      <section className={styles.howSection} id="how-it-works">
        <SectionHeading eyebrow="FROM DOCUMENTS TO DIALOGUE" title={<>A clear path to your <span>first hello.</span></>} centered />
        <div className={styles.steps}>
          <article className={styles.step}><div className={styles.stepNumber}>01</div><div className={styles.stepIcon}><Icon name="files" /></div><h3>Upload Knowledge</h3><p>Add the policies, guides, and product details your customers ask about.</p><span className={styles.stepTag}>PDF &amp; DOCX documents</span></article>
          <article className={styles.step}><div className={styles.stepNumber}>02</div><div className={styles.stepIcon}><Icon name="sliders" /></div><h3>Customize</h3><p>Give your assistant a name, a tone of voice, and colors that feel like your business.</p><span className={styles.stepTag}>Voice, branding &amp; fallback</span></article>
          <article className={styles.step}><div className={styles.stepNumber}>03</div><div className={styles.stepIcon}><Icon name="sparkles" /></div><h3>Test &amp; Publish</h3><p>Ask real customer questions, review the sources, then add the chat to your website.</p><span className={styles.stepTag}>Playground → website embed</span></article>
        </div>
      </section>

      <section className={styles.featuresSection} id="features">
        <div className={styles.featureRow}>
          <div className={styles.featureCopy}><SectionHeading eyebrow="GROUNDED IN YOUR BUSINESS" title={<>Your knowledge,<br /><span>not a blank canvas.</span></>} copy="Start with the documents you already use. Connect shipping policies, return guides, and product details so there’s context behind the conversation." /><p className={styles.featureSubline}>Review the source behind an answer.</p></div>
          <div className={styles.sourceCard}><div className={styles.sourceHeader}><span className={styles.stepIcon}><Icon name="files" /></span><div><strong>Connected knowledge</strong><small>Shipping policy.pdf <span>PDF · Ready</span></small></div><span className={styles.readyCheck}>✓</span></div><div className={styles.sourceBody}><p className={styles.panelLabel}>SOURCE EXCERPT · PAGE 1</p><blockquote>“We ship across the United States. Standard delivery takes 3–5 business days.”</blockquote><small>Shipping policy.pdf · Page 1</small></div><p className={styles.sourceFoot}>Fictional Bloom &amp; Co. document · Sample content</p></div>
        </div>
        <div className={`${styles.featureRow} ${styles.reverseRow}`}>
          <div className={styles.featureCopy}><SectionHeading eyebrow="BUILT TO FEEL LIKE YOU" title={<>Helpful is a tone.<br /><span>Make it yours.</span></>} copy="Choose a friendly, professional, or casual voice. Set your colors and a clear fallback message for questions your documents don’t cover." /><p className={styles.featureSubline}>A familiar voice. An honest “I’m not sure.”</p></div>
          <ConfigurationPreview />
        </div>
        <div className={styles.featureRow}>
          <div className={styles.featureCopy}><SectionHeading eyebrow="YOU CHOOSE WHEN TO GO LIVE" title={<>Test the conversation.<br /><span>Then open the door.</span></>} copy="Use the Playground to check real customer questions before publishing. When you’re ready, connect your assistant to your site with an embed snippet." /><p className={styles.featureSubline}>Add the generated snippet before the closing &lt;/body&gt; tag on your website.</p></div>
          <PublishedPreview />
        </div>
      </section>

      <section className={styles.demoSection} id="demo">
        <div className={styles.demoIntro}><SectionHeading eyebrow="A CONVERSATION, NOT A SEARCH BOX" title={<>See the knowledge<br /><span>in action.</span></>} copy="Meet Bloom Support, a sample assistant for a fictional homeware business." /><p>Real questions. Document-led answers.</p><p>Explore these predefined examples of how a customer conversation could look.</p></div>
        <DemoConversation />
      </section>

      <section className={styles.faqSection} id="faq">
        <div className={styles.faqIntro}><SectionHeading eyebrow="A LITTLE MORE CLARITY" title={<>Good questions.<br /><span>Clear answers.</span></>} copy="The essentials, before you build your first assistant." /></div>
        <div className={styles.faqList}>{questions.map((item, index) => <details className={styles.faqItem} key={item.question} open={index === 0}>
          <summary><span>{item.question}</span><span className={styles.faqToggle} aria-hidden="true">+</span></summary><p>{item.answer}</p>
        </details>)}</div>
      </section>

      <section className={styles.finalCta}>
        <div className={styles.ctaOrnament} aria-hidden="true"><span>✦</span><span>✧</span><span>✦</span></div>
        <p className={styles.eyebrow}>YOUR NEXT GREAT CUSTOMER CONVERSATION</p>
        <h2>You know your business.<br /><span>Give it a helpful voice.</span></h2>
        <p className={styles.ctaCopy}>Start with your knowledge. Build an assistant that sounds like you, then review it before you share it.</p>
        <ButtonLink to="/register">Get Started <span aria-hidden="true">↗</span></ButtonLink>
        <p className={styles.ctaSteps}>Upload. Customize. Test. Publish.</p>
      </section>
    </main>

    <footer className={styles.footer}>
      <div className={styles.footerMain}><div className={styles.footerAbout}><Brand footer /><p>Your business knowledge, ready for the next customer question.</p></div><div className={styles.footerLinks}><div><strong>Explore</strong><a href="#how-it-works">How it works</a><a href="#features">Features</a><a href="#demo">Sample demo</a><a href="#faq">FAQ</a></div><div><strong>Your workspace</strong><Link to="/register">Get Started</Link><Link to="/login">Login</Link></div></div></div>
      <div className={styles.footerBottom}><span>© 2026 AI Assistant Builder</span><span>Bloom &amp; Co. is a fictional demo business.</span></div>
    </footer>
  </div>
}
