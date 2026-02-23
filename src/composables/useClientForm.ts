import { reactive } from 'vue'
import useVuelidate from '@vuelidate/core'
import { required, minLength, email, helpers } from '@vuelidate/validators'
import type { Client, ClientFormData } from '@/types/client'

const rules = {
  name: {
    required: helpers.withMessage('Введите имя', required),
    minLength: helpers.withMessage('Минимум 2 символа', minLength(2)),
  },
  email: {
    required: helpers.withMessage('Введите email', required),
    email: helpers.withMessage('Неверный формат', email),
  },
  phone: {required: helpers.withMessage('Введите телефон', required),},
}

export function useClientForm(initial?: Partial<Client>) {
  const form = reactive<ClientFormData>({
    name: initial?.name || '',
    email: initial?.email || '',
    phone: initial?.phone || '',
    status: initial?.status || 'new',
  })

  const v$ = useVuelidate(rules, form)

  function initFrom(client: Client) {
    form.name = client.name
    form.email = client.email
    form.phone = client.phone
    form.status = client.status
    v$.value.$reset()
  }

  return {
    form,
    v$,
    initFrom 
  }
}
