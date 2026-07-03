import React from 'react'

export default function PlayerHUD({player}:{player:any}){
  return (
    <div className="hud-player">
      <div style={{width:36,height:36,display:'flex',alignItems:'center',justifyContent:'center',borderRadius:10,background:player.color}}>
        <div style={{fontWeight:700,color:'#000'}}>{player.name.charAt(0)}</div>
      </div>
      <div>
        <div style={{fontWeight:700}}>{player.name}</div>
        <div className="piece-label">Fichas en tablero: {player.pieces.filter((p:number)=>p>=0).length}</div>
      </div>
    </div>
  )
}
