export interface User {
  id?: string
  name: string
  regNo: string
  yearOfStudy: string
  email: string
  category: string
  token?: string
  expires_at?: string
}

export interface Project {
  id: string
  title: string
  description: string
  category: string
  suggested_by: string
  status: 'pending' | 'approved' | 'rejected'
}