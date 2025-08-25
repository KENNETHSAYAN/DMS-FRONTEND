// composable/useInternalDocumentActivityForm.ts

import { ref, getCurrentInstance } from 'vue'; // Added getCurrentInstance
import type { Ref } from 'vue';
import toast from '@/components/ui/message/toast'; // Import the toast service

// Define the shape of a single activity entry
export interface ActivityEntry {
  destinationOffice: string;
  otherDestinationOffice?: string;
  dateReceived: Date | null;
  timeReceived: string;
  instructionsComments: string;
  dateReturnedToCreator: Date | null;
  forDestinationOffice: string;
  forOtherDestinationOffice?: string;
  forDateReceived: Date | null;
  forTimeReceived: string;
  forInstructionsComments: string;
  forDateReturnedToCreator: Date | null;
}

// Define the shape of the entire form
export interface InternalDocumentActivityForm {
  creator: string;
  documentNo: string;
  dateCreated: Date | null;
  timeCreated: string;
  documentClassification: 'confidential' | 'general' | '';
  levelOfPriority: 'high' | 'normal' | 'low' | '';
  originalFile: File | null;
  subject: string;
  sender: string;
  office: string;
  documentDate: Date | null;
  activityEntries: ActivityEntry[];
}

// Define the composable function
export function useInternalDocumentActivityForm(emit: (event: 'close') => void) {
  // Use the directly imported toast service
  const { addToast } = toast;

  const isLoading = ref(false);

  const form: Ref<InternalDocumentActivityForm> = ref({
    creator: '',
    documentNo: '',
    dateCreated: null,
    timeCreated: '',
    documentClassification: '',
    levelOfPriority: '',
    originalFile: null,
    subject: '',
    sender: '',
    office: '',
    documentDate: null,
    activityEntries: [
      {
        destinationOffice: '',
        otherDestinationOffice: '',
        dateReceived: null,
        timeReceived: '',
        instructionsComments: '',
        dateReturnedToCreator: null,
        forDestinationOffice: '',
        forOtherDestinationOffice: '',
        forDateReceived: null,
        forTimeReceived: '',
        forInstructionsComments: '',
        forDateReturnedToCreator: null,
      },
    ],
  });

  // Function to handle closing the dialog
  const handleClose = () => {
    emit('close');
  
    // Reset the form to its initial state before closing
    form.value = {
      creator: '',
      documentNo: '',
      dateCreated: null,
      timeCreated: '',
      documentClassification: '',
      levelOfPriority: '',
      originalFile: null,
      subject: '',
      sender: '',
      office: '',
      documentDate: null,
      activityEntries: [
        {
          destinationOffice: '',
          otherDestinationOffice: '',
          dateReceived: null,
          timeReceived: '',
          instructionsComments: '',
          dateReturnedToCreator: null,
          forDestinationOffice: '',
          forOtherDestinationOffice: '',
          forDateReceived: null,
          forTimeReceived: '',
          forInstructionsComments: '',
          forDateReturnedToCreator: null,
        },
      ],
    };
  };

  // Function to handle the form submission
  const submitForm = async () => {
    isLoading.value = true;
    try {
      // Simulate an API call or form submission logic
      console.log('Submitting form with data:', form.value);
      await new Promise((resolve) => setTimeout(resolve, 1500)); // Simulate network delay

      // Assuming submission is successful
      addToast({ title: 'Success', description: 'Internal document (activity report) submitted successfully!', type: 'success' });
      handleClose();
    } catch (error) {
      console.error('Form submission failed:', error);
      addToast({ title: 'Error', description: 'Failed to submit internal document.', type: 'error' });
    } finally {
      isLoading.value = false;
    }
  };

  // Function to handle the file change and store the file in the form state
  const handleOriginalFileChange = (file: File) => {
    form.value.originalFile = file;
    addToast({ title: 'File Selected', description: `File selected: ${file.name}`, type: 'info' });
  };

  return {
    form,
    isLoading,
    handleClose,
    submitForm,
    handleOriginalFileChange,
  };
}