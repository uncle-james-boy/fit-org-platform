import { useEffect, useState } from 'react';
import { athleteService } from '../services/athleteService';
import AddAthleteForm from '../components/athletes/AddAthleteForm';
import { useAuth } from '../context/AuthContext';

export default function Athletes() {
  const { token } = useAuth();
  const [athletes, setAthletes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch athletes on component mount
  useEffect(() => {
    fetchAthletes();
  }, []);

  const fetchAthletes = async () => {
    try {
      setLoading(true);
      const data = await athleteService.getAll();
      setAthletes(data.athletes || []);
    } catch (err) {
      setError('Failed to load athletes');
      console.error('Athletes fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-emerald-500 mb-8">Our Athletes</h1>
        
        {/* Add Athlete Form */}
        <div className="mb-12">
          <AddAthleteForm onAthleteAdded={fetchAthletes} />
        </div>

        {/* Athletes Grid */}
        {loading ? (
          <div className="text-center py-12 text-slate-400">Loading athletes...</div>
        ) : error ? (
          <div className="bg-red-900/50 text-red-200 p-4 rounded-lg">{error}</div>
        ) : athletes.length === 0 ? (
          <div className="text-center py-12 text-slate-400">No athletes yet. Add one above!</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {athletes.map((athlete) => (
              <div key={athlete._id} className="bg-slate-900 p-6 rounded-xl border border-slate-800 hover:border-emerald-500/50 transition">
                <h3 className="text-xl font-bold text-white mb-2">{athlete.name}</h3>
                <p className="text-slate-400 mb-4">Age: {athlete.age} • Height: {athlete.height}</p>
                <p className="text-slate-300 text-sm mb-4 line-clamp-3">{athlete.bio}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {athlete.goals?.map((goal, idx) => (
                    <span key={idx} className="bg-emerald-500/10 text-emerald-400 text-xs px-2 py-1 rounded">
                      {goal}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  {athlete.socialLinks?.instagram && (
                    <a href={athlete.socialLinks.instagram} target="_blank" rel="noopener noreferrer" 
                       className="text-pink-400 hover:text-pink-300 text-sm">Instagram</a>
                  )}
                  {athlete.socialLinks?.twitter && (
                    <a href={athlete.socialLinks.twitter} target="_blank" rel="noopener noreferrer" 
                       className="text-blue-400 hover:text-blue-300 text-sm">Twitter</a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}