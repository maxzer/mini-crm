<template>
  <div class="clients-page">
    <div class="page-header">
      <h1>Клиенты</h1>
      <Button
        :label="'Добавить'"
        :icon="'pi pi-plus'"
        @click="router.push({ name: 'client-create' })"
      />
    </div>

    <ClientFilters v-model:search="search" v-model:status="statusFilter" />

    <ClientTable :clients="filtered" :loading="store.loading" @edit="onEdit" @delete="onDelete" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from 'primevue/usetoast'
import { useConfirm } from 'primevue/useconfirm'
import { refDebounced } from '@vueuse/core'
import ClientTable from '@/components/ClientTable.vue'
import ClientFilters from '@/components/ClientFilters.vue'
import { useClientsStore } from '@/stores/clients'
import type { Client, ClientStatus } from '@/types/client'

const router = useRouter()
const toast = useToast()
const confirm = useConfirm()
const store = useClientsStore()

const search = ref('')
const statusFilter = ref<ClientStatus | null>(null)
const debouncedSearch = refDebounced(search, 300)

const filtered = computed(() => {
  const query = debouncedSearch.value.toLowerCase()
  return store.clients.filter((client) => {
    const matchesSearch =
      !query ||
      client.name.toLowerCase().includes(query) ||
      client.email.toLowerCase().includes(query)
    return matchesSearch && (!statusFilter.value || client.status === statusFilter.value)
  })
})

function onEdit(client: Client) {
  router.push({
    name: 'client-edit',
    params: { id: client.id } 
  })
}

function onDelete(client: Client) {
  confirm.require({
    message: `Удалить клиента «${client.name}»?`,
    header: 'Подтверждение',
    icon: 'pi pi-exclamation-triangle',
    acceptLabel: 'Удалить',
    rejectLabel: 'Отмена',
    acceptClass: 'p-button-danger',
    accept: () => {
      store
        .remove(client.id)
        .then(() => {
          toast.add({
            severity: 'success',
            summary: `«${client.name}» удалён` 
          })
        })
        .catch(() => {
          toast.add({
            severity: 'error',
            summary: `Не удалось удалить «${client.name}»` 
          })
        })
    },
  })
}

onMounted(() => store.fetchAll())
</script>

<style scoped lang="scss">
.clients-page {
  max-width: 1100px;
  margin: 0 auto;
  padding: 1rem;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;

  h1 {
    font-size: 1.5rem;
    font-weight: 700;
    margin: 0;
  }
}
</style>
