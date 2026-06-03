import { useState } from 'react';
import { athleteService } from '../../services/athleteService';

export default function AddAthleteForm({ onAthleteAdded }) {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    height: '',
    goals: '',
    bio: '',
    instagram: '',
    twitter: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      // Prepare data for API (convert goals string to array, etc.)
      const athleteData = {
        ...formData,
        age: parseInt(formData.age),
        goals: formData.goals.split(',').map(g => g.trim()).filter(g => g),
        socialLinks: {
          instagram: formData.instagram,
          twitter: formData.twitter,
        },
        images: [], // Empty for now
      };

      await athleteService.create(athleteData);
      setSuccess(true);
      setFormData({ // Reset form
        name: '', age: '', height: '', goals: '', bio: '',
        instagram: '', twitter: '',
      });
      // Notify parent component to refresh athlete list
      if (onAthleteAdded) onAthleteAdded();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create athlete');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-slate-900 p-6 rounded-xl border border-slate-800">
      <h3 className="text-xl font-bold text-emerald-500 mb-4">Add New Athlete</h3>
      
      {error && (
        <div className="bg-red-900/50 text-red-200 p-3 rounded-lg mb-4 text-sm">
          {error}
        </div>
      )}
      
      {success && (
        <div className="bg-green-900/50 text-green-200 p-3 rounded-lg mb-4 text-sm">
          ✅ Athlete added successfully!
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <input
          type="text"
          name="name"
          placeholder="Full Name *"
          value={formData.name}
          onChange={handleChange}
          required
          className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
        />
        <input
          type="number"
          name="age"
          placeholder="Age *"
          value={formData.age}
          onChange={handleChange}
          required
          min="10"
          max="100"
          className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
        />
      </div>

      <input
        type="text"
        name="height"
        placeholder="Height (e.g., 180cm)"
        value={formData.height}
        onChange={handleChange}
        className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-emerald-500 focus:outline-none mb-4"
      />

      <input
        type="text"
        name="goals"
        placeholder="Goals (comma-separated: Build strength, Compete)"
        value={formData.goals}
        onChange={handleChange}
        className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-emerald-500 focus:outline-none mb-4"
      />

      <textarea
        name="bio"
        placeholder="Short bio (max 500 chars)"
        value={formData.bio}
        onChange={handleChange}
        maxLength="500"
        rows="3"
        className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-emerald-500 focus:outline-none mb-4"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <input
          type="url"
          name="instagram"
          placeholder="Instagram URL"
          value={formData.instagram}
          onChange={handleChange}
          className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
        />
        <input
          type="url"
          name="twitter"
          placeholder="Twitter URL"
          value={formData.twitter}
          onChange={handleChange}
          className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-500/50 text-slate-950 font-bold py-3 px-6 rounded-lg transition shadow-lg shadow-emerald-500/20"
      >
        {loading ? 'Adding Athlete...' : 'Add Athlete'}
      </button>
    </form>
  );
}