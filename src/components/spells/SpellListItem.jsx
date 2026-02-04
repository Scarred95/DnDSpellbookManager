// src/components/spells/SpellListItem.jsx
import React, { useState } from 'react';
import styles from './SpellListItem.module.css';

function SpellListItem({ name, url, onAdd, onRemove }) {
    const [isExpanded, setIsExpanded] = useState(false);
    const [details, setDetails] = useState(null);
    const [loading, setLoading] = useState(false);
    const [justAdded, setJustAdded] = useState(false);
    const toggleExpand = async () => {
        const nextState = !isExpanded;
        setIsExpanded(nextState);

        if (nextState && !details) {
            setLoading(true);
            try {
                const response = await fetch(`https://www.dnd5eapi.co${url}`);
                const data = await response.json();
                setDetails(data);
            } catch (error) {
                console.error("Failed to load spell details", error);
            } finally {
                setLoading(false);
            }
        }
    };
    const handleAdd = (e) => {
        e.stopPropagation(); 
        if (onAdd) {
            onAdd({ name, url, index: url.split('/').pop() });
            setJustAdded(true);
            setTimeout(() => setJustAdded(false), 2000);
        }
    };
    const handleRemove = (e) => {
        e.stopPropagation();
        if (onRemove) onRemove();
    };

    return (
        <div className={`${styles.container} ${isExpanded ? styles.expanded : ''}`}>
            
            <div className={styles.header} onClick={toggleExpand}>
                <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                    <span className={styles.name}>{name}</span>
                    
                    {/* ADD BUTTON */}
                    {onAdd && (
                        <button 
                            className={styles.addBtn}
                            onClick={handleAdd}
                            disabled={justAdded}
                        >
                            {justAdded ? '✅ Added' : '+ Add'}
                        </button>
                    )}
                    
                    {/*REMOVE BUTTON */}
                    {onRemove && (
                        <button 
                            className={styles.removeBtn}
                            onClick={handleRemove}
                            title="Remove from book"
                        >
                            🗑️
                        </button>
                    )}

                </div>

                <span className={styles.arrow}>
                    {isExpanded ? '▲' : '▼'}
                </span>
            </div>

            {isExpanded && (
                <div className={styles.body}>
                    {loading && <div style={{color: 'var(--c-magic)'}}>⚙️ Decrypting runes...</div>}
                    
                    {details && (
                        <div>
                            <div className={styles.statsRow}>
                                <span className={styles.statBadge}>Level {details.level}</span>
                                <span className={styles.statBadge}>{details.school.name}</span>
                                <span className={styles.statBadge}>{details.range}</span>
                            </div>
                            <div className={styles.description}>
                                {details.desc.map((p, i) => <p key={i}>{p}</p>)}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export default SpellListItem;