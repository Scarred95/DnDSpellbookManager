# Patch & Potion Grimoire

## Description
A digital spellbook manager for D&D 5e (2014 ruleset).
This React application allows players to browse the complete D&D spell list, view detailed statistics, and manage their own custom "Spellbooks" using local browser storage.

## Chosen Path
**Weg A: Eigenes Thema (Kreativ)**
I chose to build a tool relevant to my hobby (D&D) using the [D&D 5e API](https://www.dnd5eapi.co/).

## Features

### Spell Browser (`/spells`)
- **API Integration:** Fetches spells from the D&D 5e API.
- **Search & Filter:** Client-side filtering by Name and Class (Wizard, Cleric, etc.).
- **Smart Grouping:** Automatically groups spells by Level (Cantrip to Level 9).
- **Lazy Loading:** Spell details (range, damage, description) are only fetched when a card is expanded to save bandwidth.

### Spellbook Manager (Local Storage)
- **Persisted Data:** Uses `localStorage` so data survives page reloads.
- **CRUD Operations:** Create new books, Delete books, Add spells, Remove spells.
- **Active Context:** "Equip" a book to seamlessly add spells while browsing the main list.

### UI/UX Design
- **Theme:** Custom CSS variables defining a dark/brass "Steampunk Magic" aesthetic.
- **Modular CSS:** Scoped styles using `*.module.css` to prevent conflicts.
- **Navigation:** Context-aware Sidebar with smooth scrolling support.

## Project Structure
The code follows a modular architecture:

- `src/hooks/` - Custom hooks for logic separation (`useSpells` for API, `useSpellbooks` for Storage).
- `src/components/` - Reusable UI components (Sidebar, SpellListItem).
- `src/pages/` - Main views (Home, Spells, Detail).

## Tech Stack
- React 18 (Vite)
- React Router DOM v6
- CSS Modules
- LocalStorage API

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install