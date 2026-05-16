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

  const getMedal = (index: number) => {
    if (index === 0) return '🥇'
    if (index === 1) return '🥈'
    if (index === 2) return '🥉'
    return `#${index + 1}`
  }

  // === LANDING STATE ===
  if (gameState === 'landing') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        <div className="max-w-lg w-full text-center">
          <div className="animate-float mb-6">
            <span className="text-6xl">🏠</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-3 leading-tight">
            Real or Fake?
          </h1>
          <p className="text-lg font-semibold text-primary mb-2">
            Flent Tenant Complaints Edition
          </p>
          <p className="text-muted mb-8 text-base">
            We get some wild maintenance tickets. Can you tell which ones are real complaints from actual tenants and which ones we totally made up?
          </p>

          <button
            onClick={() => setGameState('name')}
            className="inline-flex items-center justify-center px-8 h-[52px] bg-primary text-white font-bold text-lg rounded-[16px] hover:opacity-90 transition-all duration-150 cursor-pointer"
            style={{ boxShadow: '-3px 3px 0px 0px rgba(0,0,0,1)' }}
          >
            Start Game 🎮
          </button>

          {/* Leaderboard */}
          {leaderboard.length > 0 && (
            <div className="mt-12 bg-white rounded-[24px] border border-border p-6 text-left">
              <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                🏆 Leaderboard
              </h2>
              <div className="space-y-2">
                {leaderboard.map((entry, i) => (
                  <div
                    key={entry.id}
                    className="flex items-center justify-between py-2 px-3 rounded-xl"
                    style={{
                      backgroundColor: i < 3 ? ['#CFF0E9', '#FFF4C3', '#FFE2D8'][i] : 'transparent',
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold w-8">{getMedal(i)}</span>
                      <span className="font-semibold text-foreground text-sm">{entry.player_name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-primary">{entry.score}/{entry.total_questions}</span>
                      {entry.time_seconds && (
                        <span className="text-xs text-muted">{formatTime(entry.time_seconds)}</span>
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
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        <div className="max-w-md w-full text-center animate-pop-in">
          <span className="text-5xl mb-4 block">✍️</span>
          <h2 className="text-2xl font-bold text-foreground mb-2">What&apos;s your name?</h2>
          <p className="text-muted mb-6">So we can put you on the leaderboard when you crush it.</p>
          <input
            type="text"
            value={playerName}
            onChange={e => setPlayerName(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && playerName.trim()) startGame() }}
            placeholder="Enter your name..."
            className="w-full h-[52px] px-5 rounded-[16px] border border-border bg-white text-foreground font-medium text-base focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-150 mb-4"
            autoFocus
          />
          <button
            onClick={startGame}
            disabled={!playerName.trim()}
            className="inline-flex items-center justify-center px-8 h-[52px] bg-primary text-white font-bold text-lg rounded-[16px] hover:opacity-90 transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            style={{ boxShadow: '-3px 3px 0px 0px rgba(0,0,0,1)' }}
          >
            Let&apos;s Go! 🚀
          </button>
        </div>
      </div>
    )
  }

  // === PLAYING STATE ===
  if (gameState === 'playing') {
    const current = gameComplaints[currentRound]
    return (
      <div className="flex-1 flex flex-col items-center px-4 py-6">
        {/* Top bar */}
        <div className="max-w-lg w-full flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-primary bg-pastel-green px-3 py-1 rounded-full">
              Score: {score}
            </span>
          </div>
          <div className="text-sm font-semibold text-muted">
            ⏱️ {formatTime(timer)}
          </div>
        </div>

        {/* Progress bar */}
        <div className="max-w-lg w-full mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-muted">Question {currentRound + 1} of {TOTAL_ROUNDS}</span>
            <span className="text-xs font-semibold text-muted">{Math.round(((currentRound + 1) / TOTAL_ROUNDS) * 100)}%</span>
          </div>
          <div className="w-full h-2 bg-border rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-300"
              style={{ width: `${((currentRound + 1) / TOTAL_ROUNDS) * 100}%` }}
            />
          </div>
        </div>

        {/* Flashcard */}
        <div className="max-w-lg w-full flex-1 flex flex-col items-center justify-center">
          <div
            className={`relative w-full bg-white rounded-[24px] border border-border p-8 ${
              animatingOut ? 'animate-slide-out' : 'animate-slide-in'
            } ${lastAnswer === 'wrong' ? 'animate-shake' : ''}`}
            style={{ boxShadow: '0px 4px 24px rgba(0,0,0,0.06)' }}
          >
            {showConfetti && <ConfettiEffect />}

            <div className="text-center mb-6">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-pastel-yellow text-lg mb-4">
                🎫
              </span>
              <p className="text-lg md:text-xl font-semibold text-foreground leading-relaxed">
                &ldquo;{current.text}&rdquo;
              </p>
            </div>

            {/* Answer feedback */}
            {answered && (
              <div className={`animate-pop-in text-center mb-4 p-4 rounded-[16px] ${
                lastAnswer === 'correct' ? 'bg-pastel-green' : 'bg-pastel-coral'
              }`}>
                <p className="text-2xl mb-1">
                  {lastAnswer === 'correct' ? '🎉 Correct!' : '😅 Nope!'}
                </p>
                <p className="text-sm font-medium text-foreground">
                  This was <span className="font-bold">{current.isReal ? 'REAL' : 'FAKE'}</span>
                </p>
                {lastAnswer === 'correct' && current.isReal && (current.raisedBy || current.pid) && (
                  <div className="mt-2 inline-flex items-center gap-2 bg-white/60 px-3 py-1.5 rounded-full">
                    <span className="text-xs font-semibold text-primary">
                      Raised by {current.raisedBy}{current.pid ? ` · ${current.pid}` : ''}
                    </span>
                  </div>
                )}
                {current.context && (
                  <p className="text-sm text-muted mt-2">{current.context}</p>
                )}
              </div>
            )}

            {/* Buttons */}
            {!answered ? (
              <div className="flex gap-4 justify-center">
                <button
                  onClick={() => handleAnswer(true)}
                  className="flex-1 h-[52px] bg-primary text-white font-bold text-base rounded-[16px] hover:opacity-90 transition-all duration-150 cursor-pointer"
                  style={{ boxShadow: '-3px 3px 0px 0px rgba(0,0,0,1)' }}
                >
                  REAL 🏠
                </button>
                <button
                  onClick={() => handleAnswer(false)}
                  className="flex-1 h-[52px] bg-accent text-white font-bold text-base rounded-[16px] hover:opacity-90 transition-all duration-150 cursor-pointer"
                  style={{ boxShadow: '-3px 3px 0px 0px rgba(0,0,0,1)' }}
                >
                  FAKE 🤥
                </button>
              </div>
            ) : (
              <div className="flex justify-center">
                <button
                  onClick={nextRound}
                  disabled={submittingScore}
                  className="px-8 h-[44px] bg-foreground text-white font-semibold text-sm rounded-[16px] hover:opacity-90 transition-all duration-150 cursor-pointer disabled:opacity-60"
                  style={{ boxShadow: '-3px 3px 0px 0px rgba(0,0,0,0.3)' }}
                >
                  {currentRound + 1 >= TOTAL_ROUNDS ? (submittingScore ? 'Saving...' : 'See Results →') : 'Next →'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  // === RESULTS STATE ===
  if (gameState === 'results') {
    const percentage = Math.round((score / TOTAL_ROUNDS) * 100)
    let emoji = '🤔'
    let message = 'Not bad!'
    if (percentage >= 90) { emoji = '🧠'; message = 'Tenant complaint GENIUS!' }
    else if (percentage >= 70) { emoji = '🔥'; message = 'Impressive! You know tenants well.' }
    else if (percentage >= 50) { emoji = '😏'; message = 'Decent! Some tricky ones in there.' }
    else { emoji = '😬'; message = 'Tenants are unpredictable, huh?' }

    return (
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        <div className="max-w-lg w-full text-center animate-pop-in">
          <span className="text-6xl mb-4 block">{emoji}</span>
          <h2 className="text-3xl font-extrabold text-foreground mb-2">Game Over!</h2>
          <p className="text-lg text-muted mb-6">{message}</p>

          <div className="bg-white rounded-[24px] border border-border p-6 mb-6" style={{ boxShadow: '0px 4px 24px rgba(0,0,0,0.06)' }}>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <p className="text-3xl font-extrabold text-primary">{score}</p>
                <p className="text-xs text-muted font-medium mt-1">Correct</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-extrabold text-accent">{TOTAL_ROUNDS - score}</p>
                <p className="text-xs text-muted font-medium mt-1">Wrong</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-extrabold text-foreground">{formatTime(timer)}</p>
                <p className="text-xs text-muted font-medium mt-1">Time</p>
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              setGameState('landing')
              fetchLeaderboard()
            }}
            className="inline-flex items-center justify-center px-8 h-[52px] bg-primary text-white font-bold text-lg rounded-[16px] hover:opacity-90 transition-all duration-150 cursor-pointer"
            style={{ boxShadow: '-3px 3px 0px 0px rgba(0,0,0,1)' }}
          >
            Play Again 🔄
          </button>

          {/* Leaderboard */}
          {leaderboard.length > 0 && (
            <div className="mt-8 bg-white rounded-[24px] border border-border p-6 text-left">
              <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                🏆 Leaderboard
              </h2>
              <div className="space-y-2">
                {leaderboard.map((entry, i) => (
                  <div
                    key={entry.id}
                    className={`flex items-center justify-between py-2 px-3 rounded-xl ${
                      entry.player_name === playerName && entry.score === score ? 'ring-2 ring-primary' : ''
                    }`}
                    style={{
                      backgroundColor: i < 3 ? ['#CFF0E9', '#FFF4C3', '#FFE2D8'][i] : 'transparent',
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold w-8">{getMedal(i)}</span>
                      <span className="font-semibold text-foreground text-sm">{entry.player_name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-primary">{entry.score}/{entry.total_questions}</span>
                      {entry.time_seconds && (
                        <span className="text-xs text-muted">{formatTime(entry.time_seconds)}</span>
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

  return null
}
