# ADR-0011: Dated train services

**Status:** Accepted  
**Date:** 2026-12-21

## Context

Train search already takes a departure date, but the product baseline did not define whether a train record represented a reusable timetable or one dated occurrence. The operator form now collects both departure and arrival dates.

## Decision

- One `trains` document represents one dated service occurrence.
- `departureDate` and `arrivalDate` are required `YYYY-MM-DD` local dates in `Asia/Dhaka`.
- `departureTime` and `arrivalTime` remain required 24-hour `HH:MM` local times in `Asia/Dhaka`.
- Arrival may occur on the day after departure for an overnight journey.
- Search matches the requested departure date exactly, together with origin and destination.
- Capacity and `confirmedCount` belong to the dated service document. Capacity remains fixed at 100.
- Repeating timetable templates and automatic occurrence generation are not part of this decision.

## Consequences

- Create and update train contracts include departure and arrival dates.
- Public search uses an index on origin, destination, departure date, and departure time.
- Existing train documents without dates need a deliberate data migration before they can satisfy the new required model. No migration is run as part of this UI and contract update.
- The dashboard form remains a local preview and does not call the train API.

