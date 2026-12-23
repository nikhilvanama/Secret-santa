export type AppStage = 'greeting' | 'question' | 'shuffle' | 'reveal' | 'complete';

export type ShufflePhase = 'counting' | 'shuffling' | 'pick' | 'opening';

export interface GiftVoucher {
  id: 'myntra';
  brand: string;
  amount: string;
  tagline: string;
}

export const MYNTRA_VOUCHER: GiftVoucher = {
  id: 'myntra',
  brand: 'Myntra',
  amount: '₹500',
  tagline: 'Fashion, Apparel & Lifestyle Gift Card',
};

export interface MysteryEnvelope {
  id: string;
  paperColor: string;
  flapColor: string;
  innerFoil: string;
  borderColor: string;
  sealColor: string;
}

const UNIFORM_ENVELOPE: Omit<MysteryEnvelope, 'id'> = {
  paperColor: '#9f1239',
  flapColor: '#881337',
  innerFoil: '#f3cf72',
  borderColor: '#e5c158',
  sealColor: '#d4af37',
};

export const MYSTERY_ENVELOPES: MysteryEnvelope[] = [
  { id: 'env-1', ...UNIFORM_ENVELOPE },
  { id: 'env-2', ...UNIFORM_ENVELOPE },
  { id: 'env-3', ...UNIFORM_ENVELOPE },
];

export interface ClaimFormData {
  name: string;
  email: string;
  phone: string;
  submittedAt?: string;
}
