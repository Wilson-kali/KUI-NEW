const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'

export const api = {
  register: (data: any) => 
    fetch(`${API_URL}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }),
  
  sendOtp: (email: string) =>
    fetch(`${API_URL}/send-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    }),
  
  verifyOtp: (email: string, otp: string) =>
    fetch(`${API_URL}/verify-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, otp })
    }),
  
  getProjects: () =>
    fetch(`${API_URL}/projects`),
  
  createProject: (data: any) =>
    fetch(`${API_URL}/projects`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
}