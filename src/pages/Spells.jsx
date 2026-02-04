import React, { useMemo, useState } from 'react';
import { GetSpells } from '../hooks/GetSpells';
import { useSpellbooks } from '../contexts/SpellbookContext'; //
import { Link } from 'react-router-dom';
import SpellListItem from '../components/spells/SpellListItem';
import styles from './Spells.module.css'; // Import page styles

// The Standard 5e Classes that cast spells
const CASTERS = [
    { name: 'All', id: null },
    { name: 'Bard', id: 'bard' },
    { name: 'Cleric', id: 'cleric' },
    { name: 'Druid', id: 'druid' },
    { name: 'Paladin', id: 'paladin' },
    { name: 'Ranger', id: 'ranger' },
    { name: 'Sorcerer', id: 'sorcerer' },
    { name: 'Warlock', id: 'warlock' },
    { name: 'Wizard', id: 'wizard' },
];

function Spells(){
    // 1. UI State
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedClass, setSelectedClass] = useState(null); // null = All

    // 2. Fetch Data (Pass the selectedClass to the hook!)
    const { spells, loading, error } = GetSpells(selectedClass);
    // GET THE ACTIVE BOOK
    const { activeBook, activeBookId, addSpellToBook } = useSpellbooks();

    // 3. Filter & Group Data
    const spellsByLevel = useMemo(() => {
        if (!spells) return {};
        const groups = {};
        
        // Filter by Search Name FIRST
        const filtered = spells.filter(spell => 
            spell.name.toLowerCase().includes(searchTerm.toLowerCase())
        );

        // Then Group by Level
        filtered.forEach(spell => {
            const level = spell.level;
            if (!groups[level]) groups[level] = [];
            groups[level].push(spell);
        });

        // Sort Alphabetically
        Object.keys(groups).forEach(level => {
            groups[level].sort((a, b) => a.name.localeCompare(b.name));
        });

        return groups;
  }, [spells, searchTerm]); // Re-calculate if spells OR search changes

return (
    <div className={styles.pageContainer}>
        <header className={styles.header}>
            <h1>Arcane Registry</h1>
            {activeBook ? (
                <p style={{color: 'var(--c-teal)'}}>
                    Adding spells to: <strong>{activeBook.name}</strong>
                </p>
            ) : (
                <p>No spellbook active. Go to Home to equip one.</p>
            )}
        </header>

        {/* --- CONTROLS SECTION --- */}
        <div className={styles.controls}>
            {/* Search Bar */}
            <input 
                type="text" 
                placeholder="🔍 Search spell name..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={styles.searchBar}
            />
        {/* Class Filter Buttons */}
        <div className={styles.filterButtons}>
            {CASTERS.map((caster) => (
                <button
                key={caster.name}
                className={`${styles.filterBtn} ${selectedClass === caster.id ? styles.active : ''}`}
                onClick={() => setSelectedClass(caster.id)}
                >
                {caster.name}
                </button>
            ))}
            </div>
        </div>
        {/* ------------------------ */}

        {loading && <div>⚙️ Steam pressure building... (Loading)</div>}
        {error && <div style={{color: 'var(--c-danger)'}}>Error: {error}</div>}

        {!loading && !error && (
        <div className={styles.listContainer}>
            {Object.keys(spellsByLevel).length === 0 ? (
            <div style={{textAlign: 'center', color: '#666', marginTop: '20px'}}>
                No spells found matching your criteria.
            </div>
            ) : (
            Object.keys(spellsByLevel).map(level => (
                <div key={level} className={styles.levelSection}>
                <h2 className={styles.levelHeader} id={`spell-level-${level}`}>
                    {level === '0' ? '✨ Cantrips' : `Level ${level}`}
                </h2>
                    <div className={styles.spellGroup}>
                        {spellsByLevel[level].map(spell => (
                            <SpellListItem 
                                key={spell.index} 
                                name={spell.name} 
                                url={spell.url}
                                onAdd={activeBookId ? (s) => addSpellToBook(activeBookId, s) : null}
/>
                        ))}
                    </div>
                </div>
                ))
            )}
        </div>
    )}
    </div>
    );
}

export default Spells;