<template>
  <DataTable
    :value="clients"
    :loading="loading"
    paginator
    :rows="10"
    :rows-per-page-options="[5, 10, 20]"
    removable-sort
    striped-rows
  >
    <template #empty>
      <div class="empty-state">
        <i class="pi pi-users" />
        <p>Клиентов пока нет</p>
      </div>
    </template>

    <Column v-for="col in columns" :key="col.field" v-bind="col" />

    <Column :field="'status'" :header="'Статус'" sortable class="col-status">
      <template #body="{ data }: { data: Client }">
        <Tag
          :value="STATUS_CONFIG[data.status].label"
          :severity="STATUS_CONFIG[data.status].severity"
        />
      </template>
    </Column>

    <Column :field="'createdAt'" :header="'Создан'" sortable class="col-date">
      <template #body="{ data }: { data: Client }">
        {{ formatDate(data.createdAt) }}
      </template>
    </Column>

    <Column class="col-actions">
      <template #body="{ data }: { data: Client }">
        <div class="row-actions">
          <Button
            :icon="'pi pi-pencil'"
            :severity="'info'"
            text
            rounded
            @click="emit('edit', data)"
          />
          <Button
            :icon="'pi pi-trash'"
            :severity="'danger'"
            text
            rounded
            @click="emit('delete', data)"
          />
        </div>
      </template>
    </Column>
  </DataTable>
</template>

<script setup lang="ts">
import type { Client, ClientStatus } from '@/types/client'

defineProps<{
  clients: Client[]
  loading: boolean
}>()

const emit = defineEmits<{
  edit: [client: Client]
  delete: [client: Client]
}>()

const columns = [
  {
    field: 'name',
    header: 'Имя',
    sortable: true,
    class: 'col-name',
  },
  {
    field: 'email',
    header: 'Email',
    sortable: true,
    class: 'col-email',
  },
  {
    field: 'phone',
    header: 'Телефон',
    class: 'col-phone',
  },
] as const

const STATUS_CONFIG: Record<
  ClientStatus,
  { label: string; severity: 'info' | 'success' | 'danger' }
> = {
  new: {
    label: 'Новый',
    severity: 'info',
  },
  active: {
    label: 'Активный',
    severity: 'success',
  },
  blocked: {
    label: 'Заблокирован',
    severity: 'danger',
  },
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('ru-RU')
}
</script>

<style scoped lang="scss">
.empty-state {
  text-align: center;
  padding: 2.5rem 0;
  color: var(--p-text-muted-color, #888);

  i {
    font-size: 2.5rem;
    margin-bottom: 0.75rem;
    display: block;
  }
}

.row-actions {
  display: flex;
  gap: 0.5rem;
}

.col-name {
  min-width: 150px;
}

.col-email {
  min-width: 180px;
}

.col-phone {
  min-width: 140px;
}

.col-status {
  min-width: 120px;
}

.col-date {
  min-width: 130px;
}

.col-actions {
  width: 100px;
}
</style>
