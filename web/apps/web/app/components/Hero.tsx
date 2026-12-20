"use client"

import { useState } from "react"
import {
  ArrowLeftRight,
  CalendarDays,
  Check,
  ChevronDown,
  MapPin,
  ShieldCheck,
  Sparkles,
  TrainFront,
  UsersRound,
} from "lucide-react"

export function Hero() {
  const [from, setFrom] = useState("")
  const [to, setTo] = useState("")

  function swapStations() {
    setFrom(to)
    setTo(from)
  }

  return (
    <main>
      <section aria-labelledby="hero-title" className="hero-section">
        <div className="hero-inner">
          <div className="hero-intro">
            <div className="hero-copy">
              {/* <p className="eyebrow"><span className="eyebrow-dot" /> A better way to get there</p> */}
              <h1 id="hero-title">Travel Smarter,<br />Journey Better.</h1>
              <p className="hero-description">
                Find the right train, book your seat, and look forward to the journey.
                Reliable rail travel starts here.
              </p>
            </div>

            <div className="hero-visual">
              <div aria-label="Illustration of a modern train traveling through a green landscape" className="hero-image" role="img">
                <svg aria-hidden="true" className="hero-scene" fill="none" viewBox="0 0 680 430">
                  <defs>
                    <linearGradient id="scene-sky" x1="340" x2="340" y1="0" y2="430" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#DCEFF7" />
                      <stop offset="1" stopColor="#F4F8FA" />
                    </linearGradient>
                    <linearGradient id="train-window" x1="271" x2="389" y1="174" y2="252" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#143552" />
                      <stop offset="1" stopColor="#2D627B" />
                    </linearGradient>
                    <clipPath id="scene-clip"><rect width="680" height="430" rx="20" /></clipPath>
                  </defs>
                  <g clipPath="url(#scene-clip)">
                    <path d="M0 0h680v430H0z" fill="url(#scene-sky)" />
                    <circle cx="532" cy="82" r="39" fill="#FFF" fillOpacity=".72" />
                    <circle cx="532" cy="82" r="27" fill="#E8F7F8" />
                    <path d="M0 222c65-50 115-48 170-18 53 28 90 17 148-27 59-45 104-43 162-8 54 33 117 24 200-31v140H0V222Z" fill="#C7E0E3" />
                    <path d="M0 254c76-48 138-37 196-12 64 28 101 22 162-12 67-37 113-21 172 4 48 20 91 16 150-14v123H0V254Z" fill="#91C2B5" />
                    <path d="M0 296c83-39 140-34 201-11 58 22 99 27 160 3 77-30 126-7 180 12 48 16 89 11 139-7v137H0V296Z" fill="#5E9E88" />
                    <path d="M0 346c103-22 169-29 244-17 73 12 125 27 202 12 75-15 142-17 234-2v91H0v-84Z" fill="#3C765F" />
                    <path d="M0 394 680 336v94H0v-36Z" fill="#183349" />
                    <path d="m0 410 680-61M0 430l680-61" stroke="#B5C8CE" strokeWidth="5" />
                    <path d="m67 390 14 28m72-36 14 27m74-35 14 28m73-35 14 28m74-35 14 28m73-35 14 28m74-35 14 28m73-35 14 28" stroke="#78949D" strokeWidth="3" />
                    <g className="hero-train">
                      <path d="M199 228c0-18 15-33 33-33h169c19 0 36 11 43 29l18 46H199v-42Z" fill="#F9FCFD" />
                      <path d="M207 216c4-12 14-21 26-21h169c17 0 32 10 39 26l9 20H207v-25Z" fill="#1769AA" />
                      <path d="M232 207h53v34h-65l12-34Zm66 0h52v34h-52v-34Zm65 0h34c13 0 24 8 30 19l8 15h-72v-34Z" fill="url(#train-window)" />
                      <path d="M199 247h252v24H199v-24Z" fill="#35B8C5" />
                      <path d="M199 271h252v17H199v-17Z" fill="#102A41" />
                      <path d="M202 288h247" stroke="#F4FAFB" strokeOpacity=".8" strokeWidth="3" />
                      <path d="M451 247h17c10 0 18 8 18 18v2h-35v-20Z" fill="#D8E9EE" />
                      <circle cx="247" cy="290" r="13" fill="#102A41" />
                      <circle cx="247" cy="290" r="5" fill="#D9E8EC" />
                      <circle cx="405" cy="290" r="13" fill="#102A41" />
                    
                      <path d="M472 257h8" stroke="#F8D77A" strokeLinecap="round" strokeWidth="4" />
                    </g>
                    <path d="M92 313v-35m0 9-12-13m12 4 11-15m491 32v-44m0 15-13-15m13 8 12-18" stroke="#376D5B" strokeLinecap="round" strokeWidth="5" />
                    <circle cx="94" cy="268" r="18" fill="#4E9075" />
                    <circle cx="582" cy="253" r="22" fill="#4E9075" />
                  </g>
                </svg>
              </div>
              <div className="visual-note">
                <span className="visual-note-icon"><TrainFront size={18} /></span>
                <span><strong>Make room for the journey.</strong><small>Comfort starts before you board.</small></span>
              
              </div>
            </div>
          </div>

          <form className="search-panel" onSubmit={(event) => event.preventDefault()}>
            <div className="search-panel-heading">
              <div>
                <span className="search-kicker">Plan your trip</span>
                <h2>Where to next?</h2>
              </div>
              <span aria-label="Secure booking" className="secure-note"><ShieldCheck size={17} /> Secure booking</span>
            </div>

            <div className="search-fields">
              <div className="station-pair">
                <label className="search-field station-field">
                  <span className="field-label">From station</span>
                  <span className="field-control">
                    <MapPin aria-hidden="true" className="field-icon" size={19} />
                    <input autoComplete="off" onChange={(event) => setFrom(event.target.value)} placeholder="Departure station" value={from} />
                  </span>
                </label>

                <button aria-label="Swap departure and arrival stations" className="swap-button" onClick={swapStations} type="button">
                  <ArrowLeftRight size={17} />
                </button>

                <label className="search-field station-field">
                  <span className="field-label">To station</span>
                  <span className="field-control">
                    <MapPin aria-hidden="true" className="field-icon destination-icon" size={19} />
                    <input autoComplete="off" onChange={(event) => setTo(event.target.value)} placeholder="Arrival station" value={to} />
                  </span>
                </label>
              </div>

              <label className="search-field date-field">
                <span className="field-label">Journey date</span>
                <span className="field-control">
                  <CalendarDays aria-hidden="true" className="field-icon" size={19} />
                  <input aria-label="Journey date" type="date" />
                </span>
              </label>

              <label className="search-field passenger-field">
                <span className="field-label">Passenger count</span>
                <span className="field-control">
                  <UsersRound aria-hidden="true" className="field-icon" size={19} />
                  <select aria-label="Number of passengers" defaultValue="1">
                    <option value="1">1 passenger</option>
                    <option value="2">2 passengers</option>
                    <option value="3">3 passengers</option>
                    <option value="4">4 passengers</option>
                    <option value="5">5 passengers</option>
                  </select>
                  <ChevronDown aria-hidden="true" className="select-chevron" size={16} />
                </span>
              </label>

              <button className="find-trains-button" type="submit">
                Find Available Trains
                <span aria-hidden="true" className="button-check"><Check size={15} strokeWidth={2.7} /></span>
              </button>
            </div>
            <p className="search-footnote">Compare routes and times in one simple search.</p>
          </form>

          <div className="hero-assurance">
            <span className="assurance-mark"><Check size={13} strokeWidth={2.8} /></span>
            <span>Easy booking</span>
            <span className="assurance-divider" />
            <span>Reliable journeys</span>
            <span className="assurance-divider" />
            <span>Tickets in one place</span>
          </div>
        </div>
      </section>
    </main>
  )
}
