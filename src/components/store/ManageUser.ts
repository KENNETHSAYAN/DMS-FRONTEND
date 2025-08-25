import type { User, Office } from '@/types/user';
// The base URL for your API, currently a placeholder
const API_BASE_URL = 'http://localhost:8000/api';

import { Users, offices } from '@/data/users';

// Use a copy of the mock data to prevent direct mutations to the original
let mockUsersDatabase: User[] = [...Users];

// A utility to simulate network latency
const simulateDelay = (ms: number = 500) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Simulates fetching all users from a backend.
 * @returns A promise that resolves with an array of User objects.
 */
export async function fetchUsersApi(): Promise<User[]> {
  await simulateDelay(); 
  // We return a deep copy to ensure components don't modify the database directly
  return JSON.parse(JSON.stringify(mockUsersDatabase));
}

/**
 * Simulates creating a new user on the backend.
 * @param userData The data for the new user, excluding the ID.
 * @returns A promise that resolves with the newly created User object (with an ID).
 */
export async function createUserApi(userData: Omit<User, 'id'>): Promise<User> {
  await simulateDelay();
  
  // This is a great example of transforming the frontend payload to a backend-compatible format.
  // In a real application, you would replace this with an axios.post call.
  // const response = await axios.post(`${API_BASE_URL}/users`, laravelPayload);

  // Here, we're mimicking the backend's logic for a mock database.
  const laravelPayload: any = {
    ...userData,
    office_id: userData.office.id,
  };
  delete laravelPayload.office;

  if (userData.fullName) {
    const nameParts = userData.fullName.split(' ');
    laravelPayload.firstName = nameParts[0] || '';
    laravelPayload.middleName = nameParts.length > 2 ? nameParts[1] : '';
    laravelPayload.lastName = nameParts.length > 1 ? nameParts[nameParts.length - 1] : '';
  }
  delete laravelPayload.userRole;

  // Generate a unique ID for the new mock user
  const newId = `user-${String(mockUsersDatabase.length + 1).padStart(3, '0')}-${Date.now()}`;
  const newUser: User = {
    ...userData,
    id: newId,
    office: offices.find(o => o.id === userData.office.id) || { id: 'unknown', name: 'Unknown Office', code: 'UNK' },
    firstName: userData.firstName || laravelPayload.firstName,
    middleName: userData.middleName || laravelPayload.middleName,
    lastName: userData.lastName || laravelPayload.lastName,
  };
  mockUsersDatabase.push(newUser);
  return JSON.parse(JSON.stringify(newUser));
}

/**
 * Simulates updating an existing user on the backend.
 * @param userId The ID of the user to update.
 * @param updatedData The partial data to update.
 * @returns A promise that resolves with the updated User object.
 */
export async function updateUserApi(userId: string, updatedData: Partial<User>): Promise<User> {
  await simulateDelay();
  const index = mockUsersDatabase.findIndex(user => user.id === userId);
  if (index === -1) {
    throw new Error('User not found.');
  }

  // Prepare payload for Laravel, as in a real application
  const laravelPayload: Partial<User> & { office_id?: string } = { ...updatedData };

  if (updatedData.office && updatedData.office.id) {
    laravelPayload.office_id = updatedData.office.id;
    delete laravelPayload.office;
  }

  if (updatedData.fullName) {
    const nameParts = updatedData.fullName!.split(' ');
    laravelPayload.firstName = nameParts[0] || '';
    laravelPayload.middleName = nameParts.length > 2 ? nameParts[1] : '';
    laravelPayload.lastName = nameParts.length > 1 ? nameParts[nameParts.length - 1] : '';
  }

  if (laravelPayload.password === '') {
    delete laravelPayload.password;
  }
  delete laravelPayload.userRole;

  // Simulate backend update logic
  const updatedUser = { ...mockUsersDatabase[index], ...laravelPayload };
  if (updatedData.office && updatedData.office.id) {
    updatedUser.office = offices.find(o => o.id === updatedData.office!.id) || updatedUser.office;
  }
  mockUsersDatabase[index] = updatedUser as User;

  return JSON.parse(JSON.stringify(updatedUser));
}

/**
 * Simulates deleting a user on the backend.
 * @param userId The ID of the user to delete.
 * @returns A promise that resolves once the deletion is complete.
 */
export async function deleteUserApi(userId: string): Promise<void> {
  await simulateDelay();
  const initialLength = mockUsersDatabase.length;
  mockUsersDatabase = mockUsersDatabase.filter(user => user.id !== userId);
  if (mockUsersDatabase.length === initialLength) {
    throw new Error('User not found for deletion.');
  }
}

/**
 * Simulates resetting a user's password on the backend.
 * @param userId The ID of the user to reset.
 * @returns A promise that resolves once the action is complete.
 */
export async function resetPasswordApi(userId: string): Promise<void> {
  await simulateDelay();
  const user = mockUsersDatabase.find(u => u.id === userId);
  if (!user) {
    throw new Error('User not found.');
  }
  console.log(`Simulating password reset for user ID: ${userId}`);
}