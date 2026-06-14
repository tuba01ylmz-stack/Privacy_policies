/**
 * In-memory mock data store simulating a backend database.
 * This replaces a real database for educational demonstration purposes.
 */

import type { User } from "./types";

// Simulated user database with sensitive fields included
export const mockUsers: User[] = [
  {
    id: 1,
    username: "alice",
    password: "password123",
    email: "alice@example.com",
    phone: "+1-555-0101",
    ssn: "123-45-6789",
    salary: 85000,
    role: "admin",
    address: "123 Main St, Springfield",
    creditCard: "4111-1111-1111-1111",
  },
  {
    id: 2,
    username: "bob",
    password: "letmein",
    email: "bob@example.com",
    phone: "+1-555-0102",
    ssn: "987-65-4321",
    salary: 62000,
    role: "user",
    address: "456 Oak Ave, Shelbyville",
    creditCard: "4222-2222-2222-2222",
  },
  {
    id: 3,
    username: "carol",
    password: "carol2024",
    email: "carol@example.com",
    phone: "+1-555-0103",
    ssn: "555-44-3333",
    salary: 97000,
    role: "user",
    address: "789 Pine Rd, Capital City",
    creditCard: "4333-3333-3333-3333",
  },
];

// Tracks which users still exist (for GDPR deletion demo)
export let activeUsers: User[] = [...mockUsers];

export const resetUsers = () => {
  activeUsers = [...mockUsers];
};

export const deleteUser = (id: number): boolean => {
  const before = activeUsers.length;
  activeUsers = activeUsers.filter((u) => u.id !== id);
  return activeUsers.length < before;
};

// Simulated insecure console log store (educational)
export const insecureLogBuffer: string[] = [];
export const safeLogBuffer: string[] = [];
