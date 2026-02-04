// src/contexts/SpellbookContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';

// 1. Create the Context (Step 1 from your text)
const SpellbookContext = createContext(null);

// 2. Create the Provider (Step 2 from your text)
export function SpellbookProvider({ children }) {
  // --- STATE ---
  // Initialize books from LocalStorage
    const [books, setBooks] = useState(() => {
    const saved = localStorage.getItem('my_spellbooks');
    return saved ? JSON.parse(saved) : [];
    });

  // Initialize Active Book ID from LocalStorage
    const [activeBookId, setActiveBookId] = useState(() => {
        return localStorage.getItem('active_book_id') || null;
    });

    // Whenever 'books' changes, save it to LocalStorage
    useEffect(() => {
        localStorage.setItem('my_spellbooks', JSON.stringify(books));
    }, [books]);

    // Sync Active ID to Storage
    useEffect(() => {
        if (activeBookId) {
        localStorage.setItem('active_book_id', activeBookId);
        } else {
        localStorage.removeItem('active_book_id');
        }
    }, [activeBookId]);

    // --- ACTIONS ---
    // Create a new empty book
    const createBook = (name) => {
        if (!name.trim()) return;
        const newBook = {
        id: Date.now().toString(),
        name: name,
        spells: []
        };
        setBooks([...books, newBook]);
        setActiveBookId(newBook.id); // Auto-select new book
    };
    // Delete a book
    const deleteBook = (bookId) => {
        setBooks(books.filter(b => b.id !== bookId));
        if (activeBookId === bookId) setActiveBookId(null);
    };
     // Add a spell to a specific book
    const addSpellToBook = (bookId, spell) => {
        setBooks(books.map(book => {
        if (book.id === bookId) {
            if (book.spells.some(s => s.index === spell.index)) return book;
            return { ...book, spells: [...book.spells, spell] };
        }
        return book;
        }));
    };
    // Remove a spell from a book
    const removeSpellFromBook = (bookId, spellIndex) => {
        setBooks(books.map(book => {
        if (book.id === bookId) {
            return { 
            ...book, 
            spells: book.spells.filter(s => s.index !== spellIndex) 
            };
        }
        return book;
        }));
    };

    // Helper: Get the full active book object
    const activeBook = books.find(b => b.id === activeBookId) || null;

    // --- THE VALUE OBJECT ---
    // This is what will be accessible to your whole app
    const value = {
        books,
        activeBookId,
        setActiveBookId,
        activeBook,
        createBook,
        deleteBook,
        addSpellToBook,
        removeSpellFromBook
    };

    return (
        <SpellbookContext.Provider value={value}>
        {children}
        </SpellbookContext.Provider>
    );
    }

    // 3. Create the Custom Hook (Step 3 from your text)
    export function useSpellbooks() {
    const context = useContext(SpellbookContext);
    if (!context) {
        throw new Error('useSpellbooks must be used within a SpellbookProvider');
    }
    return context;
}