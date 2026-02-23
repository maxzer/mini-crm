<template>
  <div class="edit-page">
    <div class="page-header">
      <Button :icon="'pi pi-arrow-left'" text :severity="'secondary'" @click="goBack" />
      <h1>Редактирование</h1>
    </div>

    <div v-if="store.loading" class="loading">
      <ProgressSpinner />
    </div>

    <div v-else-if="loadError" class="error">{{ loadError }}</div>

    <ClientForm
      v-else
      v-model:form="form"
      :v$="v$"
      :saving="saving"
      @submit="onSubmit"
      @cancel="goBack"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from 'primevue/usetoast'
import ClientForm from '@/components/ClientForm.vue'
import { useClientsStore } from '@/stores/clients'
import { useClientForm } from '@/composables/useClientForm'

const props = defineProps<{ id: number }>()

const router = useRouter()
const toast = useToast()
const store = useClientsStore()
const saving = ref(false)
const loadError = ref('')

const { form, v$, initFrom } = useClientForm()

async function onSubmit() {
  if (!(await v$.value.$validate())) {
    return
  }
  saving.value = true
  try {
    await store.update(props.id, { ...form })
    toast.add({
      severity: 'success',
      summary: `«${form.name}» сохранён` 
    })
    router.push({ name: 'clients' })
  } catch {
    toast.add({
      severity: 'error',
      summary: 'Не удалось сохранить изменения' 
    })
  } finally {
    saving.value = false
  }
}

function goBack() {
  router.push({ name: 'clients' })
}

onMounted(async () => {
  try {
    const client = await store.fetchOne(props.id)
    initFrom(client)
  } catch (e: unknown) {
    loadError.value = e instanceof Error ? e.message : 'Неизвестная ошибка'
  }
})
</script>

<style scoped lang="scss">
.edit-page {
  max-width: 1100px;
  margin: 0 auto;
  padding: 1rem;
}

.page-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;

  h1 {
    font-size: 1.5rem;
    font-weight: 700;
    margin: 0;
  }
}

.loading {
  text-align: center;
  padding: 2.5rem 0;
}

.error {
  padding: 1rem;
  color: #ef4444;
}
</style>
