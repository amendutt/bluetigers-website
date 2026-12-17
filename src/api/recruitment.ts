import axios from 'axios';

export const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'https://bluetigers-backend-production.up.railway.app/api';

export const PORTAL_URL =
  import.meta.env.VITE_PORTAL_URL || 'https://bluetigers-frontend.vercel.app';

export interface PublicJob {
  id: string;
  title: string;
  department?: string;
  positions?: number;
  location?: string;
  salary_min?: number | string;
  salary_max?: number | string;
  required_skills?: string;
  description?: string;
  created_at?: string;
  client?: {
    id: string;
    name: string;
    code?: string;
    district?: string;
  } | null;
}

export interface PublicApplicationPayload {
  job_opening_id: string;
  name: string;
  email: string;
  mobile?: string;
  experience?: string;
  current_location?: string;
  resume_url?: string;
  resumeFile?: File | null;
  notes?: string;
  source?: string;
}

const publicClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 20000,
});

export async function fetchOpenJobs(params?: {
  search?: string;
  department?: string;
  location?: string;
}): Promise<PublicJob[]> {
  const response = await publicClient.get('/recruitment/public/jobs', { params });
  return Array.isArray(response.data?.data) ? response.data.data : [];
}

export async function submitJobApplication(payload: PublicApplicationPayload) {
  const { resumeFile, ...fields } = payload;

  if (resumeFile) {
    const formData = new FormData();
    formData.append('job_opening_id', fields.job_opening_id);
    formData.append('name', fields.name);
    formData.append('email', fields.email);
    if (fields.mobile) formData.append('mobile', fields.mobile);
    if (fields.experience) formData.append('experience', fields.experience);
    if (fields.current_location) formData.append('current_location', fields.current_location);
    if (fields.notes) formData.append('notes', fields.notes);
    formData.append('source', fields.source || 'website');
    formData.append('resume', resumeFile);

    const response = await publicClient.post('/recruitment/public/apply', formData);
    return response.data;
  }

  const response = await publicClient.post('/recruitment/public/apply', {
    ...fields,
    source: fields.source || 'website',
  });
  return response.data;
}
