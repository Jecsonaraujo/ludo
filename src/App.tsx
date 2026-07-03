import React from 'react'
import Board from './components/Board'
import PlayerHUD from './components/PlayerHUD'
import Dice3D from './components/Dice3D'
import Controls from './components/Controls'
import { useGame } from './game/GameContext'

export default function App(){
  const { state } = useGame()
  return (
    <div className="app">
      <div className="header">
        <div className="title">Ludo — Revamp</div>
        <div className="title" style={{fontSize:12}}>Turno: {state.currentPlayer.name}</div>
      </div>

      <div className="layout">
        <div className="board-panel">
          <Board />
        </div>

        <div className="side-panel">
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
            <div>
              <strong>Jugadores</strong>
            </div>
            <div style={{fontSize:12,color:'var(--muted)'}}>Hotseat local</div>
          </div>

          <div style={{marginTop:8}}>
            {state.players.map(p => <PlayerHUD key={p.id} player={p} />)}
          </div>

          <div style={{marginTop:12}}>
            <strong>Dados</strong>
            <div style={{display:'flex',gap:12,alignItems:'center',marginTop:8}}>
              <div className="dice-viewport">
                <Dice3D />
              </div>
              <div>
                <Controls />
              </div>
            </div>
          </div>

          <div className="footer">
            Proyecto reestructurado — Dados 3D, audio, animaciones y lógica centralizada.
          </div>
        </div>
      </div>
    </div>
  )
}
