import type { Client, ClientFormData } from '@/types/client'

const sleep = (ms = 200 + Math.random() * 300) => new Promise((res) => setTimeout(res, ms))

let nextId = Date.now()

const clients: Client[] = [
  {
    id: 1,
    name: 'Иванов Иван',
    email: 'ivanov@mail.ru',
    phone: '+7 916 321-44-12',
    status: 'active',
    createdAt: '2024-11-05',
  },
  {
    id: 2,
    name: 'Петрова Мария',
    email: 'maria.p@gmail.com',
    phone: '+7 903 556-22-10',
    status: 'new',
    createdAt: '2025-01-14',
  },
  {
    id: 3,
    name: 'Сидоров Алексей',
    email: 'sidorov@yandex.ru',
    phone: '+7 925 118-07-53',
    status: 'active',
    createdAt: '2024-12-20',
  },
  {
    id: 4,
    name: 'Козлова Анна',
    email: 'kozlova.a@inbox.ru',
    phone: '+7 977 400-61-38',
    status: 'blocked',
    createdAt: '2024-10-03',
  },
  {
    id: 5,
    name: 'Волков Дмитрий',
    email: 'volkov.d@mail.ru',
    phone: '+7 916 773-90-25',
    status: 'new',
    createdAt: '2025-02-01',
  },
  {
    id: 6,
    name: 'Новикова Елена',
    email: 'novikova@gmail.com',
    phone: '+7 903 214-55-87',
    status: 'active',
    createdAt: '2025-01-22',
  },
]

export const clientsApi = {
  async getAll() {
    await sleep()
    return [...clients]
  },

  async getById(id: number) {
    const client = clients.find((item) => item.id === id)
    if (!client) {
      throw new Error(`Клиент #${id} не найден`)
    }
    await sleep()
    return { ...client }
  },

  async create(data: ClientFormData) {
    const newClient: Client = {
      ...data,
      id: nextId++,
      createdAt: new Date().toISOString().slice(0, 10),
    }
    clients.push(newClient)
    await sleep()
    return { ...newClient }
  },

  async update(id: number, data: ClientFormData) {
    const index = clients.findIndex((item) => item.id === id)
    if (index === -1) {
      throw new Error(`Клиент #${id} не найден`)
    }
    const updated = {
      ...clients[index]!,
      ...data 
    }
    clients[index] = updated
    await sleep()
    return { ...updated }
  },

  async remove(id: number) {
    const index = clients.findIndex((item) => item.id === id)
    if (index === -1) {
      throw new Error(`Клиент #${id} не найден`)
    }
    clients.splice(index, 1)
    await sleep()
  },
}
