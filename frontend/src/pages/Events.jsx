import { useEffect, useState } from 'react';
import api from '../api/axios';
import EventCard from '../components/EventCard';
import { useAuth } from '../context/AuthContext';

const CATEGORIES = ['All', 'Technical', 'Cultural', 'Business', 'Gaming', 'Creative'];

export default function Events() {
    const { user } = useAuth();
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [category, setCategory] = useState('All');
    const [joinedIds, setJoinedIds] = useState(new Set());

    const fetchEvents = async () => {
        const res = await api.get('/events', { params: category !== 'All' ? { category } : {} });
        const data = res.data.data;
        setEvents(data);
        setJoinedIds(new Set(
            data.filter(e => e.joins?.some(j => j.userId === user.id)).map(e => e.id)
        ));
        setLoading(false);
    };

    useEffect(() => { fetchEvents(); }, [category]);

    return (
        <div className="max-w-6xl mx-auto px-4 py-8 page-enter">
            <div className="mb-8">
                <h1 className="text-3xl font-black gradient-text mb-1">Fest Events</h1>
                <p className="text-muted">Join events, earn points, meet people</p>
            </div>

            {/* Category tabs */}
            <div className="flex gap-2 overflow-x-auto pb-2 mb-8">
                {CATEGORIES.map(cat => {
                    const icons = { All: '🎯', Technical: '💻', Cultural: '🎭', Business: '💼', Gaming: '🎮', Creative: '🎨' };
                    return (
                        <button key={cat} onClick={() => { setCategory(cat); setLoading(true); }}
                            className={`flex-shrink-0 px-5 py-2.5 rounded-xl text-sm font-medium transition-all border ${category === cat
                                    ? 'border-cyan-400/50 text-cyan-300 bg-cyan-500/10'
                                    : 'border-white/10 text-muted hover:text-white'
                                }`}>
                            {icons[cat]} {cat}
                        </button>
                    );
                })}
            </div>

            {/* Events grid */}
            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="glass-card p-5">
                            <div className="skeleton h-4 w-20 mb-3 rounded-full" />
                            <div className="skeleton h-5 w-40 mb-2" />
                            <div className="skeleton h-3 w-full mb-2" />
                            <div className="skeleton h-3 w-3/4" />
                        </div>
                    ))}
                </div>
            ) : events.length === 0 ? (
                <div className="glass-card p-16 text-center">
                    <p className="text-5xl mb-4">🎪</p>
                    <p className="text-xl font-bold mb-2">No events in this category</p>
                    <p className="text-muted">Check back later or explore other categories</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {events.map(e => (
                        <EventCard key={e.id} event={e}
                            isJoined={joinedIds.has(e.id)}
                            onToggle={fetchEvents} />
                    ))}
                </div>
            )}
        </div>
    );
}
