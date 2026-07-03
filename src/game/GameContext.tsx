import React, { createContext, useContext, useState, useCallback } from 'react'
import { playRollSound, playMoveSound, playWinSound } from '../audio/AudioManager'
import { v4 as uuidv4 } from 'uuid'

type Player = {
  id: string
  name: string
  color: string
  pieces: number[] // positions indices, -1 = at home
}

type GameState = {
  players: Player[]
  currentIndex: number
  lastRoll: number | null
  isRolling: boolean
  currentPlayer: Player
}

type ContextValue = {
  state: GameState
  rollDice: () => Promise<number>
  movePiece: (playerId: string, pieceIndex: number, steps: number) => void
  nextTurn: () => void
  resetGame: () => void
}

const defaultPlayers: Player[] = [
  { id: 'p1', name: 'Rojo', color: '#ef4444', pieces: [-1,-1,-1,-1] },
  { id: 'p2', name: 'Azul', color: '#3b82f6', pieces: [-1,-1,-1,-1] },
  { id: 'p3', name: 'Amarillo', color: '#f59e0b', pieces: [-1,-1,-1,-1] },
  { id: 'p4', name: 'Verde', color: '#10b981', pieces: [-1,-1,-1,-1] }
]

const GameContext = createContext<ContextValue | undefined>(undefined)

export function GameProvider({children}:{children:React.ReactNode}){
  const [players, setPlayers] = useState<Player[]>(defaultPlayers)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [lastRoll, setLastRoll] = useState<number | null>(null)
  const [isRolling, setIsRolling] = useState(false)

  const currentPlayer = players[currentIndex]

  const rollDice = useCallback(async () => {
    if (isRolling) return Promise.reject('Rolling in progress')
    setIsRolling(true)
    // trigger audio
    playRollSound()
    // dice animation done in Dice3D; but GameContext returns a promise pattern:
    const rand = Math.floor(Math.random()*6) + 1
    // small delay to simulate animation (Dice3D has its own)
    await new Promise(res => setTimeout(res, 950))
    setLastRoll(rand)
    setIsRolling(false)
    return rand
  }, [isRolling])

  const movePiece = useCallback((playerId:string, pieceIndex:number, steps:number) => {
    setPlayers(prev => prev.map(p => {
      if (p.id !== playerId) return p
      const pieces = [...p.pieces]
      const pos = pieces[pieceIndex]
      // simplified movement: -1 -> 0 if enters board, else pos + steps
      if (pos === -1 && steps === 6) {
        pieces[pieceIndex] = 0
      } else if (pos >= 0) {
        pieces[pieceIndex] = pos + steps
      }
      return {...p, pieces}
    }))
    playMoveSound()
  }, [])

  const nextTurn = useCallback(() => {
    setCurrentIndex(i => (i + 1) % players.length)
  }, [players.length])

  const resetGame = useCallback(() => {
    setPlayers(defaultPlayers)
    setCurrentIndex(0)
    setLastRoll(null)
  }, [])

  return (
    <GameContext.Provider value={{
      state: { players, currentIndex, lastRoll, isRolling, currentPlayer },
      rollDice, movePiece, nextTurn, resetGame
    }}>
      {children}
    </GameContext.Provider>
  )
}

export function useGame(){
  const ctx = useContext(GameContext)
  if (!ctx) throw new Error('useGame must be inside GameProvider')
  return ctx
}
