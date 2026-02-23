<template>
  <div class="filters">
    <InputText
      v-model="searchValue"
      :placeholder="'Поиск по имени или email...'"
      class="search-input"
    />
    <Select
      v-model="statusValue"
      :options="statuses"
      :option-label="'label'"
      :option-value="'value'"
      :placeholder="'Статус'"
      class="status-select"
    />
  </div>
</template>

<script setup lang="ts">
import type { ClientStatus } from '@/types/client'

const searchValue = defineModel<string>('search', { required: true })
const statusValue = defineModel<ClientStatus | null>('status', { required: true })

const statuses: { label: string; value: ClientStatus | null }[] = [
  {
    label: 'Все',
    value: null 
  },
  {
    label: 'Новый',
    value: 'new' 
  },
  {
    label: 'Активный',
    value: 'active' 
  },
  {
    label: 'Заблокирован',
    value: 'blocked' 
  },
]
</script>

<style scoped lang="scss">
.filters {
  display: flex;
  gap: 0.75rem;
  align-items: center;
  flex-wrap: wrap;
  margin-bottom: 1rem;
}

.search-input {
  flex: 1;
  min-width: 200px;
}

.status-select {
  min-width: 150px;
}
</style>
