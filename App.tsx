
import React, { useState, useEffect } from 'react';
import { AppView, PostcardMood, Postcard, UserPreferences } from './types';
import Layout from './components/Layout';
import HomeFeed from './components/HomeFeed';
import CreatePostcard from './components/CreatePostcard';
import { MOCK_POSTCARDS, MOOD_LABELS } from './constants.tsx';

// --- Sub-components to avoid Hook violations ---

const Welcome: React.FC<{ setView: (v: AppView) => void, hasOnboarded: boolean }> = ({ setView, hasOnboarded }) => (
  <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-[#F4F1EC] animate-fade-in">
    <div className="w-16 h-[1px] bg-[#D1CDBC] mb-12"></div>
    <h1 className="font-display text-5xl mb-6 tracking-tight text-[#2E2A26]">Postcards</h1>
    <p className="font-serif text-center text-[#6F6A64] max-w-[240px] leading-relaxed mb-12 text-2xl">
      A slow place to share quiet thoughts.
    </p>
    <button 
      onClick={() => setView(hasOnboarded ? AppView.HOME : AppView.ONBOARDING)}
      className="px-10 py-4 bg-[#2E2A26] text-white text-[10px] uppercase tracking-[0.4em] font-bold shadow-xl transition-transform active:scale-95"
    >
      {hasOnboarded ? 'Open App' : 'Begin Slowly'}
    </button>
  </div>
);

const Onboarding: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const slides = [
    { title: "This is not a place to rush.", desc: "We limit how many moments you see each day, so you can truly feel each one." },
    { title: "One postcard at a time.", desc: "Flip each card to reveal the heart of the message. No comments, no noise." },
    { title: "Share with intention.", desc: "Your postcards are small pieces of art and thought, sent across distance." }
  ];
  const [slideIdx, setSlideIdx] = useState(0);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-12 bg-[#F4F1EC] text-center animate-fade-in">
      <div className="mb-12 opacity-40">
        <svg width="60" height="60" viewBox="0 0 100 100" fill="none" stroke="#2E2A26" strokeWidth="1">
          <path d="M10 50 Q50 10 90 50" />
          <path d="M10 60 Q50 20 90 60" />
        </svg>
      </div>
      <h2 className="font-display text-4xl mb-6 text-[#2E2A26]">{slides[slideIdx].title}</h2>
      <p className="font-serif text-[#6F6A64] leading-relaxed mb-16 h-20 text-xl">
        {slides[slideIdx].desc}
      </p>
      <div className="flex gap-2 mb-12">
        {slides.map((_, i) => (
          <div key={i} className={`w-1.5 h-1.5 rounded-full transition-colors ${i === slideIdx ? 'bg-[#9C3D32]' : 'bg-[#D1CDBC]'}`}></div>
        ))}
      </div>
      {slideIdx < slides.length - 1 ? (
        <button 
          onClick={() => setSlideIdx(prev => prev + 1)}
          className="text-[10px] uppercase tracking-[0.4em] text-[#2E2A26] font-bold border-b border-[#2E2A26] pb-2"
        >
          Continue
        </button>
      ) : (
        <button 
          onClick={onComplete}
          className="text-[10px] uppercase tracking-[0.4em] text-[#9C3D32] font-bold border-b border-[#9C3D32] pb-2"
        >
          Choose Your Tone
        </button>
      )}
    </div>
  );
};

const Aesthetics: React.FC<{ preferences: UserPreferences, setPreferences: React.Dispatch<React.SetStateAction<UserPreferences>>, onComplete: () => void }> = ({ preferences, setPreferences, onComplete }) => (
  <div className="min-h-screen flex flex-col items-center justify-center p-12 bg-[#F4F1EC] animate-fade-in">
    <h2 className="font-display text-3xl mb-12">Personalize your feed</h2>
    
    <div className="w-full space-y-12">
      <div className="space-y-4">
        <p className="text-[10px] uppercase tracking-[0.3em] text-[#6F6A64]">Color Mood</p>
        <div className="grid grid-cols-3 gap-3">
          {(['warm', 'neutral', 'faded'] as const).map(m => (
            <button 
              key={m} 
              onClick={() => setPreferences(prev => ({ ...prev, colorMood: m }))}
              className={`p-4 bg-white border rounded-xl text-[12px] font-serif capitalize shadow-sm transition-all ${preferences.colorMood === m ? 'border-[#9C3D32] ring-1 ring-[#9C3D32] text-[#2E2A26]' : 'border-[#E8E4D9] text-[#6F6A64]'}`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <p className="text-[10px] uppercase tracking-[0.3em] text-[#6F6A64]">Primary Font</p>
        <div className="grid grid-cols-2 gap-3">
          <button 
            onClick={() => setPreferences(prev => ({ ...prev, fontStyle: 'typewriter' }))}
            className={`p-4 bg-white border rounded-xl font-typewriter text-sm shadow-sm transition-all ${preferences.fontStyle === 'typewriter' ? 'border-[#9C3D32] ring-1 ring-[#9C3D32] text-[#2E2A26]' : 'border-[#E8E4D9] text-[#6F6A64]'}`}
          >
            Typewriter
          </button>
          <button 
            onClick={() => setPreferences(prev => ({ ...prev, fontStyle: 'serif' }))}
            className={`p-4 bg-white border rounded-xl font-serif text-lg shadow-sm transition-all ${preferences.fontStyle === 'serif' ? 'border-[#9C3D32] ring-1 ring-[#9C3D32] text-[#2E2A26]' : 'border-[#E8E4D9] text-[#6F6A64]'}`}
          >
            Instrument Serif
          </button>
        </div>
      </div>
    </div>

    <button 
      onClick={onComplete}
      className="mt-16 w-full py-4 bg-[#2E2A26] text-white text-[10px] uppercase tracking-[0.4em] font-bold shadow-xl transition-transform active:scale-95"
    >
      Continue
    </button>
  </div>
);

const Auth: React.FC<{ onComplete: (email?: string) => void }> = ({ onComplete }) => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    // Simulate auth
    setTimeout(() => {
      onComplete(email);
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-12 bg-[#F4F1EC] animate-fade-in">
      <h2 className="font-display text-3xl mb-4">Identify yourself</h2>
      <p className="font-serif text-[#6F6A64] text-center mb-12 max-w-[280px] text-2xl">
        Leave an email to keep your postcards safe across devices, or continue as a stranger.
      </p>
      
      <form onSubmit={handleSubmit} className="w-full max-w-xs space-y-6">
        <input 
          type="email" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          required
          className="w-full bg-white border border-[#E8E4D9] rounded-xl p-4 font-sans text-sm focus:outline-none focus:ring-1 focus:ring-[#9C3D32] placeholder:text-[#D1CDBC]"
        />
        <button 
          type="submit"
          disabled={!email || loading}
          className={`w-full py-4 rounded-xl text-white text-[10px] uppercase tracking-[0.4em] font-bold shadow-lg transition-all ${email && !loading ? 'bg-[#2E2A26] active:scale-[0.98]' : 'bg-gray-300'}`}
        >
          {loading ? 'Entering...' : 'Create Account'}
        </button>
      </form>

      <div className="mt-8 flex flex-col items-center">
        <div className="w-8 h-[1px] bg-[#D1CDBC] mb-8"></div>
        <button 
          onClick={() => onComplete()}
          className="text-[10px] uppercase tracking-[0.3em] text-[#6F6A64] border-b border-[#6F6A64] pb-1 hover:text-[#2E2A26] hover:border-[#2E2A26] transition-colors"
        >
          Continue Anonymously
        </button>
      </div>
    </div>
  );
};

const Explore: React.FC = () => (
  <div className="p-6 max-w-lg mx-auto animate-fade-in">
    <h2 className="font-display text-3xl mb-8">Discover moods</h2>
    <div className="grid grid-cols-1 gap-6">
      {[
        { name: 'Midnight Cards', count: '12', color: '#1A1D23', textColor: 'white' },
        { name: 'Morning Light', count: '45', color: '#E8D5B5', textColor: '#2E2A26' },
        { name: 'Quiet Rain', count: '28', color: '#7E8A91', textColor: 'white' },
        { name: 'First Love', count: '19', color: '#C97D7D', textColor: 'white' }
      ].map(cat => (
        <div key={cat.name} className="relative h-32 rounded-2xl overflow-hidden group cursor-pointer" style={{ backgroundColor: cat.color }}>
          <div className="absolute inset-0 p-6 flex flex-col justify-end">
            <span className="text-[10px] uppercase tracking-[0.4em] opacity-60" style={{ color: cat.textColor }}>{cat.count} Moments</span>
            <h3 className="font-display text-3xl" style={{ color: cat.textColor }}>{cat.name}</h3>
          </div>
          <div className="absolute top-4 right-4 opacity-20 group-hover:opacity-40 transition-opacity">
            <svg width="40" height="40" viewBox="0 0 100 100" fill="none" stroke={cat.textColor} strokeWidth="1">
              <circle cx="50" cy="50" r="40" />
              <path d="M50 20 L50 80 M20 50 L80 50" />
            </svg>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const Collections: React.FC<{ savedIds: string[], postcards: Postcard[] }> = ({ savedIds, postcards }) => {
  const savedPostcards = postcards.filter(p => savedIds.includes(p.id));

  return (
    <div className="p-6 max-w-lg mx-auto animate-fade-in">
      <div className="flex justify-between items-end mb-8">
        <h2 className="font-display text-4xl">Saved moments</h2>
        <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400">{savedPostcards.length} Postcards</span>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {savedPostcards.map(p => (
          <div key={p.id} className="aspect-[3/4] rounded-xl bg-white shadow-sm p-2 border border-[#E8E4D9] relative overflow-hidden group">
            <img src={p.imageUrl} className="w-full h-full object-cover rounded-lg filter grayscale-[0.3] brightness-90 group-hover:scale-105 transition-transform duration-700" alt="Saved postcard" />
            <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>
        ))}
        {savedPostcards.length === 0 && (
          <div className="col-span-2 py-20 text-center">
            <p className="font-serif text-[#6F6A64] text-xl">You haven't saved any moments yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

const Profile: React.FC<{ userPostcards: Postcard[] }> = ({ userPostcards }) => {
  const email = localStorage.getItem('postcards_user_email');

  return (
    <div className="p-6 max-w-lg mx-auto animate-fade-in">
      <div className="flex flex-col items-center mb-12">
        <div className="w-24 h-24 rounded-full bg-[#E8E4D9] mb-4 flex items-center justify-center border-4 border-white shadow-sm">
          <span className="font-serif text-4xl text-[#6F6A64]">
            {email ? email.charAt(0).toUpperCase() : 'S'}
          </span>
        </div>
        <h2 className="font-display text-4xl mb-1">{email ? email.split('@')[0] : 'Stranger'}</h2>
        <p className="font-serif text-[#6F6A64] text-xl text-center max-w-[200px]">
          {email ? 'Connected' : 'Browsing anonymously'}
        </p>
      </div>

      <div className="flex justify-center gap-8 mb-12 border-b border-[#E8E4D9] pb-4">
        <button className="text-[10px] uppercase tracking-[0.4em] font-bold text-[#9C3D32]">Sent</button>
        <button className="text-[10px] uppercase tracking-[0.4em] text-gray-400">About</button>
      </div>

      <div className="relative group flex justify-center">
        <div className="w-64 h-80 bg-white shadow-md border border-gray-100 rounded-lg absolute translate-x-4 -rotate-3"></div>
        <div className="w-64 h-80 bg-white shadow-lg border border-gray-100 rounded-lg absolute translate-x-2 rotate-2"></div>
        <div className="w-64 h-80 bg-white shadow-xl border border-gray-100 rounded-lg relative flex flex-col p-4 items-center justify-center text-center">
          <p className="font-serif text-[#6F6A64] text-xl">You have sent {userPostcards.length} postcards this season.</p>
        </div>
      </div>
    </div>
  );
};

const Settings: React.FC<{ preferences: UserPreferences, setPreferences: React.Dispatch<React.SetStateAction<UserPreferences>>, onReset: () => void }> = ({ preferences, setPreferences, onReset }) => {
  const email = localStorage.getItem('postcards_user_email');

  return (
    <div className="p-6 max-w-lg mx-auto animate-fade-in space-y-12">
      <h2 className="font-display text-4xl mb-2">Settings</h2>
      
      {/* Account Info */}
      <div className="p-6 bg-white border border-[#E8E4D9] rounded-2xl flex flex-col items-center">
         <span className="text-[9px] uppercase tracking-[0.3em] text-gray-400 mb-2">Account</span>
         <span className="font-sans text-sm font-medium text-[#2E2A26]">{email || 'Anonymous Guest'}</span>
      </div>

      {/* General Settings */}
      <div className="space-y-6">
        <p className="text-[10px] uppercase tracking-[0.3em] text-[#6F6A64] border-b border-[#E8E4D9] pb-2">Interaction</p>
        {[
          { label: 'Quiet Mode', desc: 'Hide all icons and UI when viewing a postcard.', key: 'quietMode' as const },
        ].map((item) => (
          <div key={item.label} className="flex items-center justify-between py-2">
            <div>
              <h3 className="text-sm font-bold text-[#2E2A26]">{item.label}</h3>
              <p className="text-[11px] font-serif text-[#6F6A64] mt-1">{item.desc}</p>
            </div>
            <button 
              onClick={() => setPreferences(prev => ({ ...prev, quietMode: !prev.quietMode }))}
              className={`w-10 h-6 rounded-full transition-colors relative ${preferences.quietMode ? 'bg-[#7A8450]' : 'bg-gray-200'}`}
            >
              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${preferences.quietMode ? 'right-1' : 'left-1'}`}></div>
            </button>
          </div>
        ))}
      </div>

      {/* Color Mood Section */}
      <div className="space-y-6">
        <p className="text-[10px] uppercase tracking-[0.3em] text-[#6F6A64] border-b border-[#E8E4D9] pb-2">Color Mood</p>
        <div className="grid grid-cols-3 gap-3">
          {(['warm', 'neutral', 'faded'] as const).map(m => (
            <button 
              key={m} 
              onClick={() => setPreferences(prev => ({ ...prev, colorMood: m }))}
              className={`p-3 bg-white border rounded-xl text-[11px] font-serif capitalize shadow-sm transition-all ${preferences.colorMood === m ? 'border-[#9C3D32] ring-1 ring-[#9C3D32] text-[#2E2A26]' : 'border-[#E8E4D9] text-[#6F6A64]'}`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Font Style Section */}
      <div className="space-y-6">
        <p className="text-[10px] uppercase tracking-[0.3em] text-[#6F6A64] border-b border-[#E8E4D9] pb-2">Primary Font</p>
        <div className="grid grid-cols-2 gap-3">
          <button 
            onClick={() => setPreferences(prev => ({ ...prev, fontStyle: 'typewriter' }))}
            className={`p-4 bg-white border rounded-xl font-typewriter text-xs shadow-sm transition-all ${preferences.fontStyle === 'typewriter' ? 'border-[#9C3D32] ring-1 ring-[#9C3D32] text-[#2E2A26]' : 'border-[#E8E4D9] text-[#6F6A64]'}`}
          >
            Typewriter
          </button>
          <button 
            onClick={() => setPreferences(prev => ({ ...prev, fontStyle: 'serif' }))}
            className={`p-4 bg-white border rounded-xl font-serif text-sm shadow-sm transition-all ${preferences.fontStyle === 'serif' ? 'border-[#9C3D32] ring-1 ring-[#9C3D32] text-[#2E2A26]' : 'border-[#E8E4D9] text-[#6F6A64]'}`}
          >
            Instrument Serif
          </button>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="pt-8 border-t border-gray-100">
        <button 
          onClick={onReset}
          className="text-[10px] uppercase tracking-[0.2em] text-[#9C3D32] border-b border-[#9C3D32] pb-1 font-bold"
        >
          Reset Experience
        </button>
      </div>
    </div>
  );
};

// --- Main App Component ---

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.WELCOME);
  const [hasOnboarded, setHasOnboarded] = useState(false);
  const [postcards, setPostcards] = useState<Postcard[]>(MOCK_POSTCARDS);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [preferences, setPreferences] = useState<UserPreferences>({
    colorMood: 'warm',
    fontStyle: 'serif',
    viewLimit: 15,
    quietMode: false
  });

  useEffect(() => {
    const onboarded = localStorage.getItem('postcards_onboarded');
    const storedPrefs = localStorage.getItem('postcards_preferences');
    const storedCards = localStorage.getItem('postcards_custom');
    const storedSaved = localStorage.getItem('postcards_saved');
    
    if (onboarded) setHasOnboarded(true);
    if (storedPrefs) setPreferences(JSON.parse(storedPrefs));
    if (storedSaved) setSavedIds(JSON.parse(storedSaved));
    if (storedCards) {
      const custom = JSON.parse(storedCards);
      setPostcards([...custom, ...MOCK_POSTCARDS]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('postcards_preferences', JSON.stringify(preferences));
  }, [preferences]);

  useEffect(() => {
    localStorage.setItem('postcards_saved', JSON.stringify(savedIds));
  }, [savedIds]);

  const handlePublishPostcard = (newCard: Postcard) => {
    const updatedPostcards = [newCard, ...postcards];
    setPostcards(updatedPostcards);
    
    // Save only custom ones locally
    const customOnly = updatedPostcards.filter(p => !MOCK_POSTCARDS.find(m => m.id === p.id));
    localStorage.setItem('postcards_custom', JSON.stringify(customOnly));
    
    setView(AppView.HOME);
  };

  const completeAuth = (email?: string) => {
    if (email) {
      localStorage.setItem('postcards_user_email', email);
    } else {
      localStorage.removeItem('postcards_user_email');
    }
    localStorage.setItem('postcards_onboarded', 'true');
    setHasOnboarded(true);
    setView(AppView.HOME);
  };

  const handleReset = () => {
    localStorage.clear();
    setHasOnboarded(false);
    setPostcards(MOCK_POSTCARDS);
    setSavedIds([]);
    setPreferences({
      colorMood: 'warm',
      fontStyle: 'serif',
      viewLimit: 15,
      quietMode: false
    });
    setView(AppView.WELCOME);
  };

  // Dynamic Styles based on preferences
  const moodClasses = {
    warm: 'sepia-[0.1] saturate-[0.9] brightness-[1.02]',
    neutral: '',
    faded: 'brightness-[0.9] contrast-[0.9] grayscale-[0.2]'
  };

  const themeClass = preferences.fontStyle === 'serif' ? 'theme-serif' : 'theme-typewriter';

  if (view === AppView.WELCOME) {
    return <Welcome setView={setView} hasOnboarded={hasOnboarded} />;
  }

  if (view === AppView.ONBOARDING) {
    return <Onboarding onComplete={() => setView(AppView.AESTHETICS)} />;
  }

  if (view === AppView.AESTHETICS) {
    return <Aesthetics preferences={preferences} setPreferences={setPreferences} onComplete={() => setView(AppView.AUTH)} />;
  }

  if (view === AppView.AUTH) {
    return <Auth onComplete={completeAuth} />;
  }

  return (
    <div className={`transition-all duration-700 ${moodClasses[preferences.colorMood]} ${themeClass}`}>
      <Layout currentView={view} setView={setView}>
        {view === AppView.HOME && (
          <HomeFeed 
            postcards={postcards} 
            savedIds={savedIds} 
            onToggleSave={(id) => setSavedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])}
          />
        )}
        {view === AppView.CREATE && <CreatePostcard onPublish={handlePublishPostcard} />}
        {view === AppView.EXPLORE && <Explore />}
        {view === AppView.COLLECTIONS && <Collections savedIds={savedIds} postcards={postcards} />}
        {view === AppView.PROFILE && <Profile userPostcards={postcards.filter(p => !MOCK_POSTCARDS.find(m => m.id === p.id))} />}
        {view === AppView.SETTINGS && <Settings preferences={preferences} setPreferences={setPreferences} onReset={handleReset} />}
      </Layout>
    </div>
  );
};

export default App;
