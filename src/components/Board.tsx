import React from 'react'
import { useGame } from '../game/GameContext'

export default function Board(){
  const { state } = useGame()
  // Visual placeholder board: grid with token positions
  const positions = new Array(52).fill(0).map((_,i)=>i)
  return (
    <div style={{display:'grid',gridTemplateColumns:'repeat(13,1fr)',gap:6,alignItems:'center',justifyItems:'center'}}>
      {/* We will render a simple board placeholder: show first 52 positions in a circle-like layout */}
      {positions.map(i => (
        <div key={i} style={{width:40,height:40,background:'rgba(255,255,255,0.03)',borderRadius:6,display:'flex',alignItems:'center',justifyContent:'center',position:'relative'}}>
          <div style={{fontSize:10,color:'var(--muted)'}}>{i}</div>
          {/* Show tokens that sit on that position */}
          <div style={{position:'absolute',bottom:4,left:4,display:'flex',gap:4}}>
            {state.players.map((p:any)=>p.pieces.map((pos:number,idx:number)=> pos===i ? <div key={p.id+'-'+idx} className="piece" style={{background:p.color}} title={`${p.name} #${idx+1}`}></div> : null))}
          </div>
        </div>
      ))}
    </div>
  )
}
