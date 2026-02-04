import {useState, useEffect} from 'react';
const BASE_URL = 'https://www.dnd5eapi.co/api/2014';


/**
 * Hook: useRandomSpell
 * Purpose: Fetches a list of all spells, picks one at random, 
 * and then fetches the full details for that specific spell.
 * Used by: GreetBox (Spell of the Day)
 */

export function useRandomSpell() {
    const [spell, setSpell] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchRandomSpell = async () => {
            setLoading(true);
            try {
                // Fetch the index of ALL spells
                const listResponse = await fetch(`${BASE_URL}/spells`);
                const listData = await listResponse.json();

                // Pick a random spell from the list
                const randomIndex = Math.floor(Math.random() * listData.count);
                const randomSpellSummary = listData.results[randomIndex];

                // Fetch the detailed info using the specific URL
                // Note: randomSpellSummary.url usually comes back as "/api/2014/spells/acid-arrow"
                const detailResponse = await fetch(`https://www.dnd5eapi.co${randomSpellSummary.url}`);
                const detialData = await detailResponse.json();

                setSpell(detialData);

            } catch (err) {
                console.error("Failed to fetch spell:", err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchRandomSpell();
    }, []); // Empty dependency array = run only once when component mounts
    return {spell, loading, error};
}
