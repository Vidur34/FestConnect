import { useEffect, useState } from 'react';
import api from '../api/axios';
import UserCard from '../components/UserCard';

export default function Discover() {
    const [users, setUsers] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('All');

    const filters = ['All', 'High Match', 'Same Dept', 'Same Year'];

    useEffect(() => {
        api.get('/users').then(res => {
            setUsers(res.data.data);
            setFiltered(res.data.data);
        }).catch(console.error).finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        let result = [...users];
        if (search) {
            const q = search.toLowerCase();
            result = result.filter(u =>
                u.name.toLowerCase().includes(q) ||
                u.department?.toLowerCase().includes(q) ||
                u.skills?.some(s => s.toLowerCase().includes(q))
            );
        }
        if (filter === 'High Match') result = result.filter(u => u.matchScore >= 70);
        if (filter === 'Same Dept') {
            // We'd need the current user's dept from context - simplified here
            result = result.sort((a, b) => b.matchScore - a.matchScore);
        }
        if (filter === 'Same Year') result = result.sort((a, b) => b.matchScore - a.matchScore);
        setFiltered(result);
    }, [search, filter, users]);

    return (
        <div className="max-w-6xl mx-auto px-4 py-8 page-enter">
            <div className="mb-8">
                <h1 className="text-3xl font-black gradient-text mb-1">Discover People</h1>
                <p className="text-muted">Find your crew at the fest</p>
            </div>

            {/* Search + Filter */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <div className="relative flex-1">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted">🔍</span>
                    <input className="input-dark pl-10" placeholder="Search by name, department or skill..."
                        value={search} onChange={e => setSearch(e.target.value)} />
                </div>
                <div className="flex gap-2">
                    {filters.map(f => (
                        <button key={f}
                            onClick={() => setFilter(f)}
                            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all border ${filter === f
                                    ? 'border-purple-400/50 text-purple-300 bg-purple-500/15'
                                    : 'border-white/10 text-muted hover:text-white hover:border-white/20'
                                }`}>
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            {/* Stats */}
            <p className="text-muted text-sm mb-6">{filtered.length} people found</p>

            {/* Grid */}
            {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {[...Array(8)].map((_, i) => (
                        <div key={i} className="glass-card p-5">
                            <div className="flex gap-3 mb-4">
                                <div className="skeleton w-12 h-12 rounded-xl" />
                                <div className="flex-1">
                                    <div className="skeleton h-4 w-24 mb-2" />
                                    <div className="skeleton h-3 w-16" />
                                </div>
                            </div>
                            <div className="skeleton h-3 w-full mb-2" />
                            <div className="skeleton h-3 w-3/4" />
                        </div>
                    ))}
                </div>
            ) : filtered.length === 0 ? (
                <div className="glass-card p-16 text-center">
                    <p className="text-5xl mb-4">🔍</p>
                    <h3 className="text-xl font-bold text-primary mb-2">No results found</h3>
                    <p className="text-muted">Try a different search or clear filters</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {filtered.map(u => (
                        <UserCard key={u.id} user={u} matchScore={u.matchScore}
                            matchReasons={u.matchReasons} sharedSkills={u.sharedSkills || []} />
                    ))}
                </div>
            )}
        </div>
    );
}
