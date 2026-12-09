import { useState, useRef } from 'react'
import { useParams } from 'react-router'
import { cases, rarityChances } from '../data/cases'
import { createAudio, playTick, playWin } from '../sound'

const ITEM_WIDTH = 140 // Kartenbreite 130 + 2 mal 5 Abstand (siehe CSS)
const REEL_LENGTH = 50 // Karten in der Reihe
const WIN_INDEX = 42 // an dieser Stelle liegt der gezogene Skin
const SPIN_MS = 6000 // Dauer der Animation

function drawRarity() {
  const roll = Math.random() * 100
  let sum = 0

  for (const r of rarityChances) {
    sum += r.chance
    if (roll < sum) return r.rarity
  }

  return rarityChances[0].rarity
}

function drawSkin(skins) {
  const rarity = drawRarity()
  const pool = skins.filter((s) => s.rarity === rarity)
  const index = Math.floor(Math.random() * pool.length)

  return pool[index]
}

// "AK-47 | Redline" wird zu { weapon: "AK-47", finish: "Redline" }
function splitName(name) {
  const [weapon, finish] = name.split(' | ')
  return { weapon, finish }
}

export default function CaseDetail() {
  const { id } = useParams()
  const [drawnSkin, setDrawnSkin] = useState(null)
  const [reel, setReel] = useState([])
  const [target, setTarget] = useState(0)
  const [spinning, setSpinning] = useState(false)
  const [busy, setBusy] = useState(false)
  const [soundOn, setSoundOn] = useState(true)
  const [error, setError] = useState('')

  const windowRef = useRef(null)
  const reelRef = useRef(null)
  const audioRef = useRef(null)
  const soundOnRef = useRef(true)

  const currentCase = cases.find((c) => c.id === id)

  if (!currentCase) {
    return <p className="status">Case not found</p>
  }

  const regularSkins = currentCase.skins.filter(
    (s) => s.rarity !== 'Rare Special Item'
  )
  const hasRare = currentCase.skins.some(
    (s) => s.rarity === 'Rare Special Item'
  )

  function toggleSound() {
    const next = !soundOn
    setSoundOn(next)
    soundOnRef.current = next
  }

  async function saveSkin(skin) {
    const newItem = {
      name: skin.name,
      rarity: skin.rarity,
      color: skin.color,
      image: skin.image,
      caseName: currentCase.name,
      openedAt: new Date().toISOString(),
      note: '',
    }

    const response = await fetch('http://localhost:3000/inventory', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newItem),
    })

    if (!response.ok) {
      throw new Error('Could not save skin')
    }
  }

  // Jedes Mal, wenn eine neue Karte an der Markierung vorbeigeht, gibt es einen Klick
  function trackTicks() {
    const start = performance.now()
    let lastSlot = -1

    function frame() {
      const el = reelRef.current
      const win = windowRef.current
      if (!el || !win) return

      const x = -new DOMMatrix(getComputedStyle(el).transform).m41
      const slot = Math.floor((x + win.offsetWidth / 2) / ITEM_WIDTH)

      if (slot !== lastSlot) {
        lastSlot = slot
        if (soundOnRef.current) playTick(audioRef.current)
      }

      if (performance.now() - start < SPIN_MS) {
        requestAnimationFrame(frame)
      }
    }

    requestAnimationFrame(frame)
  }

  function startSpin(skin) {
    // Reihe aus zufälligen Skins, der echte Gewinner liegt an WIN_INDEX
    const newReel = Array.from({ length: REEL_LENGTH }, () => {
      const i = Math.floor(Math.random() * currentCase.skins.length)
      return currentCase.skins[i]
    })
    newReel[WIN_INDEX] = skin

    // so weit muss die Reihe nach links, damit der Gewinner unter der Markierung liegt
    const centerOffset = windowRef.current.offsetWidth / 2
    const jitter = (Math.random() - 0.5) * ITEM_WIDTH * 0.7
    const distance =
      WIN_INDEX * ITEM_WIDTH + ITEM_WIDTH / 2 - centerOffset + jitter

    setDrawnSkin(null)
    setSpinning(false) // Reihe springt ohne Animation an den Start
    setReel(newReel)
    setTarget(distance)

    // kurz warten, damit der Start gezeichnet wird, dann fährt die Reihe los
    setTimeout(() => {
      setSpinning(true)
      trackTicks()
    }, 100)

    // nach der Animation das Ergebnis zeigen
    setTimeout(() => {
      setDrawnSkin(skin)
      setBusy(false)
      if (soundOnRef.current && windowRef.current) {
        playWin(audioRef.current, skin.rarity)
      }
    }, SPIN_MS + 200)
  }

  async function handleOpen() {
    if (busy) return
    setBusy(true)
    setError('')

    if (!audioRef.current) {
      audioRef.current = createAudio()
    }

    const skin = drawSkin(currentCase.skins)

    try {
      await saveSkin(skin)
    } catch {
      setError('Could not save skin. Is the server running?')
      setBusy(false)
      return
    }

    startSpin(skin)
  }

  return (
    <div>
      <div className="unlock-hero">
        <h1>Unlock Container</h1>
        <p>Unlock {currentCase.name}</p>

        <img
          className="unlock-case"
          src={currentCase.image}
          alt={currentCase.name}
        />

        <div className="unlock-buttons">
          <button onClick={handleOpen} disabled={busy}>
            {busy ? 'Opening...' : 'Unlock container'}
          </button>
          <button className="secondary" onClick={toggleSound}>
            {soundOn ? 'Sound: on' : 'Sound: off'}
          </button>
        </div>

        {error && <p className="error">{error}</p>}
      </div>

      <div
        ref={windowRef}
        className={`reel-window ${reel.length > 0 ? 'show' : ''}`}
      >
        <div className="reel-marker" />
        <div
          ref={reelRef}
          className="reel"
          style={{
            transform: `translateX(${spinning ? -target : 0}px)`,
            transition: spinning
              ? `transform ${SPIN_MS}ms cubic-bezier(0.1, 0.7, 0.1, 1)`
              : 'none',
          }}
        >
          {reel.map((item, index) => (
            <div
              key={index}
              className="reel-item"
              style={{ borderBottomColor: item.color }}
            >
              <img src={item.image} alt={item.name} />
              <p className="skin-weapon">{splitName(item.name).weapon}</p>
            </div>
          ))}
        </div>
      </div>

      {drawnSkin && (
        <div
          className="drawn-result"
          style={{
            borderColor: drawnSkin.color,
            boxShadow: `0 0 30px ${drawnSkin.color}`,
          }}
        >
          <h2>You got:</h2>
          <img src={drawnSkin.image} alt={drawnSkin.name} />
          <p className="skin-weapon">{drawnSkin.name}</p>
          <p className="skin-finish">{drawnSkin.rarity}</p>
        </div>
      )}

      <p className="contains">Contains one of the following:</p>

      <div className="skin-row">
        {regularSkins.map((skin) => {
          const { weapon, finish } = splitName(skin.name)
          return (
            <div
              key={skin.id}
              className="skin-tile"
              style={{ borderBottomColor: skin.color }}
            >
              <img src={skin.image} alt={skin.name} />
              <p className="skin-weapon">{weapon}</p>
              <p className="skin-finish">{finish}</p>
            </div>
          )
        })}

        {hasRare && (
          <div className="skin-tile rare">
            <div className="rare-icon">?</div>
            <p className="skin-weapon">★ Rare Special Item ★</p>
          </div>
        )}
      </div>
    </div>
  )
}