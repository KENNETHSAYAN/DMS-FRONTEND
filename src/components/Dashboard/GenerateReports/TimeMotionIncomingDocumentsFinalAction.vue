<script setup lang="ts">
import { ref, computed } from 'vue'
import DropdownMenu from '@/components/ui/dropdownmenu/DropdownMenu.vue'
import button from '@/components/ui/button/Button.vue'
import {
  januaryData,
  februaryData,
  marchData,
  aprilData,
  mayData,
  juneData,
  julyData,
  augustData,
  septemberData,
  octoberData,
  novemberData,
  decemberData,
} from '@/data/Month.ts'
import { ChevronDownIcon, CalendarIcon, PrinterIcon, ArrowLeftIcon } from '@heroicons/vue/24/solid'
import { firstSemesterData, secondSemesterData } from '@/data/Semester.ts'

// Reactive state variables
const activeTab = ref('monthly')
const convertMode = ref('days')
const selectedYear = ref('2025')
const selectedMonth = ref<string | null>(null)

// Get the current date and format it for display
const currentDate = new Date().toLocaleString('en-US', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  hour12: true,
})

// Define month data
const months = [
  { id: 'january', name: 'January' },
  { id: 'february', name: 'February' },
  { id: 'march', name: 'March' },
  { id: 'april', name: 'April' },
  { id: 'may', name: 'May' },
  { id: 'june', name: 'June' },
  { id: 'july', name: 'July' },
  { id: 'august', name: 'August' },
  { id: 'september', name: 'September' },
  { id: 'october', name: 'October' },
  { id: 'november', name: 'November' },
  { id: 'december', name: 'December' },
]

// Map month IDs to their data files
const monthlyData = {
  january: januaryData,
  february: februaryData,
  march: marchData,
  april: aprilData,
  may: mayData,
  june: juneData,
  july: julyData,
  august: augustData,
  september: septemberData,
  october: octoberData,
  november: novemberData,
  december: decemberData,
}

// Function to parse a value string and convert it between days and hours
const parseAndConvert = (value: string, convertToHours: boolean) => {
  const regex = /\((\d+)\)\s\((\d+)\)\s([\d.]+)/
  const match = value.match(regex)
  if (match) {
    const num = parseFloat(match[1])
    const actedNum = parseFloat(match[2])
    let average = parseFloat(match[3])
    if (convertToHours) {
      // Convert from days to hours by multiplying by 8
      average = average * 8
    } else {
      // Convert from hours to days by dividing by 8
      average = average / 8
    }
    return `(${num}) (${actedNum}) ${average.toFixed(2)}`
  }
  return value
}

// Methods to handle UI interactions
const setActiveTab = (tab: string) => {
  activeTab.value = tab
  if (tab === 'semester') {
    selectedMonth.value = null
  }
}

const selectMonth = (monthId: string) => {
  selectedMonth.value = monthId
}

const goBackToMonths = () => {
  selectedMonth.value = null
}

const getMonthName = (monthId: string) => {
  return months.find((month) => month.id === monthId)?.name || ''
}

// Computed properties for dynamic content
const convertButtonText = computed(() => {
  return convertMode.value === 'hours' ? 'CONVERT TO DAYS' : 'CONVERT TO HOURS'
})

// List of keys to convert from days to hours or vice-versa
const keysToConvert = [
  'admin',
  'finance',
  'legal',
  'pmd',
  'cdd',
  'ed',
  'lpdd',
  'smd',
  'rscig',
  'oardtsTaskForce',
  'totalAve',
]

// Reusable function to convert table data
const convertTableData = (data: any[]) => {
  const convertToHours = convertMode.value === 'hours'
  return data.map((row) => {
    const newRow = { ...row }
    keysToConvert.forEach((key) => {
      if (
        typeof newRow[key] === 'string' &&
        newRow[key].includes('(') &&
        newRow[key].includes(')')
      ) {
        newRow[key] = parseAndConvert(newRow[key], convertToHours)
      }
    })
    return newRow
  })
}

// Computed properties for converting data based on the selected mode
const convertedMonthlyData = computed(() => {
  if (!selectedMonth.value) {
    return []
  }
  const data = monthlyData[selectedMonth.value as keyof typeof monthlyData] || []
  return convertTableData(data)
})

const convertedFirstSemesterData = computed(() => {
  return convertTableData(firstSemesterData)
})

const convertedSecondSemesterData = computed(() => {
  return convertTableData(secondSemesterData)
})

// Column headers for dynamic mobile view
const tableHeaders = [
  { key: 'documentAction', label: 'Document Action Information' },
  { key: 'admin', label: 'Admin' },
  { key: 'finance', label: 'Finance' },
  { key: 'legal', label: 'Legal' },
  { key: 'pmd', label: 'PMD' },
  { key: 'cdd', label: 'CDD' },
  { key: 'ed', label: 'ED' },
  { key: 'lpdd', label: 'LPDD' },
  { key: 'smd', label: 'SMD' },
  { key: 'rscig', label: 'RSCIG' },
  { key: 'oardtsTaskForce', label: 'OARDTS-Task Force' },
  { key: 'totalAve', label: 'TOTAL | AVE' },
]
</script>

<template>
  <div class="bg-gray-50 p-4 lg:p-6 ">
    <div class="mx-auto max-w-7xl">
      <!-- Tab navigation section -->
      <div class="mb-6 flex items-center justify-center">
        <div class="flex rounded-lg bg-white p-1 shadow-sm">
          <button
            :class="[
              'rounded-md px-4 py-2 font-medium transition-all duration-200',
              activeTab === 'monthly'
                ? 'bg-blue-600 text-white shadow-sm ring-2 ring-blue-100'
                : 'text-gray-600 hover:text-gray-900',
            ]"
            @click="setActiveTab('monthly')"
          >
            Monthly Reports
          </button>
          <button
            :class="[
              'rounded-md px-4 py-2 font-medium transition-all duration-200',
              activeTab === 'semester'
                ? 'bg-blue-600 text-white shadow-sm ring-2 ring-blue-100'
                : 'text-gray-600 hover:text-gray-900',
            ]"
            @click="setActiveTab('semester')"
          >
            Semester Summary
          </button>
        </div>
      </div>

      <!-- Controls and actions section -->
      <div class="mb-6 rounded-lg bg-white p-4 shadow-sm">
        <div class="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div class="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <!-- Convert Mode Dropdown -->
            <DropdownMenu
              :button-label="convertButtonText"
              button-class="inline-flex items-center justify-center py-2 px-4 rounded-md font-medium text-sm cursor-pointer transition-all duration-200 bg-[#099] text-white hover:bg-[#009980]"
              align="start"
              content-class="w-48"
            >
              <template #button-content>
                <div class="flex items-center gap-2">
                  <span>{{ convertButtonText }}</span>
                  <ChevronDownIcon class="h-4 w-4" />
                </div>
              </template>
              <DropdownMenuItem
                class="flex cursor-pointer items-center justify-between p-2 hover:bg-gray-100"
                @click="convertMode = 'hours'"
              >
                <span>CONVERT TO HOURS</span>
                <span v-if="convertMode === 'hours'"></span>
              </DropdownMenuItem>
              <DropdownMenuItem
                class="flex cursor-pointer items-center justify-between p-2 hover:bg-gray-100"
                @click="convertMode = 'days'"
              >
                <span>CONVERT TO DAYS</span>
                <span v-if="convertMode === 'days'"></span>
              </DropdownMenuItem>
            </DropdownMenu>

            <!-- Year Dropdown -->
            <DropdownMenu
              :button-label="selectedYear"
              button-class="inline-flex items-center justify-center py-2 px-4 rounded-md font-medium text-sm cursor-pointer transition-all duration-200 bg-[#099] text-white hover:bg-[#009980]"
              align="center"
              content-class="w-[85px]"
            >
              <template #button-content>
                <div class="flex items-center gap-2">
                  <span>{{ selectedYear }}</span>
                  <ChevronDownIcon class="h-4 w-4" />
                </div>
              </template>
              <DropdownMenuItem
                class="flex cursor-pointer items-center justify-between p-2 hover:bg-gray-100"
                @click="selectedYear = '2024'"
              >
                <span>2024</span>
                <span v-if="selectedYear === '2024'"></span>
              </DropdownMenuItem>
              <DropdownMenuItem
                class="flex cursor-pointer items-center justify-between p-2 hover:bg-gray-100"
                @click="selectedYear = '2025'"
              >
                <span>2025</span>
                <span v-if="selectedYear === '2025'"></span>
              </DropdownMenuItem>
            </DropdownMenu>
          </div>

          <div class="flex flex-wrap gap-1">
            <button
              v-if="selectedMonth && activeTab === 'monthly'"
              class="rounded bg-gray-500 px-4 py-2 text-sm text-white transition-colors hover:bg-gray-600"
              @click="goBackToMonths"
            >
              <div class="flex items-center justify-center gap-2">
                <ArrowLeftIcon class="h-4 w-4" />
                <span>Back to Months</span>
              </div>
            </button>
            <button
              class="rounded bg-[#ca5f5f] px-6 py-2 text-sm text-white transition-colors hover:bg-[#c44f4f]"
            >
              <div class="flex items-center justify-center gap-2">
                <PrinterIcon class="h-4 w-4" />
                <span>Print</span>
              </div>
            </button>
          </div>
        </div>
      </div>

      <!-- Monthly Reports section -->
      <div v-if="activeTab === 'monthly'">
        <div v-if="!selectedMonth" class="rounded-lg bg-white p-6 shadow-sm">
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <div
              v-for="month in months"
              :key="month.id"
              class="cursor-pointer rounded-lg border border-gray-200 bg-white p-4 transition-shadow hover:shadow-md"
              @click="selectMonth(month.id)"
            >
              <div class="flex items-center gap-2">
                <div class="flex h-8 w-8 items-center justify-center rounded bg-gray-100">
                  <CalendarIcon class="h-5 w-5 text-gray-500" />
                </div>
                <span class="font-medium text-gray-900">{{ month.name }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Individual Month Report -->
        <div v-if="selectedMonth" class="rounded-lg bg-white shadow-sm">
          <div class="border-b p-6">
            <div class="text-center">
              <div class="mb-4 rounded-lg bg-gray-100 p-4">
                <h2 class="mb-2 text-xl font-bold">Document Monitoring System</h2>
                <p class="text-sm text-gray-600">Dashboard Registration</p>
                <p class="text-sm text-gray-600">Date Generated: {{ currentDate }}</p>
                <p class="text-sm text-gray-600">Generated by: Kenneth Sayan</p>
              </div>
              <h1 class="text-2xl font-bold text-gray-900">
                {{ getMonthName(selectedMonth) }}
              </h1>
            </div>
          </div>

          <div class="p-6">
            <!-- Mobile View: Card-based layout for small screens -->
            <div class="lg:hidden">
              <div
                v-for="(row, rowIndex) in convertedMonthlyData"
                :key="rowIndex"
                class="mb-4 rounded-lg border border-gray-200 p-4 shadow-sm"
              >
                <div
                  v-for="(header, colIndex) in tableHeaders"
                  :key="header.key"
                  class="flex items-start justify-between py-2 border-b last:border-b-0"
                >
                  <div class="font-medium text-gray-600 w-1/2 pr-2">{{ header.label }}</div>
                  <div class="text-right text-gray-800 w-1/2">{{ row[header.key] }}</div>
                </div>
              </div>
            </div>

            <!-- Desktop View: Standard table for large screens -->
            <div class="hidden lg:block">
              <div
                class="no-scrollbar overflow-x-auto scrollbar scrollbar-track-gray-100 scrollbar-thumb-gray-400"
              >
                <table class="w-full border border-spacing-0 text-xs lg:text-sm">
                  <thead>
                    <tr class="border-b bg-gray-50">
                      <th class="sticky left-0 bg-gray-50 p-3 text-center font-medium z-10">
                        Document Action Information
                      </th>
                      <th class="p-3 text-center font-medium">Admin</th>
                      <th class="p-3 text-center font-medium">Finance</th>
                      <th class="p-3 text-center font-medium">Legal</th>
                      <th class="p-3 text-center font-medium">PMD</th>
                      <th class="p-3 text-center font-medium">CDD</th>
                      <th class="p-3 text-center font-medium">ED</th>
                      <th class="p-3 text-center font-medium">LPDD</th>
                      <th class="p-3 text-center font-medium">SMD</th>
                      <th class="p-3 text-center font-medium">RSCIG</th>
                      <th class="p-3 text-center font-medium">OARDTS-Task Force</th>
                      <th class="p-3 text-center font-medium">TOTAL | AVE</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr
                      v-for="row in convertedMonthlyData"
                      :key="row.id"
                      class="border-b hover:bg-gray-50"
                    >
                      <td class="sticky left-0 border-l bg-white p-3 text-left hover:bg-gray-50 z-10">
                        {{ row.documentAction }}
                      </td>
                      <td class="p-3 text-center">{{ row.admin }}</td>
                      <td class="p-3 text-center">{{ row.finance }}</td>
                      <td class="p-3 text-center">{{ row.legal }}</td>
                      <td class="p-3 text-center">{{ row.pmd }}</td>
                      <td class="p-3 text-center">{{ row.cdd }}</td>
                      <td class="p-3 text-center">{{ row.ed }}</td>
                      <td class="p-3 text-center">{{ row.lpdd }}</td>
                      <td class="p-3 text-center">{{ row.smd }}</td>
                      <td class="p-3 text-center">{{ row.rscig }}</td>
                      <td class="p-3 text-center">
                        {{ row.oardtsTaskForce }}
                      </td>
                      <td class="p-3 text-center">{{ row.totalAve }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Semester Summary section -->
      <div v-if="activeTab === 'semester'">
        <!-- First Semester Summary Table -->
        <div class="mb-6 rounded-lg bg-white shadow-sm">
          <div class="border-b p-6">
            <div class="text-center">
              <div class="mb-4 rounded-lg bg-gray-100 p-4">
                <h2 class="mb-2 text-xl font-bold">Document Monitoring System</h2>
                <p class="text-sm text-gray-600">Dashboard Registration</p>
                <p class="text-sm text-gray-600">Date Generated: {{ currentDate }}</p>
                <p class="text-sm text-gray-600">Generated by: Kenneth Sayan</p>
              </div>
              <h2 class="mb-2 text-xl font-bold">Summary of Document Action: 1st Semester</h2>
            </div>
          </div>
          <div class="p-6">
            <!-- Mobile View: Card-based layout for small screens -->
            <div class="lg:hidden">
              <div
                v-for="(row, rowIndex) in convertedFirstSemesterData"
                :key="rowIndex"
                class="mb-4 rounded-lg border border-gray-200 p-4 shadow-sm"
              >
                <div
                  v-for="(header, colIndex) in tableHeaders"
                  :key="header.key"
                  class="flex items-start justify-between py-2 border-b last:border-b-0"
                >
                  <div class="font-medium text-gray-600 w-1/2 pr-2">{{ header.label }}</div>
                  <div class="text-right text-gray-800 w-1/2">{{ row[header.key] }}</div>
                </div>
              </div>
            </div>

            <!-- Desktop View: Standard table for large screens -->
            <div class="hidden lg:block">
              <div
                class="no-scrollbar overflow-x-auto scrollbar scrollbar-track-gray-100 scrollbar-thumb-gray-400"
              >
                <table class="w-full border border-spacing-0 text-xs lg:text-sm">
                  <thead>
                    <tr class="border-b bg-gray-50">
                      <th class="sticky left-0 bg-gray-50 p-3 text-left font-medium z-10">
                        Document Action Information
                      </th>
                      <th class="p-3 text-center font-medium">Admin</th>
                      <th class="p-3 text-center font-medium">Finance</th>
                      <th class="p-3 text-center font-medium">Legal</th>
                      <th class="p-3 text-center font-medium">PMD</th>
                      <th class="p-3 text-center font-medium">CDD</th>
                      <th class="p-3 text-center font-medium">ED</th>
                      <th class="p-3 text-center font-medium">LPDD</th>
                      <th class="p-3 text-center font-medium">SMD</th>
                      <th class="p-3 text-center font-medium">RSCIG</th>
                      <th class="p-3 text-center font-medium">OARDTS-Task Force</th>
                      <th class="p-3 text-center font-medium">TOTAL | AVE</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr
                      v-for="row in convertedFirstSemesterData"
                      :key="row.id"
                      class="border-b hover:bg-gray-50"
                    >
                      <td class="sticky left-0 bg-white p-3 text-left hover:bg-gray-50 z-10">
                        {{ row.documentAction }}
                      </td>
                      <td class="p-3 text-center">{{ row.admin }}</td>
                      <td class="p-3 text-center">{{ row.finance }}</td>
                      <td class="p-3 text-center">{{ row.legal }}</td>
                      <td class="p-3 text-center">{{ row.pmd }}</td>
                      <td class="p-3 text-center">{{ row.cdd }}</td>
                      <td class="p-3 text-center">{{ row.ed }}</td>
                      <td class="p-3 text-center">{{ row.lpdd }}</td>
                      <td class="p-3 text-center">{{ row.smd }}</td>
                      <td class="p-3 text-center">{{ row.rscig }}</td>
                      <td class="p-3 text-center">{{ row.oardtsTaskForce }}</td>
                      <td class="p-3 text-center">{{ row.totalAve }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <!-- Second Semester Summary Table -->
        <div class="rounded-lg bg-white shadow-sm">
          <div class="border-b p-6">
            <div class="text-center">
              <h2 class="mb-2 text-xl font-bold">Summary of Document Action: 2nd Semester</h2>
            </div>
          </div>
          <div class="p-6">
            <!-- Mobile View: Card-based layout for small screens -->
            <div class="lg:hidden">
              <div
                v-for="(row, rowIndex) in convertedSecondSemesterData"
                :key="rowIndex"
                class="mb-4 rounded-lg border border-gray-200 p-4 shadow-sm"
              >
                <div
                  v-for="(header, colIndex) in tableHeaders"
                  :key="header.key"
                  class="flex items-start justify-between py-2 border-b last:border-b-0"
                >
                  <div class="font-medium text-gray-600 w-1/2 pr-2">{{ header.label }}</div>
                  <div class="text-right text-gray-800 w-1/2">{{ row[header.key] }}</div>
                </div>
              </div>
            </div>

            <!-- Desktop View: Standard table for large screens -->
            <div class="hidden lg:block">
              <div
                class="no-scrollbar overflow-x-auto scrollbar scrollbar-track-gray-100 scrollbar-thumb-gray-400"
              >
                <table class="w-full border border-spacing-0 text-xs lg:text-sm">
                  <thead>
                    <tr class="border-b bg-gray-50">
                      <th class="sticky left-0 bg-gray-50 p-3 text-left font-medium z-10">
                        Document Action Information
                      </th>
                      <th class="p-3 text-center font-medium">Admin</th>
                      <th class="p-3 text-center font-medium">Finance</th>
                      <th class="p-3 text-center font-medium">Legal</th>
                      <th class="p-3 text-center font-medium">PMD</th>
                      <th class="p-3 text-center font-medium">CDD</th>
                      <th class="p-3 text-center font-medium">ED</th>
                      <th class="p-3 text-center font-medium">LPDD</th>
                      <th class="p-3 text-center font-medium">SMD</th>
                      <th class="p-3 text-center font-medium">RSCIG</th>
                      <th class="p-3 text-center font-medium">OARDTS-Task Force</th>
                      <th class="p-3 text-center font-medium">TOTAL | AVE</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr
                      v-for="row in convertedSecondSemesterData"
                      :key="row.id"
                      class="border-b hover:bg-gray-50"
                    >
                      <td class="sticky left-0 bg-white p-3 text-left hover:bg-gray-50 z-10">
                        {{ row.documentAction }}
                      </td>
                      <td class="p-3 text-center">{{ row.admin }}</td>
                      <td class="p-3 text-center">{{ row.finance }}</td>
                      <td class="p-3 text-center">{{ row.legal }}</td>
                      <td class="p-3 text-center">{{ row.pmd }}</td>
                      <td class="p-3 text-center">{{ row.cdd }}</td>
                      <td class="p-3 text-center">{{ row.ed }}</td>
                      <td class="p-3 text-center">{{ row.lpdd }}</td>
                      <td class="p-3 text-center">{{ row.smd }}</td>
                      <td class="p-3 text-center">{{ row.rscig }}</td>
                      <td class="p-3 text-center">{{ row.oardtsTaskForce }}</td>
                      <td class="p-3 text-center">{{ row.totalAve }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
