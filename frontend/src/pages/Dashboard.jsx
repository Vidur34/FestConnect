import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import UserCard from '../components/UserCard';
import EventCard from '../components/EventCard';
import TeamCard from '../components/TeamCard';

function StatCard({ label, value, icon, color }) {
    return (
        <div className="glass-card p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                style={{ background: color }}>
                {icon}
            </div>
            <div>
                <p className="text-2xl font-bold text-primary">{value}</p>
                <p className="text-xs text-muted">{label}</p>
            </div>
        </div>
    );
}

function SkeletonCard() {
    return (
        <div className="glass-card p-5">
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
    );
}

export default function Dashboard() {
    const { user } = useAuth();
    const [matches, setMatches] = useState([]);
    const [events, setEvents] = useState([]);
    const [teams, setTeams] = useState([]);
    const [stats, setStats] = useState({ connections: 0, events: 0, teams: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAll = async () => {
            try {
                const [matchRes, eventRes, teamRes, connRes] = await Promise.all([
                    api.get('/match/suggestions'),
                    api.get('/events'),
                    api.get('/teams'),
                    api.get(`/users/${user.id}/connections`),
                ]);
                setMatches(matchRes.data.data.slice(0, 4));
                setEvents(eventRes.data.data.slice(0, 3));
                setTeams(teamRes.data.data.slice(0, 3));
                setStats({
                    connections: connRes.data.data.length,
                    events: eventRes.data.data.filter(e => e.joins?.some(j => j.userId === user.id)).length,
                    teams: teamRes.data.data.filter(t => t.members?.some(m => m.userId === user.id)).length,
                });
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchAll();
    }, [user.id]);

    const hour = new Date().getHours();
    const greeting = hour < 12 ? '🌅 Good morning' : hour < 17 ? '☀️ Good afternoon' : '🌙 Good evening';

    return (
        <div className="max-w-6xl mx-auto px-4 py-8 page-enter">
            {/* Welcome */}
            <div className="mb-8">
                <h1 className="text-3xl font-black text-primary">{greeting},</h1>
                <p className="gradient-text text-4xl font-black mt-1">{user.name.split(' ')[0]} 👋</p>
                <p className="text-muted mt-2">Here's what's happening at the fest</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                <StatCard label="Connections" value={stats.connections} icon="🤝" color="rgba(139,92,246,0.2)" />
                <StatCard label="Events Joined" value={stats.events} icon="🎪" color="rgba(34,211,238,0.2)" />
                <StatCard label="Teams" value={stats.teams} icon="👥" color="rgba(236,72,153,0.2)" />
                <StatCard label="Fest Score" value={user.networkingScore} icon="🏆" color="rgba(245,158,11,0.2)" />
            </div>

            {/* Match Suggestions */}
            <section className="mb-10">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-primary">✨ People You Should Meet</h2>
                    <Link to="/discover" className="text-sm text-purple-400 hover:text-purple-300 transition-colors">
                        View all →
                    </Link>
                </div>
                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {[...Array(4)].map((_, i) => <SkeletonCard key={i} />)}
                    </div>
                ) : matches.length === 0 ? (
                    <div className="glass-card p-8 text-center">
                        <p className="text-4xl mb-3">🔍</p>
                        <p className="text-muted">Complete your profile to get match suggestions!</p>
                        <Link to="/profile" className="btn-primary inline-block mt-4 px-6 py-2">Update Profile</Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {matches.map(u => (
                            <UserCard key={u.id} user={u} matchScore={u.matchScore}
                                matchReasons={u.matchReasons} sharedSkills={u.sharedSkills} />
                        ))}
                    </div>
                )}
            </section>

            {/* Active Events */}
            <section className="mb-10">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-primary">🎪 Upcoming Events</h2>
                    <Link to="/events" className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors">
                        View all →
                    </Link>
                </div>
                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {[...Array(3)].map((_, i) => <SkeletonCard key={i} />)}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {events.map(e => (
                            <EventCard key={e.id} event={e}
                                isJoined={e.joins?.some(j => j.userId === user.id)} />
                        ))}
                    </div>
                )}
            </section>

            {/* Team Posts */}
            <section>
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-primary">👥 Latest Teams</h2>
                    <Link to="/teams" className="text-sm text-pink-400 hover:text-pink-300 transition-colors">
                        View all →
                    </Link>
                </div>
                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {[...Array(3)].map((_, i) => <SkeletonCard key={i} />)}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {teams.map(t => <TeamCard key={t.id} team={t} />)}
                    </div>
                )}
            </section>
        </div>
    );
}
