import React, { useMemo, useState } from 'react';

const questions = [
  { key: 'height', title: 'What is your height?', subtitle: 'This helps us understand seating proportions.', options: ['Below 155 cm', '155–164 cm', '165–174 cm', '175–184 cm', '185 cm or above'] },
  { key: 'feel', title: 'How do you prefer your sofa to feel?', subtitle: 'There is no right or wrong answer.', options: ['Plush and soft', 'Balanced — soft with support', 'Firm and supportive', 'Not sure yet'] },
  { key: 'use', title: 'How do you mainly use your sofa?', subtitle: 'Choose the closest match.', options: ['Relaxing and watching TV', 'Reading or working', 'Family time and entertaining', 'A mix of everything'] },
  { key: 'posture', title: 'What is your usual sitting position?', subtitle: 'Think about how you naturally sit at home.', options: ['Upright', 'Reclined / leaning back', 'Curl up or sit cross-legged', 'I change positions often'] },
  { key: 'priority', title: 'What matters most to you?', subtitle: 'Choose your top priority for now.', options: ['Pressure-relieving comfort', 'Good back and body support', 'Easy care and durability', 'A balance of everything'] }
];

const products = [
  { id: 'A', name: 'The Balanced Lounge', type: 'Balanced feel', firmness: 'Medium', description: 'A starting point for people who want a balance of cushioning and support.', tags: ['balanced', 'everyday', 'family'] },
  { id: 'B', name: 'The Soft Retreat', type: 'Plush feel', firmness: 'Soft–Medium', description: 'A starting point for people who enjoy a softer, more relaxed sitting feel.', tags: ['plush', 'relaxation'] },
  { id: 'C', name: 'The Support Seat', type: 'Supportive feel', firmness: 'Medium–Firm', description: 'A starting point for people who prefer a more structured, supportive sitting feel.', tags: ['firm', 'support', 'upright'] }
];

function getRecommendations(answers) {
  const scores = { A: 1, B: 0, C: 0 };
  if (answers.feel?.startsWith('Plush')) scores.B += 3;
  if (answers.feel?.startsWith('Firm')) scores.C += 3;
  if (answers.feel?.startsWith('Balanced')) scores.A += 3;
  if (answers.use?.includes('Relaxing')) scores.B += 1;
  if (answers.use?.includes('Reading')) scores.C += 1;
  if (answers.posture?.includes('Upright')) scores.C += 1;
  if (answers.posture?.includes('Reclined')) scores.B += 1;
  if (answers.priority?.includes('back')) scores.C += 2;
  if (answers.priority?.includes('Pressure')) scores.B += 1;
  return [...products].sort((a, b) => scores[b.id] - scores[a.id]);
}

export default function App() {
  const [step, setStep] = useState(-1);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [email, setEmail] = useState('');
  const recommendations = useMemo(() => getRecommendations(answers), [answers]);
  const current = questions[step];

  function choose(value) {
    setAnswers(prev => ({ ...prev, [current.key]: value }));
  }
  function next() {
    if (step < questions.length - 1) setStep(step + 1);
    else setShowResults(true);
  }
  function reset() {
    setStep(-1); setAnswers({}); setShowResults(false); setEmail('');
  }

  return <div className="site-shell">
    <header className="nav">
      <a className="brand" href="#" onClick={reset}>COMFORA<span>®</span></a>
      <nav><a href="#philosophy">Our philosophy</a><a href="#assessment">Find your comfort</a><a href="#knowledge">Comfort guide</a></nav>
      <a className="nav-cta" href="#assessment">Start matching <span>↗</span></a>
    </header>

    <main>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">A MORE PERSONAL WAY TO FEEL AT HOME</p>
          <h1>Comfort is<br/><em>personal.</em></h1>
          <p className="hero-text">Discover what comfort means to your body, your habits and your home. A thoughtful first step towards finding a sofa that feels right for you.</p>
          <a className="button dark" href="#assessment">Discover your comfort profile <span>→</span></a>
          <p className="micro">A short assessment · About 2 minutes</p>
        </div>
        <div className="hero-art" role="img" aria-label="Abstract warm-toned living room illustration">
          <div className="sun"></div><div className="art-window"></div>
          <div className="plant"><i></i><i></i><i></i></div>
          <div className="sofa"><div className="sofa-back"></div><div className="sofa-seat"></div><div className="sofa-arm left"></div><div className="sofa-arm right"></div><div className="sofa-leg one"></div><div className="sofa-leg two"></div><div className="cushion"></div></div>
          <div className="art-caption">THE ART OF EVERYDAY COMFORT</div>
        </div>
      </section>

      <section className="principles" id="philosophy">
        <div><span>01 / UNDERSTAND</span><h3>Start with you.</h3><p>Your body, posture and daily routines shape how a seat feels.</p></div>
        <div><span>02 / EXPLORE</span><h3>Know what matters.</h3><p>Learn about seat depth, height, cushioning and support.</p></div>
        <div><span>03 / DISCOVER</span><h3>Find your fit.</h3><p>Use your comfort profile as a guide when exploring sofas.</p></div>
      </section>

      <section className="assessment-section" id="assessment">
        <div className="section-heading">
          <p className="eyebrow">YOUR COMFORT, YOUR WAY</p>
          <h2>Let’s find your<br/><em>comfort profile.</em></h2>
          <p>Answer a few simple questions. We’ll suggest a comfort direction to help you know what to try in person.</p>
        </div>
        <div className="quiz-card">
          {!showResults && step === -1 && <div className="quiz-intro">
            <div className="quiz-icon">C.</div><p className="eyebrow">COMFORA COMFORT ASSESSMENT</p><h3>A little about how<br/>you like to sit.</h3><p>This quick guide is designed to help you reflect on your comfort preferences. It is not a medical or ergonomic diagnosis.</p>
            <button className="button dark" onClick={() => setStep(0)}>Begin assessment <span>→</span></button>
          </div>}
          {!showResults && step >= 0 && <div className="quiz-body">
            <div className="progress-row"><span>QUESTION {step + 1} OF {questions.length}</span><span>{Math.round(((step + 1) / questions.length) * 100)}%</span></div>
            <div className="progress"><i style={{width: `${((step + 1) / questions.length) * 100}%`}}></i></div>
            <p className="eyebrow">COMFORT ASSESSMENT</p><h3>{current.title}</h3><p className="question-sub">{current.subtitle}</p>
            <div className="options">{current.options.map(option => <button key={option} className={`option ${answers[current.key] === option ? 'selected' : ''}`} onClick={() => choose(option)}><span>{option}</span><b>{answers[current.key] === option ? '✓' : '＋'}</b></button>)}</div>
            <div className="quiz-actions"><button className="text-button" onClick={() => step === 0 ? setStep(-1) : setStep(step - 1)}>← Back</button><button className="button dark" disabled={!answers[current.key]} onClick={next}>{step === questions.length - 1 ? 'See my profile' : 'Continue'} <span>→</span></button></div>
          </div>}
          {showResults && <div className="results">
            <p className="eyebrow">YOUR STARTING POINT</p><h3>Your comfort<br/><em>directions.</em></h3>
            <p className="question-sub">Based on your answers, here are some comfort styles to explore. These are illustrative profiles, not validated product matches.</p>
            {recommendations.map((p, i) => <div className={`result-item ${i === 0 ? 'top-result' : ''}`} key={p.id}><div className="result-number">0{i+1}</div><div><h4>{p.name}</h4><span>{p.type} · {p.firmness}</span><p>{p.description}</p></div>{i === 0 && <b className="match-label">FIRST TO TRY</b>}</div>)}
            <label className="email-label" htmlFor="email">Want to keep your profile? (optional)</label>
            <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Your email address"/>
            <p className="disclaimer">This prototype does not save or send your email. Product recommendations should be confirmed through in-person testing and verified product specifications.</p>
            <button className="button dark" onClick={reset}>Retake assessment ↻</button>
          </div>}
        </div>
      </section>

      <section className="knowledge" id="knowledge">
        <div className="knowledge-copy"><p className="eyebrow">THE SCIENCE OF COMFORT</p><h2>Small details.<br/><em>A different feeling.</em></h2><p>Seat height, seat depth, cushion construction and back support all influence the way a sofa feels. Understanding these details can make your next furniture decision more informed.</p></div>
        <div className="knowledge-list">
          <div><span>01</span><section><h4>Seat height</h4><p>Influences how easily you sit down and stand up, and how your feet rest on the floor.</p></section></div>
          <div><span>02</span><section><h4>Seat depth</h4><p>Affects thigh support and how naturally you can sit back against the backrest.</p></section></div>
          <div><span>03</span><section><h4>Cushion construction</h4><p>Foam type, density and layering contribute to the initial feel and long-term performance.</p></section></div>
          <div><span>04</span><section><h4>Back support</h4><p>Backrest shape and cushion placement influence your preferred sitting posture.</p></section></div>
        </div>
      </section>

      <section className="closing">
        <p className="eyebrow">A MORE COMFORTABLE HOME STARTS HERE</p><h2>Make room for<br/><em>feeling good.</em></h2><a className="button light" href="#assessment">Find your comfort profile <span>→</span></a>
      </section>
    </main>
    <footer><a className="brand" href="#">COMFORA<span>®</span></a><p>THE SCIENCE OF COMFORT</p><span>© 2026 Comfora. Prototype concept.</span></footer>
  </div>;
}
