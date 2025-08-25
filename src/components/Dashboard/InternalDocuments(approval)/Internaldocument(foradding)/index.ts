// composable/useInternalDocumentForm.ts

import { ref, getCurrentInstance } from 'vue';
import toast from '@/components/ui/message/toast'; // Import the toast service

export function useInternalDocumentForm(emit: (event: 'close') => void) {
  // Use the directly imported toast service
  const { addToast } = toast;

  const form = ref({
    creator: '',
    documentNo: '',
    dateCreated: null,
    timeCreated: '',
    documentClassification: 'general',
    levelOfPriority: 'normal',
    subject: '',
    dateReceivedByOard: null,
    dateReturnedToCreatorOard: [null],
    'dateReceivedByOardAfterRevision': [null],
    dateReceivedByOred: null,
    dateReturnedToCreatorOred: [null],
    'dateReceivedByOredAfterRevision': [null],
    dateReceivedByCreator: null,
    dateUploaded: null,
    dateReleased: null,
    mode: [],
  });

  const isLoading = ref(false);

  const handleClose = () => {
    emit('close');
  };

  const submitForm = async () => {
    isLoading.value = true;
    try {
      // Simulate a real API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Show success toast
      addToast({
        title: 'Success',
        description: 'Internal document submitted successfully!',
        type: 'success',
      });

      handleClose();
    } catch (error) {
      console.error('Submission failed:', error);
      
      // Show error toast
      addToast({
        title: 'Error',
        description: 'Failed to submit internal document.',
        type: 'error',
      });
    } finally {
      isLoading.value = false;
    }
  };

  const handleOriginalFileChange = (file: File) => {
    // Show toast for file selection
    addToast({
      title: 'File Selected',
      description: `Original file for internal form: ${file.name}`,
      type: 'info',
    });
  };
  
  const handleFinalActionFileChange = (file: File) => {
    // Show toast for file selection
    addToast({
      title: 'File Selected',
      description: `Final action file for internal form: ${file.name}`,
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