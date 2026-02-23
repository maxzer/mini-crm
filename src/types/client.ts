export interface Client {
  id: number
  name: string
  email: string
  phone: string
  status: 'new' | 'active' | 'blocked'
  createdAt: string
}

export type ClientStatus = Client['status']

export type ClientFormData = Omit<Client, 'id' | 'createdAt'>
