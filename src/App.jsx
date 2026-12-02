import { useState, useEffect } from 'react';
import UserCard from './components/UserCard';

function App() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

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

    return (
        <main className="container">
            <h1>Naudotojų katalogas</h1>
            <p>Ieškokite naudotojų pagal vardą</p>
            {loading && <p>Kraunami naudotojai…</p>}
            {error && <p>{error}</p>}
            {!loading && !error && (
                <>
                    <p>Naudotojų skaičius: {users.length}</p>
                    <div className="user-list">
                        {users.map(user => (
                            <UserCard key={user.id} user={user} />
                        ))}
                    </div>
                </>
            )}
        </main>
    );
}
export default App;