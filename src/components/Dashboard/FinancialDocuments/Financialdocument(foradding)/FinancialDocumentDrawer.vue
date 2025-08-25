<script setup lang="ts">
import { ref } from 'vue';
import Dialog from '@/components/ui/Dialog/Dialog.vue';
import Button from '@/components/ui/button/Button.vue';
import DatePicker from '@/components/ui/DatePicker/DatePicker.vue';
import { useFinancialDocumentForm } from './index'; // Import the new composable
import { CalendarDaysIcon } from '@heroicons/vue/24/outline'; // Import the icon for the dialog

const props = defineProps<{
  isOpen: boolean;
}>();

const emit = defineEmits(['close']);

const {
  form,
  isLoading,
  handleClose,
  submitForm,
  handleOriginalFileChange,
  handleFinalActionFileChange,
} = useFinancialDocumentForm(emit); // Use the new composable

const uploadFileRef = ref<HTMLInputElement | null>(null);
const triggerFileUpload = () => {
  uploadFileRef.value?.click();
};

const uploadedFileName = ref('');
const handleFileChange = (event: Event) => {
  const input = event.target as HTMLInputElement;
  if (input.files?.length) {
    const file = input.files[0];
    uploadedFileName.value = file.name;
    handleOriginalFileChange(file);
  }
};

const uploadFinalActionRef = ref<HTMLInputElement | null>(null);
const triggerFinalActionUpload = () => {
  uploadFinalActionRef.value?.click();
};

const uploadedFinalActionFileName = ref('');
const handleFinalActionFileChangeInternal = (event: Event) => {
  const input = event.target as HTMLInputElement;
  if (input.files?.length) {
    uploadedFinalActionFileName.value = input.files[0].name;
    handleFinalActionFileChange(input.files[0]);
  }
};
</script>

<template>
  <Dialog
    :is-open="isOpen"
    type="drawer"
    title="Financial Documents"
    title-description="Track the routing and final action of financial documents."
    :icon="CalendarDaysIcon" position="bottom"
    :close-on-overlay-click="false"
    @close="handleClose"
  >
    <div class="p-3 sm:p-4 md:p-6 overflow-y-auto max-h-[85vh] sm:max-h-[82vh] flex-1 bg-white">
      <form @submit.prevent="submitForm" class="space-y-4 md:space-y-6">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 border-gray-300 pb-4 mb-4">
          <div>
            <label class="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Creator:</label>
            <input type="text" v-model="form.creator" class="w-full border-b border-gray-400 focus:border-gray-600 outline-none py-1 text-xs sm:text-sm" />
          </div>
            <div>
            <label class="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Document No:</label>
            <input type="text" v-model="form.documentNo" class="w-full border-b border-gray-400 focus:border-gray-600 outline-none py-1 text-xs sm:text-sm" />
          </div>
          <div>
            <label class="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Date Created:</label>
            <DatePicker v-model="form.dateCreated" id="dateCreated" />
          </div>
          <div>
            <label class="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Time Created:</label>
            <input type="time" v-model="form.timeCreated" class="w-full border-b border-gray-400 focus:border-gray-600 text-center outline-none py-1 text-xs sm:text-sm" />
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 border-gray-300 pb-4">
          <div class="border border-gray-300 rounded p-4 space-y-3">
            <label class="block text-sm font-medium text-gray-700">Document Classification:</label>
            <div class="flex space-x-4">
              <label class="flex items-center">
                <input type="radio" name="docClass" value="confidential" v-model="form.documentClassification" class="mr-2 accent-red-500" />
                <span class="text-sm">Confidential</span>
              </label>
              <label class="flex items-center">
                <input type="radio" name="docClass" value="general" v-model="form.documentClassification" class="mr-2 accent-red-500" />
                <span class="text-sm">General Circulation</span>
              </label>
            </div>
          </div>
          <div class="border border-gray-300 rounded p-4 space-y-3">
            <label class="block text-sm font-medium text-gray-700">Level of Priority:</label>
            <div class="flex space-x-4">
              <label class="flex items-center">
                <input type="radio" name="priority" value="high" v-model="form.levelOfPriority" class="mr-2 accent-red-500" />
                <span class="text-sm">High</span>
              </label>
              <label class="flex items-center">
                <input type="radio" name="priority" value="normal" v-model="form.levelOfPriority" class="mr-2 accent-red-500" />
                <span class="text-sm">Normal</span>
              </label>
              <label class="flex items-center">
                <input type="radio" name="priority" value="low" v-model="form.levelOfPriority" class="mr-2 accent-red-500" />
                <span class="text-sm">Low</span>
              </label>
            </div>
          </div>
          <div class="border border-gray-300 rounded p-4 space-y-3 flex flex-col justify-between">
            <label class="block text-sm font-medium text-gray-700">ORIGINAL DOCUMENT:</label>
            <div class="flex-1 flex flex-col items-center justify-center space-y-2">
              <button
                type="button"
                @click="triggerFileUpload"
                class="bg-teal-500 text-white px-4 py-2 rounded text-sm hover:bg-teal-600 transition-colors w-full"
              >
                Upload File
              </button>
              <input ref="uploadFileRef" type="file" class="hidden" @change="handleFileChange" />
              <span class="text-xs text-gray-500 truncate text-center">{{ uploadedFileName || 'No file selected' }}</span>
            </div>
          </div>
        </div>

        <div class="border border-gray-400 p-3 min-h-[150px]">
          <label class="block text-xs sm:text-sm font-medium text-gray-700 mb-2">SUBJECT:</label>
          <textarea
            v-model="form.subject"
            class="w-full h-full p-1 text-xs sm:text-sm resize-none"
            rows="10"
          ></textarea>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
          <div class="border border-gray-400 p-3 space-y-4">
            <h3 class="text-sm font-bold text-gray-900 text-center">ROUTE OF DOCUMENT FOR APPROVAL</h3>
            
            <div class="flex items-center space-x-2">
              <label class="text-xs sm:text-sm font-medium text-gray-700 w-1/2">PROCUREMENT SERVICES:</label>
              <DatePicker v-model="form.procurementDateReceived" class="w-full border-gray-400 py-1 text-xs" />
            </div>
            
            <div class="flex items-center space-x-2">
              <label class="text-xs sm:text-sm font-medium text-gray-700 w-1/2">FINANCE DIVISION:</label>
              <DatePicker v-model="form.financeDateReceived" class="w-full border-gray-400 py-1 text-xs" />
            </div>

            <div class="flex items-center space-x-2">
              <label class="text-xs sm:text-sm font-medium text-gray-700 w-1/2">CASHIERING UNIT:</label>
              <DatePicker v-model="form.cashieringDateReceived" class="w-full border-gray-400 py-1 text-xs" />
            </div>
          </div>
          
          <div class="border border-gray-400 p-3 space-y-4">
             <h3 class="text-sm font-bold text-gray-900 text-center">TIME AND DATE RECEIVED / RELEASED</h3>
              <div class="flex items-center space-x-2">
                  <label class="text-xs sm:text-sm font-medium text-gray-700 w-1/2">TIME RECEIVED / RELEASED:</label>
                  <input type="time" v-model="form.procurementDateReleased" class="w-full border-b border-gray-400 focus:border-gray-600 outline-none py-1 text-xs sm:text-sm" />
              </div>
              
              <div class="flex items-center space-x-2">
                  <label class="text-xs sm:text-sm font-medium text-gray-700 w-1/2">TIME RECEIVED / RELEASED:</label>
                  <input type="time" v-model="form.financeDateReleased" class="w-full border-b border-gray-400 focus:border-gray-600 outline-none py-1 text-xs sm:text-sm" />
              </div>
              
              <div class="flex items-center space-x-2">
                  <label class="text-xs sm:text-sm font-medium text-gray-700 w-1/2">TIME RECEIVED / RELEASED:</label>
                  <input type="time" v-model="form.cashieringDateReleased" class="w-full border-b border-gray-400 focus:border-gray-600 outline-none py-1 text-xs sm:text-sm" />
              </div>
          </div>
        </div>

        <div class="border border-gray-400 p-3 mt-4">
          <div class="flex items-center justify-between">
            <h3 class="text-sm font-bold text-gray-900">FINAL ACTION:</h3>
            <div class="flex items-center space-x-2">
              <label class="text-xs sm:text-sm font-medium text-gray-700">DATE UPLOADED:</label>
              <DatePicker v-model="form.finalActionDateUploaded" class="w-full border-gray-400 py-1 text-xs" />
            </div>
            <button
              type="button"
              @click="triggerFinalActionUpload"
              class="bg-teal-500 text-white px-3 py-1.5 rounded text-xs hover:bg-teal-600 transition-colors"
            >
              Upload File
            </button>
            <input
              ref="uploadFinalActionRef"
              type="file"
              class="hidden"
              @change="handleFinalActionFileChangeInternal"
            />
          </div>
          <span class="block text-xs text-gray-500 text-right mt-1">{{ uploadedFinalActionFileName || 'No file selected' }}</span>
        </div>

        <div class="flex justify-end space-x-4 pt-4 border-t">
          <Button type="button" @click="handleClose" variant="secondary" :disabled="isLoading">
            Cancel
          </Button>
          <Button type="submit" variant="primary" :disabled="isLoading">
            {{ isLoading ? 'Submitting...' : 'Submit' }}
          </Button>
        </div>
      </form>
    </div>
  </Dialog>
</template>