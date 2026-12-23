import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2 } from 'lucide-react';
import { MyntraChristmasCard } from '../common/MyntraChristmasCard';
import type { ClaimFormData, GiftVoucher } from '../../types/gift';

interface RevealAndClaimStageProps {
  voucher: GiftVoucher;
  onSuccess: (data: ClaimFormData) => void;
}

export function RevealAndClaimStage({ voucher, onSuccess }: RevealAndClaimStageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim()) {
      setError('Please enter your name and email address.');
      return;
    }

    setSubmitting(true);

    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;
    const payload = {
      access_key: accessKey || '',
      subject: `Secret Santa Gift Claimed: ${voucher.brand} (${voucher.amount})`,
      from_name: 'Secret Santa Experience',
      recipient_name: name.trim(),
      recipient_email: email.trim(),
      recipient_phone: phone.trim() || 'Not provided',
      chosen_voucher: `${voucher.brand} - ${voucher.amount}`,
    };

    try {
      // If no Web3Forms key is configured yet, allow graceful local demo preview
      if (!accessKey || accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
        console.info('[Secret Santa Demo Mode] Form payload:', payload);
        await new Promise((r) => setTimeout(r, 700));
        onSuccess({ name: name.trim(), email: email.trim(), phone: phone.trim() });
        return;
      }

      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as { success?: boolean; message?: string };
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Unable to send your details right now.');
      }

      onSuccess({ name: name.trim(), email: email.trim(), phone: phone.trim() });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 26, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="glass-panel ui-interactive"
      style={{
        maxWidth: '470px',
        width: '100%',
        padding: '2rem 1.75rem',
        textAlign: 'center',
      }}
    >
      {/* Myntra Christmas Gift Card */}
      <div style={{ marginBottom: '1.35rem' }}>
        <MyntraChristmasCard />
      </div>

      <h3
        className="font-display"
        style={{
          fontSize: '1.5rem',
          fontWeight: 600,
          color: '#0f172a',
          marginBottom: '0.35rem',
        }}
      >
        Where should Secret Santa send it?
      </h3>
      <p style={{ fontSize: '0.86rem', color: '#475569', marginBottom: '1.25rem' }}>
        Enter your details below so your {voucher.brand} voucher can be delivered to you.
      </p>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', textAlign: 'left' }}>
        <div>
          <input
            type="text"
            required
            placeholder="Your Full Name *"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="input-luxury"
          />
        </div>
        <div>
          <input
            type="email"
            required
            placeholder="Email Address (for voucher delivery) *"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input-luxury"
          />
        </div>
        <div>
          <input
            type="tel"
            placeholder="Phone / WhatsApp Number (optional)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="input-luxury"
          />
        </div>

        {error && (
          <div style={{ fontSize: '0.84rem', color: '#fda4af', textAlign: 'center' }}>
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="btn-gold"
          style={{
            marginTop: '0.35rem',
            width: '100%',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            opacity: submitting ? 0.7 : 1,
          }}
        >
          {submitting ? (
            <span>Sending to Secret Santa...</span>
          ) : (
            <>
              <Send size={16} />
              <span>Claim My {voucher.amount} Voucher</span>
            </>
          )}
        </button>
      </form>
    </motion.div>
  );
}

interface CompleteStageProps {
  voucher: GiftVoucher;
  claimData: ClaimFormData;
}

export function CompleteStage({ voucher, claimData }: CompleteStageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="glass-panel ui-interactive"
      style={{
        maxWidth: '470px',
        width: '100%',
        padding: '2.5rem 2rem',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          width: '58px',
          height: '58px',
          borderRadius: '50%',
          margin: '0 auto 1.25rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'rgba(16, 185, 129, 0.14)',
          border: '1px solid rgba(5, 150, 105, 0.35)',
          color: '#059669',
        }}
      >
        <CheckCircle2 size={28} />
      </div>

      <h2
        className="font-display"
        style={{
          fontSize: 'clamp(1.9rem, 4.5vw, 2.4rem)',
          fontWeight: 600,
          color: '#0f172a',
          marginBottom: '0.75rem',
        }}
      >
        Thank You, {claimData.name}!
      </h2>

      <p style={{ fontSize: '0.96rem', lineHeight: 1.65, color: '#334155', marginBottom: '1.5rem' }}>
        Your Secret Santa has received your selection for the{' '}
        <strong style={{ color: '#9f1239' }}>
          {voucher.brand} ({voucher.amount})
        </strong>{' '}
        gift card and will send it to{' '}
        <strong style={{ color: '#0f172a' }}>{claimData.email}</strong> shortly.
      </p>

      <div
        style={{
          fontSize: '0.82rem',
          color: '#64748b',
          paddingTop: '1rem',
          borderTop: '1px solid rgba(15, 23, 42, 0.1)',
        }}
      >
        Wishing you a joyful holiday season &amp; a wonderful New Year!
      </div>
    </motion.div>
  );
}
