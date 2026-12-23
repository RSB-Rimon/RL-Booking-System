"use client"

import { useState } from "react"
import {
  ArrowLeftRight,
  CalendarDays,
  Check,
  ChevronDown,
  MapPin,
  ShieldCheck,
  UsersRound,
} from "lucide-react"

export function TrainSearchForm() {
  const [from, setFrom] = useState("")
  const [to, setTo] = useState("")

  function swapStations() {
    setFrom(to)
    setTo(from)
  }

  return (
    <form action="/search" className="search-panel" method="get">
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
  )
}
