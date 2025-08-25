<script setup lang="ts">
import { ref } from 'vue'
import Dialog from '@/components/ui/Dialog/Dialog.vue'
import Button from '@/components/ui/button/Button.vue'
import DatePicker from '@/components/ui/DatePicker/DatePicker.vue'
import { useInternalDocumentActivityForm } from './index'
import { CalendarDaysIcon } from '@heroicons/vue/24/outline'

const props = defineProps<{
  isOpen: boolean
}>()

const emit = defineEmits(['close'])

const { form, isLoading, handleClose, submitForm, handleOriginalFileChange } =
  useInternalDocumentActivityForm(emit)

const uploadFileRef = ref<HTMLInputElement | null>(null)
const triggerFileUpload = () => {
  uploadFileRef.value?.click()
}

const uploadedFileName = ref('')
const handleFileChange = (event: Event) => {
  const input = event.target as HTMLInputElement
  if (input.files?.length) {
    const file = input.files[0]
    uploadedFileName.value = file.name
    handleOriginalFileChange(file)
  }
}
</script>

<template>
  <Dialog
    :is-open="isOpen"
    type="drawer"
    title="Internal Documents -(Activity Reports)"
    title-description="Record and track the activity and movement of internal documents."
    :icon="CalendarDaysIcon"
    position="bottom"
    :close-on-overlay-click="false"
    @close="handleClose"
  >
    <div class="p-3 sm:p-4 md:p-6 overflow-y-auto max-h-[85vh] sm:max-h-[82vh] flex-1 bg-white">
      <form @submit.prevent="submitForm" class="space-y-4 md:space-y-6">
        <div
          class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 border-gray-300 pb-4 mb-4"
        >
          <div>
            <label class="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Creator:</label>
            <input
              type="text"
              v-model="form.creator"
              class="w-full border-b border-gray-400 focus:border-gray-600 outline-none py-1 text-xs sm:text-sm"
            />
          </div>
          <div>
            <label class="block text-xs sm:text-sm font-medium text-gray-700 mb-1"
              >Document No:</label
            >
            <input
              type="text"
              v-model="form.documentNo"
              class="w-full border-b border-gray-400 focus:border-gray-600 outline-none py-1 text-xs sm:text-sm"
            />
          </div>
          <div>
            <label class="block text-xs sm:text-sm font-medium text-gray-700 mb-1"
              >Date Created:</label
            >
            <DatePicker v-model="form.dateCreated" id="dateCreated" />
          </div>
          <div>
            <label class="block text-xs sm:text-sm font-medium text-gray-700 mb-1"
              >Time Created:</label
            >
            <input
              type="time"
              v-model="form.timeCreated"
              class="w-full h-[41px] rounded border border-gray-400 focus:border-gray-600 text-center outline-none py-1 text-xs sm:text-sm"
            />
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 border-gray-300 pb-4">
          <div class="border border-gray-300 rounded p-4 space-y-3">
            <label class="block text-sm font-medium text-gray-700">Document Classification:</label>
            <div class="flex flex-col space-y-2">
              <label class="flex items-center">
                <input
                  type="radio"
                  name="docClass"
                  value="confidential"
                  v-model="form.documentClassification"
                  class="mr-2 accent-red-500"
                />
                <span class="text-sm">Confidential</span>
              </label>
              <label class="flex items-center">
                <input
                  type="radio"
                  name="docClass"
                  value="general"
                  v-model="form.documentClassification"
                  class="mr-2 accent-red-500"
                />
                <span class="text-sm">General Circulation</span>
              </label>
            </div>
          </div>

          <div class="border border-gray-300 rounded p-4 space-y-3">
            <label class="block text-sm font-medium text-gray-700">Level of Priority:</label>
            <div class="flex flex-col space-y-2">
              <label class="flex items-center">
                <input
                  type="radio"
                  name="priority"
                  value="high"
                  v-model="form.levelOfPriority"
                  class="mr-2 accent-red-500"
                />
                <span class="text-sm">High</span>
              </label>
              <label class="flex items-center">
                <input
                  type="radio"
                  name="priority"
                  value="normal"
                  v-model="form.levelOfPriority"
                  class="mr-2 accent-red-500"
                />
                <span class="text-sm">Normal</span>
              </label>
              <label class="flex items-center">
                <input
                  type="radio"
                  name="priority"
                  value="low"
                  v-model="form.levelOfPriority"
                  class="mr-2 accent-red-500"
                />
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
              <span class="text-xs text-gray-500 truncate text-center">{{
                uploadedFileName || 'No file selected'
              }}</span>
            </div>
          </div>
        </div>

        <div class="border border-gray-400 p-3 min-h-[200px]">
          <label class="block text-xs sm:text-sm font-medium text-gray-700 mb-2">SUBJECT:</label>
          <textarea
            v-model="form.subject"
            class="w-full h-full p-1 text-xs sm:text-sm resize-none border-none "
            rows="8"
            placeholder="Enter document subject..."
          ></textarea>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 border-gray-300 pb-4">
          <div class="border border-gray-400 p-3 min-h-[100px]">
            <label class="block text-xs sm:text-sm font-medium text-gray-700 mb-2">SENDER:</label>
            <textarea
              v-model="form.sender"
              class="w-full p-1 text-xs sm:text-sm resize-none border-none"
              rows="4"
              placeholder="Enter sender information..."
            ></textarea>
          </div>
          <div class="space-y-3">
          <div class="border border-gray-400 p-3 min-h-[100px]">
            <div class="space-y-2">
              <label class="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Office:</label>
              <input
                type="text"
                v-model="form.office"
                class="w-full border-b border-gray-400 focus:border-gray-600 outline-none py-1 text-xs sm:text-sm"
              />
            </div>
            <div>
            </div>
              <label class="block text-xs sm:text-sm font-medium text-gray-700 mb-1"
                >Document Date:</label
              >
              <DatePicker v-model="form.documentDate" id="documentDate" />
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 space-y-4 md:space-y-0">
          <div class="border border-gray-300 rounded p-4 space-y-4 relative">
            <div class="pl-4 space-y-3">
              <h5 class="text-sm font-medium text-gray-700">THRU:</h5>
              <div class="space-y-3">
                <label class="block text-xs font-medium text-gray-700 mb-1"
                  >Destination Office:</label
                >
                <select
                  v-model="form.activityEntries[0].destinationOffice"
                  class="w-full border border-gray-400 rounded px-2 py-1 text-xs focus:border-gray-600 outline-none"
                >
                  <option value="">Select Office</option>
                  <option value="OARD">OARD</option>
                  <option value="ORED">ORED</option>
                  <option value="PMD">PMD</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div v-if="form.activityEntries[0].destinationOffice === 'Other'">
                <label class="block text-xs font-medium text-gray-700 mb-1 mt-2"
                  >Specify Other Office:</label
                >
                <input
                  type="text"
                  v-model="form.activityEntries[0].otherDestinationOffice"
                  class="w-full border-b border-gray-400 focus:border-gray-600 outline-none py-1 text-xs"
                />
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label class="block text-xs font-medium text-gray-700 mb-1">Date Received:</label>
                  <DatePicker v-model="form.activityEntries[0].dateReceived" class="w-full" />
                </div>
                <div>
                  <label class="block text-xs font-medium text-gray-700 mb-1">Time Received:</label>
                  <input
                    type="time"
                    v-model="form.activityEntries[0].timeReceived"
                    class="w-full border border-gray-400 h-[41px] rounded px-2 py-1 text-xs focus:border-gray-600 outline-none"
                  />
                </div>
              </div>

              <div>
                <label class="block text-xs font-medium text-gray-700 mb-1"
                  >Instructions/Comments:</label
                >
                <textarea
                  v-model="form.activityEntries[0].instructionsComments"
                  class="w-full border border-gray-400 rounded p-2 text-xs focus:border-gray-600 outline-none resize-none"
                  rows="3"
                  placeholder="Enter instructions or comments..."
                ></textarea>
              </div>

              <div>
                <label class="block text-xs font-medium text-gray-700 mb-1"
                  >Date Returned to Creator:</label
                >
                <DatePicker
                  v-model="form.activityEntries[0].dateReturnedToCreator"
                  class="w-full md:w-1/2"
                />
              </div>
            </div>
          </div>

          <div class="border border-gray-300 rounded p-4 space-y-4 relative">
            <div class="pl-4 space-y-3">
              <h5 class="text-sm font-medium text-gray-700">FOR:</h5>
              <div>
                <label class="block text-xs font-medium text-gray-700 mb-1"
                  >Destination Office:</label
                >
                <select
                  v-model="form.activityEntries[0].forDestinationOffice"
                  class="w-full border border-gray-400 rounded px-2 py-1 text-xs focus:border-gray-600 outline-none"
                >
                  <option value="">Select Office</option>
                  <option value="OARD">OARD</option>
                  <option value="ORED">ORED</option>
                  <option value="PMD">PMD</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div v-if="form.activityEntries[0].forDestinationOffice === 'Other'">
                <label class="block text-xs font-medium text-gray-700 mb-1 mt-2"
                  >Specify Other Office:</label
                >
                <input
                  type="text"
                  v-model="form.activityEntries[0].forOtherDestinationOffice"
                  class="w-full border-b border-gray-400 focus:border-gray-600 outline-none py-1 text-xs"
                />
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-medium text-gray-700 mb-1">Date Received:</label>
                  <DatePicker v-model="form.activityEntries[0].forDateReceived" class="w-full" />
                </div>
                <div>
                  <label class="block text-xs font-medium text-gray-700 mb-1">Time Received:</label>
                  <input
                    type="time"
                    v-model="form.activityEntries[0].forTimeReceived"
                    class="w-full border border-gray-400 h-[41px] rounded px-2 py-1 text-xs focus:border-gray-600 outline-none"
                  />
                </div>
              </div>

              <div>
                <label class="block text-xs font-medium text-gray-700 mb-1"
                  >Instructions/Comments:</label
                >
                <textarea
                  v-model="form.activityEntries[0].forInstructionsComments"
                  class="w-full border border-gray-400 rounded p-2 text-xs focus:border-gray-600 outline-none resize-none"
                  rows="3"
                  placeholder="Enter instructions or comments..."
                ></textarea>
              </div>

              <div>
                <label class="block text-xs font-medium text-gray-700 mb-1"
                  >Date Returned to Creator:</label
                >
                <DatePicker
                  v-model="form.activityEntries[0].forDateReturnedToCreator"
                  class="w-full md:w-1/2"
                />
              </div>
            </div>
          </div>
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
