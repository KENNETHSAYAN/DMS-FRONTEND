// src/components/Dashboard/FinancialDocuments/Financialdocument(foradding)/index.ts

import { ref } from 'vue';
import toast from '@/components/ui/message/toast';

export function useFinancialDocumentForm(emit) {
  // Get the addToast function directly from the imported object
  const { addToast } = toast;

  const form = ref({
    creator: '',
    dateCreated: null,
    timeCreated: '',
    documentNo: '',
    documentClassification: 'general',
    levelOfPriority: 'normal',
    subject: '',
    originalDocumentFile: null,
    // Procurement
    procurementDateReceived: null,
    procurementTimeReceived: '',
    procurementDateReleased: null,
    procurementTimeReleased: '',
    // Finance
    financeDateReceived: null,
    financeTimeReceived: '',
    financeDateReleased: null,
    financeTimeReleased: '',
    // Cashiering
    cashieringDateReceived: null,
    cashieringTimeReceived: '',
    cashieringDateReleased: null,
    cashieringTimeReleased: '',
    // Final Action
    finalActionDateUploaded: null,
    finalActionFile: null,
  });

  const isLoading = ref(false);

  const handleClose = () => {
    emit('close');
  };

  // --- New Validation Function ---
  const validateForm = () => {
    // Add the fields that you want to be required here
    if (!form.value.creator || !form.value.documentNo || !form.value.subject) {
      return false;
    }
    return true;
  };

  const submitForm = async () => {
    // Check for validation before proceeding
    if (!validateForm()) {
      // Show an error toast and stop the submission
      addToast({
        title: 'Validation Error',
        description: 'Please fill in all required fields.',
        type: 'error',
      });
      return;
    }

    isLoading.value = true;
    try {
      console.log('Submitting financial document form:', form.value);
      // Simulate a real API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      // Show success toast after successful submission
      addToast({
        title: 'Success',
        description: 'Financial document submitted successfully!',
        type: 'success',
      });
      handleClose();
    } catch (error) {
      console.error('Submission failed:', error);
      // Show error toast
      addToast({
        title: 'Submission Failed',
        description: 'Failed to submit financial document.',
        type: 'error',
      });
    } finally {
      isLoading.value = false;
    }
  };

  const handleOriginalFileChange = (file) => {
    form.value.originalDocumentFile = file;
    // Show toast for file selection
    addToast({
      title: 'File Selected',
      description: `Original document selected: ${file.name}`,
      type: 'info',
    });
  };

  const handleFinalActionFileChange = (file) => {
    form.value.finalActionFile = file;
    // Show toast for file selection
    addToast({
      title: 'File Selected',
      description: `Final action file selected: ${file.name}`,
      type: 'info',
    });
  };

  return {
    form,
    isLoading,
    handleClose,
    submitForm,
    handleOriginalFileChange,
    handleFinalActionFileChange,
  };
}