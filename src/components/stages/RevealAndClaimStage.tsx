import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2, Sparkles, Gift } from 'lucide-react';
import { MyntraChristmasCard } from '../common/MyntraChristmasCard';
import winterVillageDay from '../../assets/winter-village-day.jpg';
import cottageInterior from '../../assets/cottage-interior.jpg';
import thankyouBg from '../../assets/thankyou-bg.jpg';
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

    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError('Please enter your name, email address, and phone number.');
      return;
    }

    setSubmitting(true);

    const submittedAt = new Date().toISOString();
    const savedRecord: ClaimFormData = {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      submittedAt,
    };

    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;
    const payload = {
      access_key: accessKey || '',
      subject: `Secret Santa Gift Claimed: ${voucher.brand} (${voucher.amount})`,
      from_name: 'Secret Santa Experience',
      recipient_name: savedRecord.name,
      recipient_email: savedRecord.email,
      recipient_phone: savedRecord.phone,
      chosen_voucher: `${voucher.brand} - ${voucher.amount}`,
    };

    try {
      // Save locally so /form always shows the submission even without email setup
      if (!accessKey || accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
        await new Promise((r) => setTimeout(r, 500));
        onSuccess(savedRecord);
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

      onSuccess(savedRecord);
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
        position: 'relative',
        zIndex: 25,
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
            required
            placeholder="Phone / WhatsApp Number (for Myntra voucher) *"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="input-luxury"
          />
        </div>

        {error && (
          <div style={{ fontSize: '0.84rem', color: '#be123c', fontWeight: 500, textAlign: 'center' }}>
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

const STORY_VIDEOS = [
  { src: '/village.mp4', poster: winterVillageDay, caption: 'Chapter I • The Snowy Village' },
  { src: '/delivery.mp4', poster: cottageInterior, caption: 'Chapter II • Inside the Cottage' },
  { src: '/santa-finale.mp4', poster: thankyouBg, caption: "Chapter III • Santa's Sleigh" },
];

export function CompleteStage({ voucher, claimData }: CompleteStageProps) {
  const reelItems = [...STORY_VIDEOS, ...STORY_VIDEOS];

  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="ui-interactive"
      style={{
        maxWidth: '940px',
        width: '100%',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
        gap: '1.75rem',
        alignItems: 'center',
        position: 'relative',
        zIndex: 25,
      }}
    >
      {/* Left: Warm Thank You Card */}
      <div
        className="glass-panel"
        style={{
          padding: '2.35rem 2rem',
          textAlign: 'center',
          background: 'rgba(255, 255, 255, 0.9)',
          boxShadow: '0 26px 65px rgba(136, 19, 55, 0.22), 0 0 36px rgba(243, 207, 114, 0.3)',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.32rem 0.95rem',
            borderRadius: '999px',
            background: 'rgba(159, 18, 57, 0.08)',
            border: '1px solid rgba(159, 18, 57, 0.22)',
            color: '#9f1239',
            fontSize: '0.72rem',
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            marginBottom: '1.05rem',
          }}
        >
          <Sparkles size={13} />
          <span>Gift Claimed</span>
        </div>

        <div
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            margin: '0 auto 1.1rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #9f1239 0%, #be123c 100%)',
            border: '2.5px solid #f3cf72',
            color: '#fffbeb',
            boxShadow: '0 10px 26px rgba(159, 18, 57, 0.3)',
          }}
        >
          <CheckCircle2 size={30} />
        </div>

        <h2
          className="font-display"
          style={{
            fontSize: 'clamp(1.75rem, 3.8vw, 2.2rem)',
            fontWeight: 700,
            color: '#881337',
            marginBottom: '0.6rem',
          }}
        >
          Thank You, {claimData.name}!
        </h2>

        <p style={{ fontSize: '0.95rem', lineHeight: 1.65, color: '#334155', marginBottom: '1.3rem' }}>
          Your{' '}
          <strong style={{ color: '#9f1239' }}>
            {voucher.brand} {voucher.amount} Gift Card
          </strong>{' '}
          will be sent shortly to{' '}
          <strong style={{ color: '#0f172a' }}>{claimData.email}</strong> &amp;{' '}
          <strong style={{ color: '#0f172a' }}>{claimData.phone}</strong>.
        </p>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.55rem 1.05rem',
            borderRadius: '12px',
            background: 'rgba(243, 207, 114, 0.18)',
            border: '1px solid rgba(212, 175, 55, 0.4)',
            color: '#7f1d1d',
            fontSize: '0.84rem',
            fontWeight: 600,
            marginBottom: '1.25rem',
          }}
        >
          <Gift size={16} />
          <span>Santa&apos;s sleigh is on the way!</span>
        </div>

        <div
          style={{
            fontSize: '0.82rem',
            color: '#64748b',
            paddingTop: '0.95rem',
            borderTop: '1px solid rgba(15, 23, 42, 0.1)',
          }}
        >
          Wishing you a joyful Merry Christmas &amp; a wonderful New Year!
        </div>
      </div>

      {/* Right: Slow Vertical 3-Video Storybook Carousel */}
      <div
        className="glass-panel"
        style={{
          padding: '1rem',
          background: 'rgba(255, 255, 255, 0.82)',
          boxShadow: '0 24px 55px rgba(15, 23, 42, 0.18)',
        }}
      >
        <div
          style={{
            fontSize: '0.72rem',
            fontWeight: 700,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: '#9f1239',
            textAlign: 'center',
            marginBottom: '0.7rem',
          }}
        >
          Your Christmas Storybook
        </div>

        <div
          style={{
            height: '420px',
            overflow: 'hidden',
            position: 'relative',
            borderRadius: '14px',
            maskImage: 'linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)',
          }}
        >
          <motion.div
            animate={{ y: ['0%', '-50%'] }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.95rem',
              paddingBottom: '0.95rem',
            }}
          >
            {reelItems.map((item, idx) => (
              <div
                key={`${item.src}-${idx}`}
                style={{
                  borderRadius: '12px',
                  overflow: 'hidden',
                  border: '1.5px solid rgba(212, 175, 55, 0.5)',
                  background: '#0f172a',
                  boxShadow: '0 10px 24px rgba(15, 23, 42, 0.16)',
                  position: 'relative',
                  flexShrink: 0,
                }}
              >
                <video
                  src={item.src}
                  poster={item.poster}
                  autoPlay
                  loop
                  muted
                  playsInline
                  style={{
                    width: '100%',
                    aspectRatio: '16 / 9',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    bottom: 0,
                    padding: '0.45rem 0.75rem',
                    background: 'linear-gradient(to top, rgba(15, 23, 42, 0.85), transparent)',
                    color: '#fffbeb',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    letterSpacing: '0.04em',
                  }}
                >
                  {item.caption}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
