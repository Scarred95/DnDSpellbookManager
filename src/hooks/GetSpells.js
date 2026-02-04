import {useState, useEffect} from 'react';
const BASE_URL = 'https://www.dnd5eapi.co/api/2014';

/**
 * Hook: useAllSpells
 * Purpose: Fetches the simple list of all spells (names and indices).
 * Used by: SpellList Page (future)
 */

export function GetSpells(classIndex = null) {
    const [spells, setSpells] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchSpells = async () => {
            setLoading(true);
            setSpells([]);
            setError(null);

            try {

                const url = classIndex
                ? `${BASE_URL}/classes/${classIndex}/spells`
                : `${BASE_URL}/spells`;

                const response = await fetch(url);
                if (!response.ok) {
                    throw new Error(`Failed to fetch spells: ${response.status}`);
                }
                const data = await response.json();
                setSpells(data.results);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchSpells(classIndex);
    }, [classIndex]); // Re-run whenever the class selection changes

    return { spells, loading, error };
}