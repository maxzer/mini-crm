<template>
  <div class="create-page">
    <div class="page-header">
      <Button :icon="'pi pi-arrow-left'" text :severity="'secondary'" @click="goBack" />
      <h1>Новый клиент</h1>
    </div>

    <ClientForm
      v-model:form="form"
      :v$="v$"
      :saving="saving"
      :submit-text="'Создать'"
      @submit="onSubmit"
      @cancel="goBack"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from 'primevue/usetoast'
import ClientForm from '@/components/ClientForm.vue'
import { useClientsStore } from '@/stores/clients'
import { useClientForm } from '@/composables/useClientForm'

const router = useRouter()
const toast = useToast()
const store = useClientsStore()
const saving = ref(false)

const { form, v$ } = useClientForm()

async function onSubmit() {
  if (!(await v$.value.$validate())) {
    return
  }
  saving.value = true
  try {
    await store.create({ ...form })
    toast.add({
      severity: 'success',
      summary: `«${form.name}» добавлен` 
    })
    router.push({ name: 'clients' })
  } catch {
    toast.add({
      severity: 'error',
      summary: 'Не удалось сохранить клиента' 
    })
  } finally {
    saving.value = false
  }
}

function goBack() {
  router.push({ name: 'clients' })
}
</script>

<style scoped lang="scss">
.create-page {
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
</style>
