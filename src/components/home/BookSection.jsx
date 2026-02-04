import styles from './BookSection.module.css';
import React, { useState } from 'react';
import { useSpellbooks } from '../../contexts/SpellbookContext';
import { Link } from 'react-router-dom';

function SpellbookList() {
    const { 
        books, 
        createBook, 
        deleteBook, 
        activeBookId,
        setActiveBookId
    } = useSpellbooks();

    const [isCreating, setIsCreating] = useState(false);
    const [newBookName, setNewBookName] = useState('');

    const handleCreate = (e) => {
        e.preventDefault();
        createBook(newBookName);
        setNewBookName('');
        setIsCreating(false);
    };

    return (
    <section className={styles.section}>
      <div className={styles.headerRow}>
        <h2>Your Saved Spellbooks</h2>
        {/* Toggle Create Mode */}
        {!isCreating && (
            <button 
                className={styles.createButton} 
                onClick={() => setIsCreating(true)}
            >
                + New Book
            </button>
        )}
      </div>

    {/* CREATE FORM (Only visible when creating) */}
    {isCreating && (
        <form onSubmit={handleCreate} className={styles.createForm}>
        <input 
            type="text" 
            placeholder="Ex: Level 5 Wizard..." 
            value={newBookName}
            onChange={(e) => setNewBookName(e.target.value)}
            className={styles.input}
            autoFocus
        />
        <div className={styles.formActions}>
            <button type="submit" className={styles.confirmBtn}>Save</button>
            <button 
                type="button" 
                className={styles.cancelBtn}
                onClick={() => setIsCreating(false)}
            >
                Cancel
            </button>
        </div>
        </form>
    )}


{/* THE GRID */}
    <div className={styles.grid}>
        {books.length === 0 && !isCreating ? (
        <div className={styles.emptyState}>
            <p>No spellbooks recorded in the archives.</p>
        </div>
        ) : (
        books.map(book => {
            const isActive = book.id === activeBookId;
            return (
            <div 
                key={book.id} 
                className={`${styles.bookCard} ${isActive ? styles.activeCard : ''}`}
            >
                <div className={styles.bookInfo}>
                <Link to={`/spellbooks/${book.id}`} className={styles.bookTitle}>
                    {book.name}
                </Link>
                <span className={styles.spellCount}>
                    {book.spells.length} Spells {isActive && ' (Active)'}
                </span>
                
                {/* EQUIP BUTTON */}
                {!isActive && (
                    <button 
                    onClick={() => setActiveBookId(book.id)} 
                    className={styles.equipBtn}
                    >
                    Equip
                    </button>
                )}
                {isActive && <span className={styles.equippedBadge}>✍️ In Use</span>}

                </div>
                <button onClick={() => deleteBook(book.id)} className={styles.deleteBtn} title="Burn this book">
                🗑️
                </button>
            </div>
            );
        })
        )}
    </div>
    </section>
);
}

export default SpellbookList;