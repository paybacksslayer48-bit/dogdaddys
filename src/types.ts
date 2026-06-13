/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ParentInfo {
  name: string;
  role: 'Sire' | 'Dam'; // Father or Mother
  title?: string;      // e.g. "Champion", "Fully-Trained Protection Dog"
  image?: string;
}

export type PuppyStatus = 'Available' | 'Reserved' | 'Adopted';

export interface Puppy {
  id: string;
  name: string;
  breed: string;
  gender: 'Male' | 'Female';
  birthDate: string;
  ageReadable: string; // e.g. "10 weeks old"
  status: PuppyStatus;
  description: string;
  characteristics: string[];
  color: string;
  weightEst: string;  // e.g. "12-14 lbs" (estimated adult weight)
  healthRecords: string[];
  parents: ParentInfo[];
  image: string;      // Unsplash puppy photo
}

export type ExperienceLevel = 'First-time Owner' | 'Have Owned Dogs Before' | 'Experienced Guardian/Trainer';
export type HomeEnvironment = 'Apartment' | 'House with Yard' | 'Acreage / Farm / Ranch';

export type InquiryStatus = 'New' | 'Contacted' | 'Approved' | 'Archived';

export interface Inquiry {
  id: string;
  puppyId: string;
  puppyName: string;
  puppyBreed: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  clientLocation: string; // City, State
  ownerExperience: ExperienceLevel;
  homeEnvironment: HomeEnvironment;
  message: string;
  timestamp: string; // Date string
  status: InquiryStatus;
  adminNotes?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'Adoption' | 'Breeds' | 'Delivery' | 'Health';
}
