import { Howl } from 'howler'

const sounds = {
  roll: new Howl({ src: ['https://assets.mixkit.co/sfx/preview/mixkit-small-bell-in-a-stall-628.mp3'], volume: 0.5 }),
  move: new Howl({ src: ['https://assets.mixkit.co/sfx/preview/mixkit-game-ball-tap-2073.mp3'], volume: 0.5 }),
  win: new Howl({ src: ['https://assets.mixkit.co/sfx/preview/mixkit-winning-confetti-2017.mp3'], volume: 0.6 })
}

export function playRollSound(){ try{ sounds.roll.play() }catch(e){} }
export function playMoveSound(){ try{ sounds.move.play() }catch(e){} }
export function playWinSound(){ try{ sounds.win.play() }catch(e){} }
