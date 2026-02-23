<template>
  <div class="client-form">
    <div class="field">
      <label for="name">Имя</label>
      <InputText
        id="name"
        v-model="form.name"
        :placeholder="'Введите имя'"
        :class="{ 'p-invalid': v$.name.$error }"
      />
      <small v-if="v$.name.$error" class="p-error">{{ v$.name.$errors[0].$message }}</small>
    </div>

    <div class="field">
      <label for="email">Email</label>
      <InputText
        id="email"
        v-model="form.email"
        :placeholder="'name@example.com'"
        :class="{ 'p-invalid': v$.email.$error }"
      />
      <small v-if="v$.email.$error" class="p-error">{{ v$.email.$errors[0].$message }}</small>
    </div>

    <div class="field">
      <label for="phone">Телефон</label>
      <InputMask
        id="phone"
        v-model="form.phone"
        :placeholder="'Введите телефон'"
        :mask="'+7 999 999-99-99'"
        :class="{ 'p-invalid': v$.phone.$error }"
      />
      <small v-if="v$.phone.$error" class="p-error">{{ v$.phone.$errors[0].$message }}</small>
    </div>

    <div class="field">
      <label for="status">Статус</label>
      <Select
        id="status"
        v-model="form.status"
        :options="statusOptions"
        :option-label="'label'"
        :option-value="'value'"
      />
    </div>

    <div class="actions">
      <Button
        :label="submitText ?? 'Сохранить'"
        :icon="'pi pi-check'"
        :loading="saving"
        @click="$emit('submit')"
      />
      <Button :label="'Отмена'" :severity="'secondary'" outlined @click="$emit('cancel')" />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ClientFormData, ClientStatus } from '@/types/client'
import type { Validation } from '@vuelidate/core'

const form = defineModel<ClientFormData>('form', { required: true })

defineProps<{
  v$: Validation
  saving: boolean
  submitText?: string
}>()

defineEmits<{
  submit: []
  cancel: []
}>()

const statusOptions: { label: string; value: ClientStatus }[] = [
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
.client-form {
  max-width: 460px;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;

  label {
    font-weight: 500;
  }
}

.actions {
  display: flex;
  gap: 0.75rem;
  margin-top: 0.5rem;
}
</style>
