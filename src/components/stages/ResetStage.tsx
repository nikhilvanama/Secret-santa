import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Lock, RotateCcw, ArrowLeft } from 'lucide-react';

interface ResetStageProps {
  onResetSuccess: () => void;
  onCancel: () => void;
}

export function ResetStage({ onResetSuccess, onCancel }: ResetStageProps) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (password === 'Nikhil@15') {
      setError(null);
      onResetSuccess();
    } else {
      setError('Incorrect password. Please try again.');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45 }}
      className="glass-panel ui-interactive"
      style={{
        maxWidth: '420px',
        width: '100%',
        padding: '2.25rem 1.85rem',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          width: '48px',
          height: '48px',
          borderRadius: '50%',
          margin: '0 auto 1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'rgba(159, 18, 57, 0.1)',
          border: '1px solid rgba(159, 18, 57, 0.3)',
          color: '#9f1239',
        }}
      >
        <Lock size={20} />
      </div>

      <h2
        className="font-display"
        style={{
          fontSize: '1.65rem',
          fontWeight: 700,
          color: '#0f172a',
          marginBottom: '0.4rem',
        }}
      >
        Reset Secret Santa
      </h2>
      <p style={{ fontSize: '0.88rem', color: '#475569', marginBottom: '1.4rem' }}>
        Enter the admin password to reset the gift experience.
      </p>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        <input
          type="password"
          required
          autoFocus
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="input-luxury"
        />

        {error && (
          <div style={{ fontSize: '0.84rem', color: '#be123c', fontWeight: 500 }}>
            {error}
          </div>
        )}

        <button
          type="submit"
          className="btn-crimson-gold"
          style={{
            width: '100%',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            marginTop: '0.25rem',
          }}
        >
          <RotateCcw size={16} />
          <span>Reset Experience</span>
        </button>

        <button
          type="button"
          onClick={onCancel}
          className="btn-ghost"
          style={{
            width: '100%',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.45rem',
            padding: '0.7rem 1.2rem',
            fontSize: '0.88rem',
          }}
        >
          <ArrowLeft size={15} />
          <span>Back</span>
        </button>
      </form>
    </motion.div>
  );
}
