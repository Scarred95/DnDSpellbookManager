import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom'; // Import useLocation
import styles from './Sidebar.module.css'; // <--- Import module
function Sidebar(){

const location = useLocation();
const isSpellsPage = location.pathname === '/all_spells';
const levels = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

// Function to handle smooth scrolling
    const scrollToLevel = (level) => {
        const elementId = `spell-level-${level}`;
        const element = document.getElementById(elementId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <nav className={styles.sidebar}>
            <div className={styles.title}>
                <h2>Spellbook Manager</h2>
            </div>
            <ul className={styles.nav}>
                <li className={styles.navItem}>
                    <Link to="/" className={styles.link}>Home</Link>
                </li>
            
                <li className={styles.navItem}>
                    <Link to="/spells" className={styles.link}>Spells</Link>

                    {/* CONDITIONAL RENDERING: Only show this list if we are on /spells */}
                    {isSpellsPage && (
                    <ul className={styles.subList}>
                        {levels.map(lvl => (
                            <li key={lvl}>
                                <button 
                                    onClick={() => scrollToLevel(lvl)}
                                    className={styles.subLink}
                                >
                                    {lvl === 0 ? 'Cantrips' : `Level ${lvl}`}
                                </button>
                            </li>))}
                    </ul>)}
                </li>
    </ul>
</nav>
    );
}

export default Sidebar;