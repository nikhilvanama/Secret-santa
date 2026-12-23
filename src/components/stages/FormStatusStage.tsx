import { motion } from 'framer-motion';
import { CheckCircle2, Clock, ArrowLeft, User, Mail, Phone, Gift } from 'lucide-react';
import type { ClaimFormData } from '../../types/gift';

interface FormStatusStageProps {
  claimData: ClaimFormData | null;
  onBack: () => void;
}

export function FormStatusStage({ claimData, onBack }: FormStatusStageProps) {
  const isSubmitted = claimData !== null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45 }}
      className="glass-panel ui-interactive"
      style={{
        maxWidth: '480px',
        width: '100%',
        padding: '2.25rem 1.85rem',
        textAlign: 'center',
        position: 'relative',
        zIndex: 25,
      }}
    >
      <div
        style={{
          width: '52px',
          height: '52px',
          borderRadius: '50%',
          margin: '0 auto 1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: isSubmitted ? 'rgba(16, 185, 129, 0.14)' : 'rgba(245, 158, 11, 0.14)',
          border: `1px solid ${isSubmitted ? 'rgba(5, 150, 105, 0.35)' : 'rgba(217, 119, 6, 0.35)'}`,
          color: isSubmitted ? '#059669' : '#d97706',
        }}
      >
        {isSubmitted ? <CheckCircle2 size={24} /> : <Clock size={24} />}
      </div>

      <h2
        className="font-display"
        style={{
          fontSize: '1.65rem',
          fontWeight: 700,
          color: '#0f172a',
          marginBottom: '0.35rem',
        }}
      >
        {isSubmitted ? 'Gift Form Submitted' : 'Not Filled Yet'}
      </h2>

      <p style={{ fontSize: '0.88rem', color: '#475569', marginBottom: '1.5rem' }}>
        {isSubmitted
          ? 'Her contact details have been saved. You can send the Myntra ₹500 voucher now.'
          : 'No submission recorded in this browser yet.'}
      </p>

      {isSubmitted && (
        <div
          style={{
            background: 'rgba(255, 255, 255, 0.72)',
            border: '1px solid rgba(191, 144, 42, 0.32)',
            borderRadius: '14px',
            padding: '1rem 1.15rem',
            textAlign: 'left',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
            marginBottom: '1.5rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.92rem', color: '#0f172a' }}>
            <User size={16} color="#9f1239" />
            <span><strong>Name:</strong> {claimData.name}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.92rem', color: '#0f172a' }}>
            <Mail size={16} color="#9f1239" />
            <span><strong>Email:</strong> {claimData.email}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.92rem', color: '#0f172a' }}>
            <Phone size={16} color="#9f1239" />
            <span><strong>Phone:</strong> {claimData.phone}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.92rem', color: '#0f172a' }}>
            <Gift size={16} color="#9f1239" />
            <span><strong>Voucher:</strong> Myntra ₹500 Gift Card</span>
          </div>
          {claimData.submittedAt && (
            <div style={{ fontSize: '0.76rem', color: '#64748b', paddingTop: '0.35rem', borderTop: '1px solid rgba(15,23,42,0.08)' }}>
              Submitted: {new Date(claimData.submittedAt).toLocaleString()}
            </div>
          )}
        </div>
      )}

      <button
        type="button"
        onClick={onBack}
        className="btn-crimson-gold"
        style={{
          width: '100%',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.5rem',
        }}
      >
        <ArrowLeft size={16} />
        <span>Back to Experience</span>
      </button>
    </motion.div>
  );
}
