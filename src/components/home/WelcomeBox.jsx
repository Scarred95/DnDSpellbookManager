import React from 'react';
import { useRandomSpell } from '../../hooks/useRandomSpell';
import styles from './WelcomeBox.module.css';

function WelcomeBox(){
    const { spell, loading, error } = useRandomSpell();

    return(
        <section className={styles.section}>
            <div className={styles.welcomeText}>
                <h1>
                    Welcome, Traveler!
                </h1>
                <p>
                    the arcane library is open. What will you study today?
                </p>
            </div>

            <div className={styles.spellCard}>
                <h3>
                    Spell of the Day
                </h3>
                {/* State 1: Loading */}
                {loading && <p>Summoning...</p>}

                {/* State 2: Error */}
                {error && <p style={{color: 'var(--c-danger)'}}>Fizzled!</p>}
                {/* State 3: Success (Only show if spell exists and not loading) */}
                {!loading && spell && (
                    <div className="spell-content">
                        <strong className={styles.spellTitle}>{spell.name}</strong>
                        <p className={styles.spellMeta}>Level {spell.level} {spell.school.name}</p>
                        {/* We slice the description because some spells are HUGE 
                        and would break the layout box.
                        */}
                        <strong className={styles.spellTitle}>Description</strong>
                        <div style={{ lineHeight: '1.6', color: '#ccc' }}>
                            {spell.desc.map((paragraph, index) => (
                            <p key={index} style={{ marginBottom: '10px' }}>
                                {paragraph}
                            </p>))}
                        </div>
                    </div>
                )}

            </div>
        </section>
    )
}

export default WelcomeBox;