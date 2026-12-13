import { useMemo, useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Activity, BookOpen, Brain, Check, ChevronRight, CircleHelp, Eye, EyeOff,
  Globe2, Info, Maximize2, Menu, Pause, Play, RotateCcw, Sparkles, X, Zap
} from 'lucide-react'
import NeuronScene from './components/NeuronScene'
import { neuronParts, quiz, signalSteps, type PartId } from './data/neuronParts'

type Tab = 'explore' | 'pathway' | 'synapse' | 'quiz'

export default function App() {
  const [selected, setSelected] = useState<PartId | null>(null)
  const [labels, setLabels] = useState(true)
  const [playing, setPlaying] = useState(false)
  const [speed, setSpeed] = useState(1)
  const [tab, setTab] = useState<Tab>('explore')
  const [hindi, setHindi] = useState(false)
  const [resetToken, setResetToken] = useState(0)
  const [step, setStep] = useState(0)
  const [answer, setAnswer] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [quizCompleted, setQuizCompleted] = useState(false)
  const [navOpen, setNavOpen] = useState(false)
  const part = useMemo(() => neuronParts.find(p => p.id === selected) ?? null, [selected])

  const resetView = () => { setSelected(null); setResetToken(v => v + 1) }

  const currentQuiz = quiz[currentQuestion]
  const isLastQuestion = currentQuestion === quiz.length - 1

  const handleAnswer = (selectedIndex: number) => {
    if (answer === null) {
      setAnswer(selectedIndex)
      if (selectedIndex === currentQuiz.answer) {
        setScore(s => s + 1)
      }
    }
  }

  const handleNextQuestion = () => {
    if (isLastQuestion) {
      setQuizCompleted(true)
    } else {
      setCurrentQuestion(c => c + 1)
      setAnswer(null)
    }
  }

  const handlePreviousQuestion = () => {
    setCurrentQuestion(c => Math.max(0, c - 1))
    setAnswer(null)
  }

  const restartQuiz = () => {
    setCurrentQuestion(0)
    setScore(0)
    setAnswer(null)
    setQuizCompleted(false)
  }

  const resetQuizOnTabChange = () => {
    if (tab !== 'quiz') {
      setCurrentQuestion(0)
      setScore(0)
      setAnswer(null)
      setQuizCompleted(false)
    }
  }

  // Reset quiz when switching to quiz tab
  useEffect(() => {
    if (tab === 'quiz') {
      resetQuizOnTabChange()
    }
  }, [tab])
  const nav = [
    { id: 'explore' as const, label: 'Explore neuron', icon: Brain },
    { id: 'pathway' as const, label: 'Signal pathway', icon: Activity },
    { id: 'synapse' as const, label: 'Synapse lab', icon: Zap },
    { id: 'quiz' as const, label: 'Quick quiz', icon: CircleHelp },
  ]

  return <main className="app-shell">
    <header className="topbar">
      <div className="brand">
        <div className="brand-mark"><Brain size={21} /></div>
        <div><div className="brand-name">NEURO<span>LAB</span></div><div className="brand-sub">INTERACTIVE BIOLOGY STUDIO</div></div>
      </div>
      <button className="mobile-menu-btn" onClick={() => setNavOpen(!navOpen)} aria-label={navOpen ? 'Close menu' : 'Open menu'} aria-expanded={navOpen}>
        {navOpen ? <X size={22} /> : <Menu size={22} />}
      </button>
      <nav className={`main-nav ${navOpen ? 'open' : ''}`}>
        {nav.map(n => <button key={n.id} className={`nav-btn ${tab === n.id ? 'active' : ''}`} onClick={() => { setTab(n.id); setSelected(null); setNavOpen(false) }}>
          <n.icon size={15} />{n.label}
        </button>)}
      </nav>
      <div className="top-actions">
        <button className="language-btn" onClick={() => setHindi(v => !v)}><Globe2 size={15} />{hindi ? 'हिन्दी' : 'EN / HI'}</button>
        <span className="live-dot" /> <span className="status-text">3D LAB ONLINE</span>
      </div>
    </header>

    <section className="intro-row">
      <div>
        <div className="eyebrow"><Sparkles size={13} /> 3D BIOLOGY EXPLORER <span>•</span> CLASS 11–12</div>
        <h1>{tab === 'quiz' ? 'Test your neuron knowledge.' : tab === 'pathway' ? 'Follow the nerve impulse.' : tab === 'synapse' ? 'Explore the synapse.' : 'Explore the neuron.'}</h1>
        <p>Discover how specialized cell structures work together to receive, process and transmit information.</p>
      </div>
      <div className="intro-chip"><Activity size={17} /><div><b>NEURAL SIGNAL</b><span>Electrical → Chemical</span></div></div>
    </section>

    <div className="workspace">
      <section className="visual-panel">
        <div className="panel-top">
          <div><span className="panel-kicker">LIVE 3D MODEL</span><h2>{tab === 'synapse' ? 'Chemical synapse view' : 'Multipolar neuron'}</h2></div>
          <div className="model-actions">
            <button className={`icon-btn ${labels ? 'selected' : ''}`} title="Toggle labels" onClick={() => setLabels(v => !v)}>{labels ? <Eye size={16} /> : <EyeOff size={16} />}</button>
            <button className="icon-btn" title="Reset camera" onClick={resetView}><Maximize2 size={16} /></button>
            <button className="icon-btn" title="Reset view" onClick={() => { resetView(); setPlaying(false) }}><RotateCcw size={16} /></button>
          </div>
        </div>

        {tab === 'quiz' ? <div className="quiz-stage">
          <div className="quiz-orb"><Brain size={76} strokeWidth={1.1} /></div>
          <div className="quiz-label">KNOWLEDGE CHECK</div>

          {quizCompleted ? (
            <div className="quiz-results">
              <div className="results-score">{score} / {quiz.length}</div>
              <div className="results-percent">{Math.round((score / quiz.length) * 100)}%</div>
              <p className="results-message">
                {score === quiz.length ? 'Perfect! You know your neurons!' :
                 score >= quiz.length * 0.8 ? 'Excellent work!' :
                 score >= quiz.length * 0.6 ? 'Good job!' :
                 score >= quiz.length * 0.4 ? 'Keep studying!' :
                 'Time to review the neuron!'}
              </p>
              <button className="outline-wide" onClick={restartQuiz}>
                <RotateCcw size={16} /> Restart Quiz
              </button>
            </div>
          ) : (
            <>
              <div className="quiz-progress">
                <span>Question {currentQuestion + 1} of {quiz.length}</span>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${((currentQuestion + 1) / quiz.length) * 100}%` }} />
                </div>
              </div>
              <h2>{currentQuiz.q}</h2>
              <div className="quiz-options">{currentQuiz.options.map((o, i) => <button key={`${currentQuestion}-${i}`} className={`quiz-option ${answer === i ? (i === currentQuiz.answer ? 'correct' : 'wrong') : ''}`} onClick={() => handleAnswer(i)}>
                <span>{String.fromCharCode(65 + i)}</span>{o}{answer === i && (i === currentQuiz.answer ? <Check size={16} /> : <Info size={16} />)}
              </button>)}</div>
              {answer !== null && <div className="quiz-feedback">{currentQuiz.why} </div>}
              <div className="quiz-nav">
                {currentQuestion > 0 && <button className="outline-wide" onClick={handlePreviousQuestion}><ChevronRight size={16} style={{ transform: 'rotate(180deg)' }} /> Previous</button>}
                <button className="play-btn" onClick={handleNextQuestion} disabled={answer === null}>
                  {isLastQuestion ? 'Finish' : 'Next'} <ChevronRight size={14} />
                </button>
              </div>
              <div className="quiz-score">Score: {score} / {currentQuestion + (answer !== null && answer === currentQuiz.answer ? 1 : 0)}</div>
            </>
          )}
        </div> : <div className="canvas-wrap">
          <NeuronScene selected={selected} onSelect={setSelected} labels={labels} playing={playing} speed={speed} resetToken={resetToken} />
          <div className="canvas-hint"><span className="mouse-icon">↗</span> DRAG TO ROTATE <span>•</span> PINCH TO ZOOM <span>•</span> TAP TO EXPLORE</div>
          {tab === 'synapse' && <div className="synapse-note">Synapse detail is represented at the terminal region in this overview. Select Synaptic Knobs to inspect their role.</div>}
        </div>}

        <div className="model-footer">
          <div className="signal-control">
            <button className="play-btn" onClick={() => setPlaying(v => !v)}>{playing ? <Pause size={15} /> : <Play size={15} />}{playing ? 'Pause signal' : 'Play signal'}</button>
            <button className="small-control" onClick={() => setPlaying(false)}><RotateCcw size={14} /> Reset</button>
            <label className="speed-control">Speed <select value={speed} onChange={e => setSpeed(Number(e.target.value))}><option value={0.5}>0.5×</option><option value={1}>1×</option><option value={1.5}>1.5×</option><option value={2}>2×</option></select></label>
          </div>
          <div className="signal-legend"><span><i className="dot electric" /> Electrical signal</span><span><i className="dot chemical" /> Chemical messenger</span></div>
        </div>
      </section>

      <aside className="info-panel">
        <AnimatePresence mode="wait">
          {part ? <motion.div key={part.id} initial={{ opacity: 0, y: 9 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }} className="part-detail">
            <div className="info-heading"><span className="panel-kicker">STRUCTURE INSIGHT</span><button className="text-btn" onClick={resetView}>Back to full neuron</button></div>
            <div className="part-icon" style={{ color: part.color, borderColor: `${part.color}66`, background: `${part.color}16` }}><Activity size={24} /></div>
            <h2>{hindi ? part.hindi : part.name}</h2><p className="part-short">{part.short}</p>
            <div className="detail-block"><span className="detail-label">MAIN FUNCTION</span><p>{part.function}</p></div>
            <div className="detail-block"><span className="detail-label">HOW IT WORKS</span><p>{part.how}</p></div>
            <div className="fact-card"><Sparkles size={16} /><div><b>Did you know?</b><p>{part.fact}</p></div></div>
            <button className="outline-wide" onClick={() => { setPlaying(true); setTab('explore') }}><Zap size={15} /> Animate signal</button>
          </motion.div> : tab === 'pathway' ? <motion.div key="pathway" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pathway-panel">
            <span className="panel-kicker">SIGNAL TRANSMISSION</span><h2>How a neuron communicates</h2>
            <p className="muted">Move through the stages of a neural message.</p>
            <div className="step-list">{signalSteps.map((s, i) => <button key={s.title} className={`step-item ${step === i ? 'current' : ''}`} onClick={() => setStep(i)}>
              <span className="step-number">{String(i + 1).padStart(2, '0')}</span><span><b>{s.title}</b><small>{hindi ? s.hindi : s.detail}</small></span><ChevronRight size={16} />
            </button>)}</div>
            <div className="step-controls"><button className="outline-wide" onClick={() => setStep(v => Math.max(0, v - 1))}>Previous</button><button className="play-btn" onClick={() => setStep(v => (v + 1) % signalSteps.length)}>Next step <ChevronRight size={14} /></button></div>
          </motion.div> : tab === 'synapse' ? <motion.div key="synapse" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <span className="panel-kicker">SYNAPSE EXPLORER</span><h2>From electrical to chemical</h2>
            <p className="muted">At a typical chemical synapse, the message crosses the gap using neurotransmitters.</p>
            <div className="synapse-flow"><div className="synapse-node">Presynaptic<br />terminal</div><div className="cleft"><span>•• • •</span><small>Synaptic cleft</small></div><div className="synapse-node target">Postsynaptic<br />cell</div></div>
            <div className="detail-block"><span className="detail-label">1 · ARRIVAL</span><p>An action potential reaches the presynaptic terminal.</p></div>
            <div className="detail-block"><span className="detail-label">2 · RELEASE</span><p>Calcium entry helps synaptic vesicles release neurotransmitter.</p></div>
            <div className="detail-block"><span className="detail-label">3 · RECEPTION</span><p>Neurotransmitter binds to receptors on the postsynaptic membrane.</p></div>
          </motion.div> : <motion.div key="overview" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <span className="panel-kicker">EXPLORE THE ANATOMY</span><h2>{hindi ? 'न्यूरॉन के भाग' : 'Neuron structures'}</h2>
            <p className="muted">Select any structure in the 3D model or use this list.</p>
            <div className="part-list">{neuronParts.map(p => <button key={p.id} className={`part-row ${selected === p.id ? 'chosen' : ''}`} onClick={() => setSelected(p.id)}>
              <span className="part-dot" style={{ background: p.color, boxShadow: `0 0 12px ${p.color}66` }} />
              <span><b>{hindi ? p.hindi : p.name}</b><small>{p.short}</small></span><ChevronRight size={15} />
            </button>)}</div>
          </motion.div>}
        </AnimatePresence>
      </aside>
    </div>

    <footer className="bottom-note">
      <div><BookOpen size={15} /><span>LEARNING MODE</span><b>Explore • Understand • Remember</b></div>
      <p>Educational visualization — simplified model, not to scale.</p>
      <p className="credit">Made by Ahtasam Alam</p>
    </footer>
  </main>
}
