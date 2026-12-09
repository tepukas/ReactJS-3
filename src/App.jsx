import { useState, useEffect, useMemo, useCallback } from 'react';
import UserCard from './components/UserCard';
import SearchBar from './components/SearchBar';

function App() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [search, setSearch] = useState('');

    useEffect(() => {
        fetch('/users.json')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Nepavyko įkelti naudotojų');
                }
                return response.json();
            })
            .then(data => {
                setUsers(data);
            })
            .catch(() => {
                setError('Nepavyko įkelti naudotojų');
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    const onSearchChange = useCallback(value => {
        setSearch(value);
    }, []);

    const filteredUsers = useMemo(() => {
        return users.filter(user =>
            user.name.toLowerCase().includes(search.toLowerCase())
        );
    }, [users, search]);

    return (
        <main className="container">
            <h1>Naudotojų katalogas</h1>
            <p>Ieškokite naudotojų pagal vardą</p>
            {loading && <p>Kraunami naudotojai…</p>}
            {error && <p>{error}</p>}
            {!loading && !error && (
                <>
                    <SearchBar search={search} onSearchChange={onSearchChange} />
                    <p>Naudotojų skaičius: {filteredUsers.length}</p>
                    {filteredUsers.length === 0 && <p>Naudotojų nerasta</p>}
                    <div className="user-list">
                        {filteredUsers.map(user => (
                            <UserCard key={user.id} user={user} />
                        ))}
                    </div>
                </>
            )}
        </main>
    );
}
export default App;