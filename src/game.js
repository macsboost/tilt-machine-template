// Starter game. Replace everything in this file with your own game.
// Rules that keep it working in Tilt Arcade are in AGENTS.md.
const canvas = document.getElementById('screen'), c = canvas.getContext('2d')
const tilt = window.tilt // undefined outside the arcade, so every call is guarded
const game = { angle: 0, score: 0, hits: 0, started: false, over: false, flash: 0 }
let audio = null, hit = null

async function sound() {
  if (audio) return
  audio = new AudioContext()
  // Opened straight from disk the file cannot be fetched. The game still plays, silently.
  try { hit = await audio.decodeAudioData(await (await fetch('hit.ogg')).arrayBuffer()) } catch {}
}
function press() {
  sound()
  if (game.over) return
  if (!game.started) { game.started = true; tilt?.start(); return }
  const near = Math.abs(Math.sin(game.angle)) < 0.25 && Math.cos(game.angle) > 0
  if (near) {
    game.score += 100; game.hits++; game.flash = 1
    if (hit) { const node = audio.createBufferSource(); node.buffer = hit; node.connect(audio.destination); node.start() }
  } else game.score = Math.max(0, game.score - 50)
  tilt?.score(game.score)
  if (game.hits >= 10) { game.over = true; tilt?.gameOver(game.score) }
}
addEventListener('keydown', e => { if (e.code === 'Space' && !e.repeat) press() })
canvas.addEventListener('pointerdown', press)
let lastA = false, before = 0
function frame(now) {
  const dt = Math.min(0.1, (now - before) / 1000 || 0)
  before = now
  const a = !!navigator.getGamepads?.()[0]?.buttons[0]?.pressed
  if (a && !lastA) press()
  lastA = a
  if (game.started && !game.over) game.angle += dt * (2 + game.hits * 0.3)
  game.flash = Math.max(0, game.flash - dt * 3)
  c.fillStyle = '#080c22'; c.fillRect(0, 0, 1280, 720)
  c.strokeStyle = '#2463d4'; c.lineWidth = 10; c.beginPath(); c.arc(640, 330, 200, 0, Math.PI * 2); c.stroke()
  c.fillStyle = game.flash ? '#ffffff' : '#90ffb7'; c.fillRect(820, 300, 60, 60)
  c.fillStyle = '#ffffff'; c.beginPath(); c.arc(640 + Math.cos(game.angle) * 200, 330 + Math.sin(game.angle) * 200, 24, 0, Math.PI * 2); c.fill()
  c.textAlign = 'center'; c.font = 'bold 54px sans-serif'
  c.fillText(game.over ? 'FINAL ' + game.score : game.started ? String(game.score) : 'PRESS SPACE OR TAP', 640, 660)
  requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
