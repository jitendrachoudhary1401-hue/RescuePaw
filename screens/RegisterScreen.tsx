
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User as UserIcon, ShieldCheck, ArrowRight, Loader2, Building, HeartHandshake, Smartphone, AlertCircle } from 'lucide-react';
import { User, UserRole } from '../types';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../services/firebase';

interface RegisterScreenProps {
  onRegister: (user: User) => void;
}

const RegisterScreen: React.FC<RegisterScreenProps> = ({ onRegister }) => {
  const navigate = useNavigate();
  const [role, setRole] = useState<UserRole>('CITIZEN');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [org, setOrg] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // 1. Create User in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const firebaseUser = userCredential.user;

      // 2. Prepare User Data object
      const newUser: User = {
        id: firebaseUser.uid,
        name,
        email,
        phone,
        role,
        organization: (role === 'NGO' || role === 'VET') ? org : undefined
      };

      // 3. Save User Profile to Firestore
      await setDoc(doc(db, "users", firebaseUser.uid), newUser);

      // 4. Update local state (App.tsx will also catch this via onAuthStateChanged)
      onRegister(newUser);
      navigate('/');

    } catch (err: any) {
      console.error("Registration Error:", err);
      if (err.code === 'auth/email-already-in-use') {
        setError('This email is already registered. Please login.');
      } else if (err.code === 'auth/weak-password') {
        setError('Password should be at least 6 characters.');
      } else {
        setError(err.message || 'Failed to register. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const roles = [
    { id: 'CITIZEN', icon: UserIcon, label: 'Reporter' },
    { id: 'VOLUNTEER', icon: HeartHandshake, label: 'Volunteer' },
    { id: 'NGO', icon: Building, label: 'NGO' },
    { id: 'VET', icon: ShieldCheck, label: 'Vet' }
  ];

  return (
    <div className="flex flex-col h-full animate-in slide-in-from-right-4 duration-500 overflow-y-auto pr-1">
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Join the Mission</h1>
        <p className="text-sm text-gray-500 mt-1 font-medium">Create an account to start helping.</p>
      </div>

      <div className="mb-6">
        <label className="text-[10px] font-bold text-gray-400 uppercase mb-3 block tracking-widest">Select your role</label>
        <div className="grid grid-cols-4 gap-2">
          {roles.map((r) => {
            const Icon = r.icon;
            const isSelected = role === r.id;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => setRole(r.id as UserRole)}
                className={`py-3 px-1 rounded-2xl border transition-all flex flex-col items-center gap-1 active:scale-95 ${
                  isSelected 
                    ? 'bg-emerald-600 border-emerald-600 text-white shadow-lg shadow-emerald-100' 
                    : 'bg-white text-gray-400 border-gray-100 hover:border-emerald-100 hover:text-gray-600'
                }`}
              >
                <Icon className={`w-5 h-5 ${isSelected ? 'text-white' : 'text-gray-300'}`} />
                <span className="text-[9px] font-800 uppercase tracking-tighter">{r.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <form onSubmit={handleRegister} className="space-y-4">
        {error && (
          <div className="p-3 bg-red-50 text-red-600 text-xs font-bold rounded-xl border border-red-100 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" /> {error}
          </div>
        )}

        <div className="space-y-1">
          <label className="text-[10px] font-bold text-gray-500 uppercase ml-1 tracking-widest">Full Name</label>
          <div className="relative">
            <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-gray-50 border-none rounded-2xl py-3.5 pl-10 pr-4 text-sm text-gray-900 focus:ring-4 focus:ring-emerald-50 outline-none transition-all font-medium"
              placeholder="e.g. Alex Johnson"
            />
          </div>
        </div>

        {(role === 'NGO' || role === 'VET') && (
          <div className="space-y-1 animate-in slide-in-from-top-2 duration-300">
            <label className="text-[10px] font-bold text-gray-500 uppercase ml-1 tracking-widest">Organization / Clinic</label>
            <div className="relative">
              <Building className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                required={true}
                value={org}
                onChange={(e) => setOrg(e.target.value)}
                className="w-full bg-gray-50 border-none rounded-2xl py-3.5 pl-10 pr-4 text-sm text-gray-900 focus:ring-4 focus:ring-emerald-50 outline-none transition-all font-medium"
                placeholder="e.g. Hope For Paws"
              />
            </div>
          </div>
        )}

        <div className="space-y-1">
          <label className="text-[10px] font-bold text-gray-500 uppercase ml-1 tracking-widest">Email Address</label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-gray-50 border-none rounded-2xl py-3.5 pl-10 pr-4 text-sm text-gray-900 focus:ring-4 focus:ring-emerald-50 outline-none transition-all font-medium"
              placeholder="e.g. hero@rescue.com"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-bold text-gray-500 uppercase ml-1 tracking-widest">Mobile Number</label>
          <div className="relative">
            <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-gray-50 border-none rounded-2xl py-3.5 pl-10 pr-4 text-sm text-gray-900 focus:ring-4 focus:ring-emerald-50 outline-none transition-all font-medium"
              placeholder="e.g. 98765 43210"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-bold text-gray-500 uppercase ml-1 tracking-widest">Password</label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-gray-50 border-none rounded-2xl py-3.5 pl-10 pr-4 text-sm text-gray-900 focus:ring-4 focus:ring-emerald-50 outline-none transition-all font-medium"
              placeholder="••••••••"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-emerald-600 text-white font-800 py-3.5 rounded-[2rem] shadow-lg shadow-emerald-100 flex items-center justify-center gap-2 mt-2 active:scale-95 transition-transform disabled:bg-gray-200 disabled:shadow-none hover:bg-emerald-700"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
            <>
              Register & Start <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      {/* Login Prominent Link */}
      <div className="mt-8 pt-6 border-t border-gray-100">
        <div className="flex flex-col items-center gap-3">
            <p className="text-sm text-gray-500 font-medium">Already have an account?</p>
            <Link 
                to="/login" 
                className="w-full py-3.5 rounded-[2rem] border-2 border-emerald-100 text-emerald-700 font-800 flex items-center justify-center gap-2 hover:bg-emerald-50 transition-all active:scale-95"
            >
                Log In <ArrowRight className="w-4 h-4" />
            </Link>
        </div>
      </div>
    </div>
  );
};

export default RegisterScreen;
