import { useState, useEffect } from 'react';

export function useSpellbooks() {
  // Initialize state from LocalStorage (or empty array if nothing found)
    const [books, setBooks] = useState(() => {
        const saved = localStorage.getItem('my_spellbooks');
        return saved ? JSON.parse(saved) : [];
    });

    // Load Active Book ID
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
            id: Date.now().toString(), // Simple unique ID based on time
            name: name,
            spells: [], // Starts empty
        };
        setBooks([...books, newBook]);
    };

    // Delete a book
    const deleteBook = (bookId) => {
        setBooks(books.filter(b => b.id !== bookId));
    };

    // Add a spell to a specific book
    const addSpellToBook = (bookId, spell) => {
        setBooks(books.map(book => {
        if (book.id === bookId) {
            // Prevent duplicates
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

    // Helper: Get the full object of the currently active book
    const activeBook = books.find(b => b.id === activeBookId) || null;
    
    return { 
        books, 
        activeBookId,
        setActiveBookId,
        activeBook,
        createBook, 
        deleteBook, 
        addSpellToBook, 
        removeSpellFromBook 
    };
}