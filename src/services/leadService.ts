import { apiRequest } from './apiClient';

export interface ContactLeadPayload {
  fullName: string;
  email: string;
  mobileNumber: string;
  companyName: string | null;
  enquiryType: string;
  message: string;
  privacyConsent: boolean;
  website?: string;
}

export interface MenzaDemoPayload {
  fullName: string;
  mobileNumber: string;
  email: string | null;
  restaurantName: string;
  city: string;
  businessType: string;
  outletCount: string;
  productInterests: string[];
  additionalRequirements: string | null;
  privacyConsent: boolean;
  website?: string;
}

export interface LeadSubmissionResponse {
  success: boolean;
  leadId: number;
  leadReferenceNo: string;
  status: string;
  message: string;
  isDuplicate: boolean;
}

export interface PublicMenzaPlan {
  subscriptionCode: string;
  subscriptionName: string;
  description?: string;
  durationInDays: number;
  billingCycle: string;
  subscriptionType: string;
  price: number;
  discountAmount: number;
  finalPrice: number;
  baseCommissionPercentage: number;
  minCommissionFloorPerOrder: number;
  includedWalletCredit: number;
  isInventory: boolean;
  isTrial: boolean;
  enabledFeatures: string[];
}

function getAttributionMetadata() {
  const params = new URLSearchParams(window.location.search || '');
  return {
    sourcePage: window.location.pathname || '/',
    utmSource: params.get('utm_source') || null,
    utmMedium: params.get('utm_medium') || null,
    utmCampaign: params.get('utm_campaign') || null
  };
}

export const leadService = {
  submitContactLead(payload: ContactLeadPayload): Promise<LeadSubmissionResponse> {
    return apiRequest<LeadSubmissionResponse>('/api/leads/contact', {
      method: 'POST',
      body: JSON.stringify({
        ...payload,
        ...getAttributionMetadata(),
        leadSource: 'QubeNexus Website'
      })
    });
  },

  submitMenzaDemo(payload: MenzaDemoPayload): Promise<LeadSubmissionResponse> {
    return apiRequest<LeadSubmissionResponse>('/api/leads/menza-demo', {
      method: 'POST',
      body: JSON.stringify({
        ...payload,
        ...getAttributionMetadata(),
        leadSource: 'Menza Product Website'
      })
    });
  },

  fetchPublicMenzaPlans(): Promise<{ success: boolean; plans: PublicMenzaPlan[] }> {
    return apiRequest<{ success: boolean; plans: PublicMenzaPlan[] }>('/api/leads/menza-plans', {
      method: 'GET'
    });
  }
};
