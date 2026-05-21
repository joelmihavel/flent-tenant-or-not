'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { complaints, Complaint } from '@/data/complaints'
import { supabase } from '@/lib/supabase'

type GameState = 'landing' | 'name' | 'playing' | 'results'
type LeaderboardEntry = {
  id: number
  player_name: string
  score: number
  total_questions: number
  time_seconds: number | null
  created_at: string
}

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

function ConfettiEffect() {
  const colors = ['#008E75', '#FF9A6D', '#FFE3EE', '#FFF4C3', '#DAD7F4', '#CFF0E9']
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="confetti-piece"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${50 + Math.random() * 30}%`,
            backgroundColor: colors[Math.floor(Math.random() * colors.length)],
            animationDelay: `${Math.random() * 0.3}s`,
            animationDuration: `${0.8 + Math.random() * 0.5}s`,
            transform: `rotate(${Math.random() * 360}deg)`,
            width: `${6 + Math.random() * 8}px`,
            height: `${6 + Math.random() * 8}px`,
            borderRadius: Math.random() > 0.5 ? '50%' : '2px',
          }}
        />
      ))}
    </div>
  )
}

export default function GamePage() {
  const [gameState, setGameState] = useState<GameState>('landing')
  const [playerName, setPlayerName] = useState('')
  const [currentRound, setCurrentRound] = useState(0)
  const [score, setScore] = useState(0)
  const [gameComplaints, setGameComplaints] = useState<Complaint[]>([])
  const [answered, setAnswered] = useState(false)
  const [lastAnswer, setLastAnswer] = useState<'correct' | 'wrong' | null>(null)
  const [timer, setTimer] = useState(0)
  const [isTimerRunning, setIsTimerRunning] = useState(false)
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([])
  const [animatingOut, setAnimatingOut] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [submittingScore, setSubmittingScore] = useState(false)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const TOTAL_ROUNDS = 15

  // Fetch leaderboard
  const fetchLeaderboard = useCallback(async () => {
    const { data } = await supabase
      .from('leaderboard')
      .select('*')
      .order('score', { ascending: false })
      .order('time_seconds', { ascending: true })
      .limit(10)
    if (data) setLeaderboard(data)
  }, [])

  useEffect(() => {
    fetchLeaderboard()
  }, [fetchLeaderboard])

  // Timer
  useEffect(() => {
    if (isTimerRunning) {
      timerRef.current = setInterval(() => {
        setTimer(t => t + 1)
      }, 1000)
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [isTimerRunning])

  const startGame = () => {
    const shuffled = shuffleArray(complaints)
    setGameComplaints(shuffled.slice(0, TOTAL_ROUNDS))
    setCurrentRound(0)
    setScore(0)
    setTimer(0)
    setAnswered(false)
    setLastAnswer(null)
    setIsTimerRunning(true)
    setGameState('playing')
  }

  const handleAnswer = (guessedReal: boolean) => {
    if (answered) return
    const current = gameComplaints[currentRound]
    const isCorrect = guessedReal === current.isReal
    setAnswered(true)
    setLastAnswer(isCorrect ? 'correct' : 'wrong')
    if (isCorrect) {
      setScore(s => s + 1)
      setShowConfetti(true)
      setTimeout(() => setShowConfetti(false), 1200)
    }
  }

  const nextRound = async () => {
    if (currentRound + 1 >= TOTAL_ROUNDS) {
      setIsTimerRunning(false)
      setSubmittingScore(true)
      await supabase.from('leaderboard').insert({
        player_name: playerName,
        score: score,
        total_questions: TOTAL_ROUNDS,
        time_seconds: timer,
      })
      await fetchLeaderboard()
      setSubmittingScore(false)
      setGameState('results')
      return
    }
    setAnimatingOut(true)
    setTimeout(() => {
      setCurrentRound(r => r + 1)
      setAnswered(false)
      setLastAnswer(null)
      setAnimatingOut(false)
    }, 300)
  }

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  // === LANDING STATE ===
  if (gameState === 'landing') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center" style={{ padding: 'clamp(20px, 4vw, 40px)' }}>
        <div style={{ width: '100%', maxWidth: 640, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          {/* Title */}
          <h1
            className="animate-slide-in"
            style={{
              fontSize: 'clamp(36px, 8vw, 56px)',
              fontWeight: 500,
              color: '#15102E',
              margin: '0 0 16px',
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              textAlign: 'center',
              fontFamily: "'Zin Display Condensed', 'Plus Jakarta Sans', sans-serif",
            }}
          >
            Real or Fake?
          </h1>

          {/* Subtitle */}
          <p style={{
            fontSize: 'clamp(14px, 2.5vw, 17px)',
            color: '#8C8C8C',
            margin: '0 0 40px',
            lineHeight: 1.65,
            textAlign: 'center',
            maxWidth: 480,
          }}>
            We get some wild maintenance tickets. Can you tell which ones are real complaints from actual tenants and which ones we totally made up?
          </p>

          {/* CTA */}
          <button
            onClick={() => setGameState('name')}
            className="cursor-pointer transition-all duration-150 hover:scale-[1.03]"
            style={{
              height: 56,
              padding: '0 48px',
              background: '#15102E',
              color: '#fff',
              border: '1px solid #fff',
              borderRadius: 16,
              fontSize: 16,
              fontWeight: 600,
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              boxShadow: '-3px 3px 0px 0px rgba(0,0,0,1)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            Start Game
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {/* Leaderboard */}
          {leaderboard.length > 0 && (
            <div className="w-full" style={{ maxWidth: 520, marginTop: 56 }}>
              <div style={{ background: '#fff', borderRadius: 24, border: '1px solid #e6e6e6', overflow: 'hidden' }}>
                {leaderboard.map((entry, i) => (
                  <div
                    key={entry.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '14px 20px',
                      borderBottom: i < leaderboard.length - 1 ? '1px solid #f0efeb' : 'none',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                      <div style={{
                        width: 32,
                        height: 32,
                        borderRadius: '50%',
                        background: i < 3 ? ['#CFF0E9', '#FFF4C3', '#FFE2D8'][i] : '#f5f5f3',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: i < 3 ? 14 : 12,
                        fontWeight: 700,
                        color: i < 3 ? ['#008E75', '#9A7A00', '#C64747'][i] : '#8C8C8C',
                        flexShrink: 0,
                      }}>
                        {i < 3 ? ['🥇', '🥈', '🥉'][i] : i + 1}
                      </div>
                      <span style={{ fontSize: 14, fontWeight: 600, color: '#15102E' }}>{entry.player_name}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <span style={{
                        fontSize: 13,
                        fontWeight: 700,
                        color: '#008E75',
                        background: '#CFF0E9',
                        padding: '4px 10px',
                        borderRadius: 200,
                      }}>
                        {entry.score}/{entry.total_questions}
                      </span>
                      {entry.time_seconds != null && (
                        <span style={{ fontSize: 12, color: '#BABABA', fontWeight: 500 }}>{formatTime(entry.time_seconds)}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    )
  }

  // === NAME STATE ===
  if (gameState === 'name') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center" style={{ padding: 'clamp(20px, 4vw, 40px)' }}>
        <div style={{ width: '100%', maxWidth: 480, display: 'flex', flexDirection: 'column', alignItems: 'center' }} className="animate-pop-in">
          <button
            onClick={() => setGameState('landing')}
            className="cursor-pointer transition-all duration-150 hover:opacity-70"
            style={{
              alignSelf: 'flex-start',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              background: 'none',
              border: 'none',
              fontSize: 14,
              fontWeight: 500,
              color: '#8C8C8C',
              marginBottom: 32,
              padding: 0,
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M13 8H3M3 8L7 4M3 8L7 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Back
          </button>
          <span className="text-5xl mb-6 block">✍️</span>
          <h2 style={{
            fontSize: 'clamp(24px, 5vw, 32px)',
            fontWeight: 500,
            color: '#15102E',
            margin: '0 0 8px',
            lineHeight: 1.1,
            letterSpacing: '-0.01em',
            textAlign: 'center',
            fontFamily: "'Zin Display Condensed', 'Plus Jakarta Sans', sans-serif",
          }}>
            What&apos;s your name?
          </h2>
          <p style={{ fontSize: 15, color: '#8C8C8C', margin: '0 0 28px', textAlign: 'center', lineHeight: 1.6 }}>
            So we can put you on the leaderboard when you crush it.
          </p>
          <input
            type="text"
            value={playerName}
            onChange={e => setPlayerName(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && playerName.trim()) startGame() }}
            placeholder="Enter your name..."
            className="w-full h-[52px] px-5 rounded-[16px] border border-border bg-white text-foreground font-medium text-base focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-150 mb-6"
            autoFocus
          />
          <button
            onClick={startGame}
            disabled={!playerName.trim()}
            className="cursor-pointer transition-all duration-150 hover:scale-[1.03] disabled:opacity-40 disabled:cursor-not-allowed"
            style={{
              height: 56,
              padding: '0 48px',
              background: '#15102E',
              color: '#fff',
              border: '1px solid #fff',
              borderRadius: 16,
              fontSize: 16,
              fontWeight: 600,
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              boxShadow: '-3px 3px 0px 0px rgba(0,0,0,1)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            Let&apos;s Go!
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <div style={{ marginTop: 16, fontSize: 12, color: '#BABABA' }}>
            or press <span style={{ fontWeight: 600, color: '#8C8C8C' }}>Enter ↵</span>
          </div>
        </div>
      </div>
    )
  }

  // === PLAYING STATE ===
  if (gameState === 'playing') {
    const current = gameComplaints[currentRound]
    return (
      <div className="flex-1 flex flex-col items-center justify-center" style={{ padding: 'clamp(16px, 3vw, 24px)' }}>
        {/* Stacked card container */}
        <div style={{ maxWidth: 440, width: '100%', position: 'relative' }}>
          {/* Background stacked cards */}
          <div style={{
            position: 'absolute',
            top: 8,
            left: 8,
            right: -8,
            bottom: -8,
            background: '#fff',
            borderRadius: 20,
            border: '1px solid #e6e6e6',
            transform: 'rotate(2deg)',
          }} />
          <div style={{
            position: 'absolute',
            top: 4,
            left: 4,
            right: -4,
            bottom: -4,
            background: '#fff',
            borderRadius: 20,
            border: '1px solid #e6e6e6',
            transform: 'rotate(1deg)',
          }} />

          {/* Main card */}
          <div
            className={`relative ${
              animatingOut ? 'animate-slide-out' : 'animate-slide-in'
            } ${lastAnswer === 'wrong' ? 'animate-shake' : ''}`}
            style={{
              background: '#fff',
              borderRadius: 20,
              border: '1px solid #e6e6e6',
              padding: 'clamp(20px, 5vw, 28px)',
              display: 'flex',
              flexDirection: 'column',
              position: 'relative',
              zIndex: 1,
            }}
          >
            {showConfetti && <ConfettiEffect />}

            {/* Segmented progress bar + score/timer */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
              <div style={{ flex: 1, display: 'flex', gap: 3 }}>
                {Array.from({ length: TOTAL_ROUNDS }).map((_, i) => (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      height: 4,
                      borderRadius: 2,
                      background: i < currentRound ? '#15102E' : i === currentRound ? '#008E75' : '#e6e6e6',
                      transition: 'background 0.3s',
                    }}
                  />
                ))}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                <span style={{ fontSize: 12, fontWeight: 600, color: '#008E75' }}>{score}/{currentRound}</span>
                <span style={{ fontSize: 12, color: '#BABABA' }}>{formatTime(timer)}</span>
              </div>
            </div>

            {/* Question label */}
            <div style={{
              fontSize: 11,
              fontWeight: 700,
              color: '#15102E',
              letterSpacing: '0.08em',
              textTransform: 'uppercase' as const,
              marginBottom: 12,
              fontFamily: 'monospace',
            }}>
              Question {String(currentRound + 1).padStart(2, '0')}
            </div>

            {/* Complaint text */}
            <p style={{
              fontSize: 'clamp(20px, 5vw, 26px)',
              fontWeight: 500,
              color: '#15102E',
              lineHeight: 1.4,
              margin: '0 0 32px',
              fontFamily: "'Zin Display Condensed', 'Plus Jakarta Sans', sans-serif",
            }}>
              &ldquo;{current.text}&rdquo;
            </p>

            {/* Answer feedback */}
            {answered && (
              <div
                className="animate-pop-in"
                style={{
                  padding: '16px 20px',
                  borderRadius: 14,
                  background: lastAnswer === 'correct' ? '#CFF0E9' : '#FFE2D8',
                  marginBottom: 24,
                }}
              >
                <p style={{
                  fontSize: 18,
                  fontWeight: 700,
                  color: lastAnswer === 'correct' ? '#008E75' : '#C64747',
                  margin: '0 0 4px',
                  fontFamily: "'Zin Display Condensed', 'Plus Jakarta Sans', sans-serif",
                }}>
                  {lastAnswer === 'correct' ? 'Correct!' : 'Nope!'}
                </p>
                <p style={{ fontSize: 14, fontWeight: 500, color: '#15102E', margin: 0 }}>
                  This was <span style={{ fontWeight: 700 }}>{current.isReal ? 'REAL' : 'FAKE'}</span>
                </p>
                {current.context && (
                  <p style={{ fontSize: 13, color: '#8C8C8C', marginTop: 8, marginBottom: 0, lineHeight: 1.5 }}>{current.context}</p>
                )}
              </div>
            )}

            {/* Buttons */}
            <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 'auto' }}>
              {!answered ? (
                <>
                  <button
                    onClick={() => handleAnswer(true)}
                    style={{
                      height: 44,
                      padding: '0 28px',
                      background: '#008E75',
                      color: '#fff',
                      border: 'none',
                      borderRadius: 12,
                      fontSize: 15,
                      fontWeight: 600,
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      cursor: 'pointer',
                    }}
                  >
                    Real
                  </button>
                  <button
                    onClick={() => handleAnswer(false)}
                    style={{
                      height: 44,
                      padding: '0 28px',
                      background: '#FF9A6D',
                      color: '#fff',
                      border: 'none',
                      borderRadius: 12,
                      fontSize: 15,
                      fontWeight: 600,
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      cursor: 'pointer',
                    }}
                  >
                    Fake
                  </button>
                </>
              ) : (
                <button
                  onClick={nextRound}
                  disabled={submittingScore}
                  style={{
                    height: 44,
                    padding: '0 28px',
                    background: '#15102E',
                    color: '#fff',
                    border: 'none',
                    borderRadius: 12,
                    fontSize: 15,
                    fontWeight: 600,
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    cursor: 'pointer',
                    opacity: submittingScore ? 0.6 : 1,
                  }}
                >
                  {currentRound + 1 >= TOTAL_ROUNDS ? (submittingScore ? 'Saving...' : 'See Results') : 'Next'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }

  // === RESULTS STATE ===
  if (gameState === 'results') {
    const percentage = Math.round((score / TOTAL_ROUNDS) * 100)
    let heading = 'Good Try!'
    let subtitle = ''
    if (percentage >= 90) { heading = 'Congrats!'; subtitle = `Fantastic job! You answered ${score} out of ${TOTAL_ROUNDS} questions correctly! Keep up the great work!` }
    else if (percentage >= 70) { heading = 'Well Done!'; subtitle = `Impressive! You got ${score} out of ${TOTAL_ROUNDS} right. You really know your tenant complaints!` }
    else if (percentage >= 50) { heading = 'Not Bad!'; subtitle = `You answered ${score} out of ${TOTAL_ROUNDS} correctly. Some tricky ones in there!` }
    else { heading = 'Good Try!'; subtitle = `You got ${score} out of ${TOTAL_ROUNDS} right. Tenants are unpredictable, huh? Give it another shot!` }

    const ringSize = 160
    const strokeWidth = 12
    const radius = (ringSize - strokeWidth) / 2
    const circumference = 2 * Math.PI * radius
    const strokeDashoffset = circumference - (percentage / 100) * circumference

    return (
      <div className="flex-1 flex flex-col items-center justify-center" style={{ padding: 'clamp(20px, 4vw, 40px)' }}>
        <div style={{ width: '100%', maxWidth: 440 }} className="animate-pop-in">
          {/* Card */}
          <div style={{
            background: '#fff',
            borderRadius: 24,
            border: '1px solid #e6e6e6',
            padding: 'clamp(28px, 6vw, 40px) clamp(24px, 5vw, 36px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
          }}>
            {/* Score ring */}
            <div style={{ position: 'relative', width: ringSize, height: ringSize, marginBottom: 28 }}>
              <svg width={ringSize} height={ringSize} style={{ transform: 'rotate(-90deg)' }}>
                <circle
                  cx={ringSize / 2}
                  cy={ringSize / 2}
                  r={radius}
                  fill="none"
                  stroke="#e6e6e6"
                  strokeWidth={strokeWidth}
                />
                <circle
                  cx={ringSize / 2}
                  cy={ringSize / 2}
                  r={radius}
                  fill="none"
                  stroke={percentage >= 70 ? '#008E75' : percentage >= 40 ? '#FF9A6D' : '#C64747'}
                  strokeWidth={strokeWidth}
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  style={{ transition: 'stroke-dashoffset 1s ease' }}
                />
              </svg>
              <div style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <div>
                  <span style={{ fontSize: 36, fontWeight: 800, color: '#15102E', lineHeight: 1 }}>{score}</span>
                  <span style={{ fontSize: 16, fontWeight: 500, color: '#8C8C8C' }}>/{TOTAL_ROUNDS}</span>
                </div>
                <span style={{ fontSize: 12, fontWeight: 600, color: '#008E75', marginTop: 2 }}>Your Score</span>
              </div>
            </div>

            {/* Heading */}
            <h2 style={{
              fontSize: 'clamp(26px, 6vw, 34px)',
              fontWeight: 500,
              color: '#15102E',
              margin: '0 0 8px',
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
              fontFamily: "'Zin Display Condensed', 'Plus Jakarta Sans', sans-serif",
            }}>
              {heading}<br />Your Quiz Is Done!
            </h2>

            <p style={{ fontSize: 14, color: '#8C8C8C', margin: '0 0 20px', lineHeight: 1.6, maxWidth: 320 }}>
              Well done, you&apos;ve completed the quiz! Here&apos;s how you did:
            </p>

            {/* Result pill */}
            <div style={{
              background: '#CFF0E9',
              borderRadius: 200,
              padding: '10px 20px',
              fontSize: 13,
              fontWeight: 600,
              color: '#008E75',
              lineHeight: 1.5,
              marginBottom: 28,
              maxWidth: 320,
            }}>
              {subtitle}
            </div>

            {/* Time */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 28 }}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <circle cx="7" cy="7" r="6" stroke="#BABABA" strokeWidth="1.2" />
                <path d="M7 4V7.5L9 9" stroke="#BABABA" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
              <span style={{ fontSize: 14, fontWeight: 500, color: '#8C8C8C' }}>Completed in {formatTime(timer)}</span>
            </div>

            {/* Play again button */}
            <button
              onClick={() => {
                setGameState('landing')
                fetchLeaderboard()
              }}
              style={{
                height: 48,
                padding: '0 36px',
                background: '#008E75',
                color: '#fff',
                border: 'none',
                borderRadius: 14,
                fontSize: 15,
                fontWeight: 600,
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                cursor: 'pointer',
                width: '100%',
              }}
            >
              Play Again
            </button>
          </div>

          {/* Leaderboard */}
          {leaderboard.length > 0 && (
            <div style={{ marginTop: 32 }}>
              <h2 style={{
                fontFamily: "'Zin Display Condensed', 'Plus Jakarta Sans', sans-serif",
                fontSize: 'clamp(22px, 4vw, 28px)',
                fontWeight: 500,
                color: '#15102E',
                letterSpacing: '-0.01em',
                textAlign: 'center',
                margin: '0 0 16px',
              }}>
                Leaderboard
              </h2>
              <div style={{ background: '#fff', borderRadius: 20, border: '1px solid #e6e6e6', overflow: 'hidden' }}>
                {leaderboard.map((entry, i) => {
                  const isYou = entry.player_name === playerName && entry.score === score
                  return (
                    <div
                      key={entry.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '12px 16px',
                        borderBottom: i < leaderboard.length - 1 ? '1px solid #f0efeb' : 'none',
                        background: isYou ? '#F0FBF8' : 'transparent',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div style={{
                          width: 28,
                          height: 28,
                          borderRadius: '50%',
                          background: i < 3 ? ['#CFF0E9', '#FFF4C3', '#FFE2D8'][i] : '#f5f5f3',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: i < 3 ? 12 : 11,
                          fontWeight: 700,
                          color: i < 3 ? ['#008E75', '#9A7A00', '#C64747'][i] : '#8C8C8C',
                          flexShrink: 0,
                        }}>
                          {i < 3 ? ['🥇', '🥈', '🥉'][i] : i + 1}
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                          <span style={{ fontSize: 13, fontWeight: 600, color: '#15102E' }}>{entry.player_name}</span>
                          {isYou && <span style={{ fontSize: 10, fontWeight: 600, color: '#008E75' }}>That&apos;s you!</span>}
                        </div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <span style={{
                          fontSize: 12,
                          fontWeight: 700,
                          color: '#008E75',
                          background: '#CFF0E9',
                          padding: '3px 8px',
                          borderRadius: 200,
                        }}>
                          {entry.score}/{entry.total_questions}
                        </span>
                        {entry.time_seconds != null && (
                          <span style={{ fontSize: 11, color: '#BABABA', fontWeight: 500 }}>{formatTime(entry.time_seconds)}</span>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    )
  }

  return null
}
