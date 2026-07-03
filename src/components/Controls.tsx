import React, { useState } from 'react'
import { useGame } from '../game/GameContext'
import { useDiceRef } from './Dice3D'

export default function Controls(){
  const { state, rollDice, nextTurn } = useGame()
  const [rolling, setRolling] = useState(false)
  const diceRef = useDiceRef()

  async function handleRoll(){
    if (rolling) return
    setRolling(true)
    try{
      // Trigger dice component animation and also game context roll
      const visual = diceRef?.current?.rollVisual()
      const resultPromise = rollDice()
      // wait both
      const [res] = await Promise.all([resultPromise, visual])
      // visual and logic are synced by random in GameContext; if you prefer, pass seed
      setRolling(false)
    }catch(e){
      setRolling(false)
      console.error(e)
    }
  }

  return (
    <div style={{display:'flex',flexDirection:'column',gap:8}}>
      <button className="btn" onClick={handleRoll} disabled={state.isRolling || rolling}>
        Lanzar dado
      </button>
      <button className="btn secondary" onClick={() => nextTurn()}>Siguiente turno</button>
      <div style={{marginTop:8,fontSize:13,color:'var(--muted)'}}>Último valor: {state.lastRoll ?? '-'}</div>
    </div>
  )
}
