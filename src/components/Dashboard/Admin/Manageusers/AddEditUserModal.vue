<script setup lang="ts">
import { ref, watch, defineProps, defineEmits, computed } from 'vue';
import Dialog from '@/components/ui/dialog/Dialog.vue';
import Button from '@/components/ui/button/Button.vue';

import type { User, Office } from '@/types/user';

import { createUserApi, updateUserApi } from '@/components/store/ManageUser.ts';
import { offices } from '@/data/users';

import toast from '@/components/ui/message/toast';

const props = defineProps<{
  isOpen: boolean;
  currentUser: User | null;
}>();

const emit = defineEmits(['close', 'user-saved']);

const isLoading = ref(false);

const getOfficeById = (id: string): Office | undefined => {
  return offices.find(o => o.id === id);
};

const form = ref<Partial<User>>({
  fullName: '',
  username: '',
  password: '',
  email: '',
  office: { id: '', name: '', code: '' },
  division: '',
  userRole: '',
  status: 'Activated',
  role: '',
});

const isNewUser = computed(() => !props.currentUser);

watch(
  () => props.isOpen,
  (newVal) => {
    if (newVal) {
      if (props.currentUser) {
        form.value = { ...props.currentUser, password: '' };
        const selectedOffice = getOfficeById(props.currentUser.office.id);
        if (selectedOffice) {
          form.value.office = selectedOffice;
        }
      } else {
        form.value = {
          fullName: '',
          username: '',
          password: '',
          email: '',
          office: { id: '', name: '', code: '' },
          division: '',
          userRole: '',
          status: 'Activated',
          role: '',
        };
      }
    }
  },
  { immediate: true }
);

// Updated validation function to be specific for each field
const validateForm = () => {
  if (!form.value.fullName) {
    toast.addToast({ title: 'Validation Error', description: 'Full Name is required.', type: 'error' });
    return false;
  }
  if (!form.value.username) {
    toast.addToast({ title: 'Validation Error', description: 'Username is required.', type: 'error' });
    return false;
  }
  if (!form.value.email) {
    toast.addToast({ title: 'Validation Error', description: 'Email is required.', type: 'error' });
    return false;
  }
  if (!form.value.office?.id) {
    toast.addToast({ title: 'Validation Error', description: 'Office is required.', type: 'error' });
    return false;
  }
  if (!form.value.division) {
    toast.addToast({ title: 'Validation Error', description: 'Division is required.', type: 'error' });
    return false;
  }
  if (!form.value.userRole) {
    toast.addToast({ title: 'Validation Error', description: 'User Role is required.', type: 'error' });
    return false;
  }
  if (!form.value.status) {
    toast.addToast({ title: 'Validation Error', description: 'Status is required.', type: 'error' });
    return false;
  }
  if (isNewUser.value && !form.value.password) {
    toast.addToast({ title: 'Validation Error', description: 'Password is required for new users.', type: 'error' });
    return false;
  }
  return true;
};

const handleSaveUser = async () => {
  if (!validateForm()) {
    return;
  }
  
  const selectedOffice = getOfficeById(form.value.office?.id || '');
  if (selectedOffice) {
    form.value.office = selectedOffice;
    form.value.role = form.value.userRole;
  } else {
    // Fallback toast if something is wrong with the selected office ID
    toast.addToast({ title: 'Validation Error', description: 'Please select a valid office.', type: 'error' });
    return;
  }

  isLoading.value = true;
  try {
    if (props.currentUser) {
      await updateUserApi(props.currentUser.id, form.value);
      toast.addToast({ title: 'Success', description: 'User updated successfully!', type: 'success' });
    } else {
      await createUserApi(form.value as Omit<User, 'id'>);
      toast.addToast({ title: 'Success', description: 'User added successfully!', type: 'success' });
    }
    
    emit('user-saved');
    emit('close');
  } catch (error: any) {
    console.error('Error saving user:', error);
    toast.addToast({
      title: 'Error',
      description: `Error saving user: ${error.message || 'An unknown error occurred.'}`,
      type: 'error',
    });
  } finally {
    isLoading.value = false;
  }
};

const closeModal = () => {
  emit('close');
};
</script>

<template>
  <Dialog
    :is-open="isOpen"
    @close="closeModal"
    :title="isNewUser ? 'Add New Account' : 'Update Account'"
    type="modal"
    :close-on-overlay-click="true"
  >
    <form @submit.prevent="handleSaveUser" class="space-y-4 p-4 text-black">
      <div>
        <label for="fullName" class="block text-sm font-medium text-gray-700">Full Name</label>
        <input
          type="text"
          id="fullName"
          v-model="form.fullName"
          placeholder="e.g., Juan Dela Cruz"
          class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2"
        />
      </div>
      <div>
        <label for="username" class="block text-sm font-medium text-gray-700">Username</label>
        <input
          type="text"
          id="username"
          v-model="form.username"
          placeholder="e.g., juan.cruz"
          class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2"
        />
      </div>
      <div>
        <label for="email" class="block text-sm font-medium text-gray-700">Email</label>
        <input
          type="email"
          id="email"
          v-model="form.email"
          placeholder="e.g., juan.cruz@example.com"
          class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2"
        />
      </div>
      <div>
        <label for="password" class="block text-sm font-medium text-gray-700">Password</label>
        <input
          type="password"
          id="password"
          v-model="form.password"
          :placeholder="isNewUser ? 'Enter password' : 'Optional (leave blank to keep current)'"
          class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2"
        />
      </div>
      <div>
        <label for="office" class="block text-sm font-medium text-gray-700">Office</label>
        <select
          id="office"
          v-model="form.office!.id"
          class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2"
        >
          <option value="" disabled>-- Select Office --</option>
          <option v-for="officeOption in offices" :key="officeOption.id" :value="officeOption.id">
            {{ officeOption.name }}
          </option>
        </select>
      </div>
      <div>
        <label for="division" class="block text-sm font-medium text-gray-700">Division</label>
        <select
          id="division"
          v-model="form.division"
          class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2"
        >
          <option value="" disabled>-- Select Division --</option>
          <option value="PENR Office">PENR Office</option>
          <option value="LGU Coordination">LGU Coordination</option>
          <option value="HR Section">HR Section</option>
          <option value="Legal Division">Legal Division</option>
          <option value="Planning Division">Planning Division</option>
          <option value="Enforcement Division">Enforcement Division</option>
          <option value="Records Section">Records Section</option>
          <option value="Admin">Admin</option>
          <option value="Finance">Finance</option>
          <option value="IT">IT</option>
        </select>
      </div>
      <div>
        <label for="userRole" class="block text-sm font-medium text-gray-700">User Role</label>
        <select
          id="userRole"
          v-model="form.userRole"
          class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2"
        >
          <option value="" disabled>-- Select User Role --</option>
          <option value="Administrator">Administrator</option>
          <option value="Staff">Staff</option>
        </select>
      </div>
      <div>
        <label for="status" class="block text-sm font-medium text-gray-700">Status</label>
        <select
          id="status"
          v-model="form.status"
          class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2"
        >
          <option value="Activated">Activated</option>
          <option value="Deactivated">Deactivated</option>
        </select>
      </div>
    </form>
   <template #footer>
  <div class="flex justify-end space-x-2">
  <Button
  @click="closeModal"
  type="button"
  variant="danger"
  class="w-full sm:w-auto px-4 py-2 text-white rounded-md transition-colors text-sm md:text-base"
  >
  Cancel
  </Button>
  <Button
  type="submit"
  @click="handleSaveUser"
  :disabled="isLoading"
  variant="success"
  class="w-full sm:w-auto text-white"
  >
  {{ isLoading ? 'Saving...' : (isNewUser ? 'Add Account' : 'Update Account') }}
  </Button>
  </div>
  </template>
  </Dialog>
</template>