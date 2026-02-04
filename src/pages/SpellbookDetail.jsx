import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSpellbooks } from '../contexts/SpellbookContext';
import SpellListItem from '../components/spells/SpellListItem';
import styles from './SpellbookDetail.module.css';

function SpellbookDetail() {
    const { bookId } = useParams();
    const { books, removeSpellFromBook } = useSpellbooks();

  // Find the book matching the ID in the URL
    const book = books.find(b => b.id === bookId);
    
    if (!book) {
        return (
            <div style={{padding: '40px', textAlign: 'center'}}>
                <h2>Book not found</h2>
                <Link to="/">Return Home</Link>
            </div>
        );
    }   

    return (
        <div className={styles.container}>
      {/* HEADER */}
        <header className={styles.header}>
        <div className={styles.breadcrumbs}>
            <Link to="/">← Back to Shelf</Link>
        </div>
        <h1>{book.name}</h1>
        <p className={styles.meta}>{book.spells.length} Spells Inscribed</p>
        </header>

      {/* SPELL LIST */}
        <div className={styles.list}> 
        {book.spells.length === 0 ? (
            <div className={styles.emptyState}>
                <p>This grimoire is empty.</p>
                <Link to="/spells" className={styles.addLink}>+ Go to Arcane Registry to add spells</Link>
            </div>
        ) : (
            book.spells.map((spell) => (
                <SpellListItem 
                    key={spell.index} 
                    name={spell.name} 
                    url={spell.url}
                    // Pass the Remove function!
                    onRemove={() => removeSpellFromBook(bookId, spell.index)}
                />
            ))
        )}
        </div>    
    </div>
);
}

export default SpellbookDetail;