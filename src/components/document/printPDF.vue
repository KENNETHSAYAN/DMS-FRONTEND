<template>
  <div class="pdf-container bg-white min-h-screen p-8">
    <!-- Header Section -->
    <div class="header-section mb-6">
      <div class="flex items-center mb-4">
        <div class="logo-placeholder w-16 h-16 bg-gray-200 rounded mr-4 flex items-center justify-center">
          <span class="text-xs">LOGO</span>
        </div>
        <div class="header-text">
          <h1 class="text-lg font-bold">dwa</h1>
          <h2 class="text-lg font-bold">dwad</h2>
          <h3 class="text-lg font-bold">wdaaw v1</h3>
        </div>
      </div>
      
      <!-- Document Info Grid -->
      <div class="grid grid-cols-3 gap-4 text-sm border border-black">
        <div class="border-r border-black p-2">
          <div class="mb-2">
            <span class="font-semibold">Receiving Office:</span>
            <div class="border-b border-black mt-1">{{ formData.receivingOffice || 'ADMIN' }}</div>
          </div>
          <div class="mb-2">
            <span class="font-semibold">Date Received:</span>
            <div class="border-b border-black mt-1">{{ formatDisplayDate(formData.dateReceived) }}</div>
          </div>
          <div>
            <span class="font-semibold">Document Deadline:</span>
            <div class="border-b border-black mt-1">{{ formatDisplayDate(formData.documentDeadline) || 'Not Applicable' }}</div>
          </div>
        </div>
        
        <div class="border-r border-black p-2">
          <div class="mb-2">
            <span class="font-semibold">Received By:</span>
            <div class="border-b border-black mt-1">KENNETH</div>
          </div>
          <div class="mb-2">
            <span class="font-semibold">Time Received:</span>
            <div class="border-b border-black mt-1">{{ formData.timeReceived || '07:00 AM' }}</div>
          </div>
          <div>
            <span class="font-semibold">Original Document:</span>
            <div class="border-b border-black mt-1">2025-08-0093</div>
          </div>
        </div>
        
        <div class="p-2">
          <div class="mb-2">
            <span class="font-semibold">Document No:</span>
            <div class="border-b border-black mt-1">{{ formData.documentNo }}</div>
          </div>
          <div>
            <span class="font-semibold">ARTA Deadline:</span>
            <div class="border-b border-black mt-1">{{ formData.artaDeadline || 'August 26, 2025' }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Subject and Sender Section -->
    <div class="grid grid-cols-2 gap-4 mb-6">
      <div class="border border-black">
        <div class="bg-gray-100 p-2 border-b border-black">
          <span class="font-semibold text-sm">SUBJECT:</span>
        </div>
        <div class="p-2 min-h-32 text-sm">
          {{ formData.subject }}
        </div>
      </div>
      
      <div class="space-y-4">
        <div class="border border-black">
          <div class="bg-gray-100 p-2 border-b border-black">
            <span class="font-semibold text-sm">NAME OF SENDER AND ADDRESS/OFFICE:</span>
          </div>
          <div class="p-2 min-h-20 text-sm">
            {{ formData.senderName }}
          </div>
        </div>
        
        <div class="border border-black p-2 text-sm">
          <div class="font-semibold mb-2">DATE AND TIME RECEIVED BY ORED:</div>
          <div>{{ formatDisplayDate(formData.dateTimeReceivedByOredDate) }} {{ formData.dateTimeReceivedByOredTime }}</div>
        </div>
      </div>
    </div>

    <!-- Main Content Grid -->
    <div class="grid grid-cols-3 gap-4 mb-6">
      <!-- Remarks Section -->
      <div class="border border-black">
        <div class="bg-gray-100 p-2 border-b border-black">
          <span class="font-semibold text-sm">REMARKS FROM THE ORED/HEA:</span>
        </div>
        <div class="p-2 min-h-48 text-xs">
          {{ formData.remarksFromOredHea }}
        </div>
        
        <div class="border-t border-black p-2">
          <div class="font-semibold text-sm mb-2">DATE AND TIME RELEASED TO BUREAUS:</div>
          <div class="text-xs">{{ formatDisplayDate(formData.dateTimeReleasedToBureaus) }} {{ formData.dateTimeReleasedToBureausTime }}</div>
        </div>
      </div>

      <!-- Referred To & RED Instructions -->
      <div class="space-y-4">
        <div class="border border-black">
          <div class="bg-gray-100 p-2 border-b border-black">
            <span class="font-semibold text-sm">REFERRED TO:</span>
          </div>
          <div class="p-2 text-xs">
            <div v-for="office in formData.referredTo" :key="office" class="flex items-center mb-1">
              <span class="inline-block w-3 h-3 border border-black mr-2 bg-black"></span>
              {{ office }}
            </div>
            <div v-for="office in ['ORED', 'ARD MS', 'ARD TS', 'MGB', 'EMB', 'RSCIG']" :key="office">
              <div v-if="!formData.referredTo.includes(office)" class="flex items-center mb-1">
                <span class="inline-block w-3 h-3 border border-black mr-2"></span>
                {{ office }}
              </div>
            </div>
          </div>
        </div>

        <div class="border border-black">
          <div class="bg-gray-100 p-2 border-b border-black">
            <span class="font-semibold text-sm">RED'S INSTRUCTIONS:</span>
          </div>
          <div class="p-2 text-xs">
            <div v-for="instruction in redInstructionsList" :key="instruction" class="flex items-center mb-1">
              <span class="inline-block w-3 h-3 border border-black mr-2" 
                    :class="{ 'bg-black': formData.redInstructions.includes(instruction) }"></span>
              {{ instruction }}
            </div>
            <div class="mt-2 p-2 border border-gray-300 min-h-16 text-xs">
              {{ formData.redInstructionsTimestamp }}
            </div>
          </div>
        </div>
      </div>

      <!-- Date/Time Fields -->
      <div class="space-y-4">
        <div class="border border-black p-2 text-sm">
          <div class="font-semibold mb-2">DATE AND TIME RECEIVED BY OARD:</div>
          <div>{{ formatDisplayDate(formData.dateTimeReceivedByOard) }} {{ formData.dateTimeReceivedByOardTime }}</div>
        </div>
        
        <div class="border border-black p-2 text-sm">
          <div class="font-semibold mb-2">DATE AND TIME RECEIVED BY FINAL ACTION OFFICE:</div>
          <div>{{ formatDisplayDate(formData.dateTimeReceivedByFinalAction) }} {{ formData.dateTimeReceivedByFinalActionTime }}</div>
        </div>
      </div>
    </div>

    <!-- Bottom Section -->
    <div class="grid grid-cols-2 gap-4 mb-6">
      <!-- Left Column -->
      <div class="space-y-4">
        <div class="border border-black">
          <div class="bg-gray-100 p-2 border-b border-black">
            <span class="font-semibold text-sm">FINAL ACTION OFFICE:</span>
          </div>
          <div class="p-2 text-xs">
            <div class="grid grid-cols-2 gap-2">
              <div v-for="office in finalActionOffices" :key="office" class="flex items-center mb-1">
                <span class="inline-block w-3 h-3 border border-black mr-2" 
                      :class="{ 'bg-black': formData.finalActionOffice.includes(office) }"></span>
                {{ office }}
              </div>
            </div>
          </div>
        </div>

        <div class="border border-black">
          <div class="bg-gray-100 p-2 border-b border-black">
            <span class="font-semibold text-sm">ARD'S INSTRUCTIONS:</span>
          </div>
          <div class="p-2 min-h-24 text-xs">
            {{ formData.ardInstructions }}
          </div>
        </div>
      </div>

      <!-- Right Column -->
      <div class="space-y-4">
        <div class="border border-black">
          <div class="bg-gray-100 p-2 border-b border-black">
            <span class="font-semibold text-sm">INSTRUCTIONS FOR FINAL ACTION:</span>
          </div>
          <div class="p-2 min-h-24 text-xs">
            {{ formData.instructionsForFinalAction }}
          </div>
        </div>

        <div class="border border-black p-2 text-xs">
          <div class="grid grid-cols-3 gap-2 mb-2">
            <div class="flex items-center">
              <span class="inline-block w-3 h-3 border border-black mr-1"></span>
              <span>No Compliance Required</span>
            </div>
            <div class="flex items-center">
              <span class="inline-block w-3 h-3 border border-black mr-1"></span>
              <span>Simple</span>
            </div>
            <div class="flex items-center">
              <span class="inline-block w-3 h-3 border border-black mr-1"></span>
              <span>Complex</span>
            </div>
          </div>
          <div class="grid grid-cols-3 gap-2">
            <div class="flex items-center">
              <span class="inline-block w-3 h-3 border border-black mr-1"></span>
              <span>Highly Technical</span>
            </div>
            <div class="flex items-center">
              <span class="inline-block w-3 h-3 border border-black mr-1"></span>
              <span>Routine</span>
            </div>
            <div class="flex items-center">
              <span class="inline-block w-3 h-3 border border-black mr-1"></span>
              <span>Legal Concern</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Route Section -->
    <div class="grid grid-cols-2 gap-4 mb-6">
      <div class="border border-black">
        <div class="bg-gray-100 p-2 border-b border-black">
          <span class="font-semibold text-sm">ROUTE OF DOCUMENT FOR APPROVAL:</span>
        </div>
        <div class="p-2 text-xs">
          <div class="mb-2">
            <span class="font-semibold">Date received by OARD:</span>
            <div class="border-b border-black">{{ formatDisplayDate(formData.routeForApproval.dateTimeReceivedByOard) }} {{ formData.routeForApproval.timeReceivedByOard }}</div>
          </div>
          
          <div class="ml-4 mb-2 italic text-gray-600">
            <span>Date returned to action office for revision:</span>
            <div class="border-b border-gray-300">{{ formatDisplayDate(formData.dateReturnedToActionOfficeForRevision) }}</div>
          </div>
          
          <div class="ml-4 mb-3 italic text-gray-600">
            <span>Date received by OARD after revision:</span>
            <div class="border-b border-gray-300">{{ formatDisplayDate(formData.dateReceivedByOardAfterRevision) }}</div>
          </div>
          
          <div class="mb-2">
            <span class="font-semibold">Date received by ORED:</span>
            <div class="border-b border-black">{{ formatDisplayDate(formData.routeForApproval.dateTimeReceivedByOred) }} {{ formData.routeForApproval.timeReceivedByOred }}</div>
          </div>
          
          <div class="ml-4 mb-2 italic text-gray-600">
            <span>Date returned to action office for revision:</span>
            <div class="border-b border-gray-300">{{ formatDisplayDate(formData.dateReturnedToActionOfficeForRevision2) }}</div>
          </div>
          
          <div class="ml-4 mb-3 italic text-gray-600">
            <span>Date received by ORED after revision:</span>
            <div class="border-b border-gray-300">{{ formatDisplayDate(formData.dateReceivedByOredAfterRevision) }}</div>
          </div>
          
          <div>
            <span class="font-semibold">Date released to action office (APPROVED):</span>
            <div class="border-b border-black">{{ formatDisplayDate(formData.routeForApproval.dateTimeReleasedToActionOffice) }} {{ formData.routeForApproval.timeReleasedToActionOffice }}</div>
          </div>
        </div>
      </div>

      <div class="space-y-4">
        <div class="border border-black">
          <div class="bg-gray-100 p-2 border-b border-black">
            <span class="font-semibold text-sm">DATE AND TIME DOCUMENT RE-ROUTED TO:</span>
          </div>
          <div class="p-2 text-xs">
            <div class="mb-3">
              <div class="border-b border-black">{{ formatDisplayDate(formData.dateTimeDocumentRerouted) }} {{ formData.dateTimeDocumentReroutedTime }}</div>
            </div>
            
            <div class="grid grid-cols-2 gap-1">
              <div v-for="office in reRoutedOffices" :key="office" class="flex items-center mb-1">
                <span class="inline-block w-3 h-3 border border-black mr-1" 
                      :class="{ 'bg-black': formData.reRoutedTo.includes(office) }"></span>
                <span class="text-xs">{{ office }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="border border-black">
          <div class="bg-gray-100 p-2 border-b border-black">
            <span class="font-semibold text-sm">UPLOADING OF FINAL ACTION:</span>
          </div>
          <div class="p-2 text-xs">
            <div class="mb-2">
              <span class="font-semibold">DATE RELEASED:</span>
              <div class="border-b border-black">{{ formatDisplayDate(formData.uploadingFinalAction.dateReleased) }}</div>
            </div>
            
            <div class="mb-2">
              <span class="font-semibold">MODE:</span>
            </div>
            <div class="grid grid-cols-2 gap-1">
              <div v-for="mode in ['Email', 'Hand-Carry', 'Postal Services', 'Courier', 'Fax']" :key="mode" class="flex items-center">
                <span class="inline-block w-3 h-3 border border-black mr-1" 
                      :class="{ 'bg-black': formData.uploadingFinalAction.mode.includes(mode) }"></span>
                <span class="text-xs">{{ mode }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Print Button -->
    <div class="text-center mt-8 no-print">
      <button 
        @click="printDocument" 
        class="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
      >
        Print Document
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

// Props to receive form data
const props = defineProps<{
  formData: any
}>()

// Static data arrays
const redInstructionsList = [
  'For Dissemination',
  'For Compliance', 
  'For Discussion',
  'For Appropriate Action',
  'For Record/File/Reference',
  'For Review/Evaluation/Recommendation'
]

const finalActionOffices = [
  'Admin Division', 'CDD', 'Finance Division', 'ED',
  'Legal Division', 'LPDD', 'PMD', 'SMD',
  'RSCIG', 'OARDTS-Task Force'
]

const reRoutedOffices = [
  'ADMIN DIVISION', 'RSCIG', 'SMD',
  'FINANCE DIVISION', 'CDD', 'OARDTS-Task Force',
  'LEGAL DIVISION', 'ED', 
  'PMD', 'LPDD'
]

// Utility function to format dates
const formatDisplayDate = (date: any): string => {
  if (!date) return ''
  
  if (!(date instanceof Date)) {
    date = new Date(date)
  }
  
  if (isNaN(date.getTime())) {
    return ''
  }
  
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const year = date.getFullYear()
  return `${month}/${day}/${year}`
}

// Print function
const printDocument = () => {
  window.print()
}
</script>

<style scoped>
@media print {
  .no-print {
    display: none;
  }
  
  .pdf-container {
    margin: 0;
    padding: 0;
    box-shadow: none;
  }
  
  body {
    -webkit-print-color-adjust: exact;
    color-adjust: exact;
  }
  
  .bg-gray-100 {
    background-color: #f3f4f6 !important;
    -webkit-print-color-adjust: exact;
  }
  
  .bg-black {
    background-color: #000000 !important;
    -webkit-print-color-adjust: exact;
  }
}

.pdf-container {
  font-family: Arial, sans-serif;
  max-width: 210mm;
  margin: 0 auto;
  background: white;
  box-shadow: 0 0 10px rgba(0,0,0,0.1);
}

@page {
  margin: 0.5in;
  size: A4;
}
</style>