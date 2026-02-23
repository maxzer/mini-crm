import { ref } from 'vue'
import { defineStore } from 'pinia'
import { clientsApi } from '@/api/clients'
import type { Client, ClientFormData } from '@/types/client'

export const useClientsStore = defineStore('clients', () => {
  const clients = ref<Client[]>([])
  const loading = ref(false)
  const selectedClient = ref<Client | null>(null)

  async function fetchAll() {
    loading.value = true
    try {
      clients.value = await clientsApi.getAll()
    } finally {
      loading.value = false
    }
  }

  async function fetchOne(id: number) {
    loading.value = true
    selectedClient.value = null
    try {
      selectedClient.value = await clientsApi.getById(id)
      return selectedClient.value
    } finally {
      loading.value = false
    }
  }

  async function create(data: ClientFormData) {
    const created = await clientsApi.create(data)
    clients.value.push(created)
    return created
  }

  async function update(id: number, data: ClientFormData) {
    const updated = await clientsApi.update(id, data)
    const index = clients.value.findIndex((item) => item.id === id)
    clients.value.splice(index, 1, updated)
    return updated
  }

  async function remove(id: number) {
    await clientsApi.remove(id)
    clients.value = clients.value.filter((item) => item.id !== id)
  }

  return {
    clients,
    loading,
    selectedClient,
    fetchAll,
    fetchOne,
    create,
    update,
    remove 
  }
})
