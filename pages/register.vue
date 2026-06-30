<template>
  <main class="register">
    <h1 class="register__heading">Create an account</h1>

    <div v-if="success" class="register__success" data-testid="success-message">
      {{ success }}
    </div>

    <form v-else class="register__form" @submit.prevent="handleSubmit">
      <UiInput
        v-model="form.name"
        label="Full Name"
        placeholder="Jane Smith"
        :error="errors.name"
        data-testid="input-name"
      />
      <UiInput
        v-model="form.email"
        label="Email"
        placeholder="jane@example.com"
        :error="errors.email"
        data-testid="input-email"
      />
      <UiSelect
        v-model="form.role"
        label="Role"
        :options="roleOptions"
        :error="errors.role"
        data-testid="select-role"
      />
      <UiButton
        label="Register"
        variant="primary"
        :loading="loading"
        type="submit"
        data-testid="submit-button"
      />
    </form>
  </main>
</template>

<script setup lang="ts">
import type { SelectOption } from 'ui-lib'

const form = reactive({ name: '', email: '', role: '' })
const errors = reactive<Record<string, string>>({ name: '', email: '', role: '' })
const loading = ref(false)
const success = ref('')

const roleOptions: SelectOption[] = [
  { label: 'Developer', value: 'Developer' },
  { label: 'Designer', value: 'Designer' },
  { label: 'Manager', value: 'Manager' },
]

async function handleSubmit() {
  // Clear previous errors
  errors.name = ''
  errors.email = ''
  errors.role = ''

  loading.value = true

  try {
    const res = await $fetch<{
      success: boolean
      message?: string
      errors?: Record<string, string>
    }>('/api/user', {
      method: 'POST',
      body: { name: form.name, email: form.email, role: form.role },
    })

    if (res.success) {
      success.value = res.message ?? 'User registered successfully'
    } else if (res.errors) {
      Object.assign(errors, res.errors)
    }
  } catch (err: unknown) {
    // $fetch throws on non-2xx; unwrap the body if available
    const data = (err as { data?: { errors?: Record<string, string> } }).data
    if (data?.errors) {
      Object.assign(errors, data.errors)
    } else {
      errors.email = 'An unexpected error occurred. Please try again.'
    }
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.register {
  max-width: 480px;
  margin: 60px auto;
  padding: 0 24px;
  font-family: system-ui, sans-serif;
}

.register__heading {
  font-size: 24px;
  font-weight: 700;
  color: #111827;
  margin-bottom: 28px;
}

.register__form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.register__success {
  padding: 16px 20px;
  background: #f0fdf4;
  border: 1.5px solid #86efac;
  border-radius: 8px;
  color: #166534;
  font-size: 15px;
  font-weight: 500;
}
</style>
