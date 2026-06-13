/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Puppy, FAQItem } from '../types';

export const PUPPIES_DATA: Puppy[] = [
  {
    id: 'rott-bruno',
    name: 'Bruno',
    breed: 'Rottweiler',
    gender: 'Male',
    birthDate: '2026-04-10',
    ageReadable: '9 weeks old',
    status: 'Available',
    description: 'Bruno is a stunning, block-headed Rottweiler puppy of direct European lineage. He displays immense confidence, is highly food-motivated, and has already begun basic crate training. He is exceptionally affectionate and is best suited for an active household seeking a majestic companion and premium watch-guardian.',
    characteristics: ['Deep Mahogany markings', 'Exceptional bone structure', 'Confident temperament', 'Socialized with children'],
    color: 'Black & Rich Mahogany',
    weightEst: '95 - 110 lbs',
    healthRecords: [
      'First and second puppy shots (DHPP) completed',
      'De-worming treatment administered (3x)',
      'Clinical veterinarian health certificate signed',
      'Microchipped with lifetime registration'
    ],
    parents: [
      {
        name: 'Vito von Haus Texas',
        role: 'Sire',
        title: 'Champion Import, IPO2 Working Title'
      },
      {
        name: 'Sasha Lone Star Guard',
        role: 'Dam',
        title: 'Elite Guardian & Family Protector'
      }
    ],
    image: 'https://images.unsplash.com/photo-1560743173-567a3b5658b1?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'shep-atlas',
    name: 'Atlas',
    breed: 'German Shepherd',
    gender: 'Male',
    birthDate: '2026-04-01',
    ageReadable: '10 weeks old',
    status: 'Available',
    description: 'Atlas is a gorgeous, black-and-tan German Shepherd puppy with supreme drive and perfect posture. He loves chasing toys and shows a sharp, inquiring mind. His deep focus potential makes him highly trainable for obedience, work, agility, or elite family guarding.',
    characteristics: ['Perfect dual-purpose drive', 'Striking dark saddle coat', 'Highly intelligent', 'Quick-learner'],
    color: 'Black & Deep Tan',
    weightEst: '80 - 90 lbs',
    healthRecords: [
      'Vanguard 5 Core booster shots up-to-date',
      'Preventative dewormed schedule complete',
      'Orthopedic vet preliminary joint scan clear',
      'Microchipped with ISO registry'
    ],
    parents: [
      {
        name: 'Kaiser vom Texas Wald',
        role: 'Sire',
        title: 'SV Certified Pink-Papered Import, SchH3'
      },
      {
        name: 'Freya Black Gold Texas',
        role: 'Dam',
        title: 'Fully Trained Family Schutzhund Companion'
      }
    ],
    image: 'https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'bully-tyson',
    name: 'Tyson',
    breed: 'American Bully',
    gender: 'Male',
    birthDate: '2026-04-18',
    ageReadable: '8 weeks old',
    status: 'Available',
    description: 'Tyson is a compact, thick-set American Bully with a beautiful blue-fawn coat and stunning clear eyes. He is extremely low-drive, playful, and has a gentle temperament. Tyson loves cuddling on the couch, is wonderful with other small pets, and represents a premium companion dog.',
    characteristics: ['Ultra thick bone density', 'Broad chest structure', 'Calm and snuggly', 'Excellent breed-standard head line'],
    color: 'Classic Blue Fawn',
    weightEst: '65 - 75 lbs (Pocket-Standard)',
    healthRecords: [
      'DHPP series 1 complete',
      'Early age socialization certified',
      'Clinical cardiac clearance complete',
      'Fecal test negative & flea/tick prepped'
    ],
    parents: [
      {
        name: 'Texas Gold Mine King Draco',
        role: 'Sire',
        title: 'ABKC Registered Pocket Bully Champion'
      },
      {
        name: 'Luna Lone Star Bully',
        role: 'Dam',
        title: 'Family Companion'
      }
    ],
    image: 'https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'lab-daisy',
    name: 'Daisy',
    breed: 'Labrador Retriever',
    gender: 'Female',
    birthDate: '2026-04-05',
    ageReadable: '9 weeks old',
    status: 'Available',
    description: 'Daisy is a pure sunlight cream Labrador of English breeding. This means she is calmer, has a beautiful blocky head, and a sweet, blocky otter tail. She is highly attentive, naturally retrieves objects, and will melt your heart with her gentle eyes. Ideal for first-time owners and therapy roles.',
    characteristics: ['Calm English type', 'Vibrant light-cream coat', 'Empathetic & high connection', 'Water-loving foundation'],
    color: 'Warm light cream',
    weightEst: '65 - 75 lbs',
    healthRecords: [
      'All standard puppy age vaccinations administered',
      'Veterinarian premium health guarantee signed',
      'EIC, CNM, PRA genetic clear pedigree guarantee'
    ],
    parents: [
      {
        name: 'Lord Bailey of Houston',
        role: 'Sire',
        title: 'AKC Field Trial Winner & Good Citizen'
      },
      {
        name: 'Bella Sweet Texas Rose',
        role: 'Dam',
        title: 'Certified Therapy & Service-Companion Line'
      }
    ],
    image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'rott-athena',
    name: 'Athena',
    breed: 'Rottweiler',
    gender: 'Female',
    birthDate: '2026-04-10',
    ageReadable: '9 weeks old',
    status: 'Available',
    description: 'Athena is Bruno’s sister, and is already showing signs of being a supreme champion in her own right. She is alert, quick to respond to verbal cues, and has gorgeous dark mahogany eyes. Athena is very protective of her territory and shows high loyalty. She is great for a family seeking a loving guardian.',
    characteristics: ['Superb alert posture', 'Extremely loyal', 'Perfect symmetrical markings', 'Crate introductory success'],
    color: 'Deep Black & Rust Mahogany',
    weightEst: '85 - 95 lbs',
    healthRecords: [
      'First and second puppy shots completed',
      'Broad-spectrum deworming series clear',
      'Comprehensive veterinary physical pass'
    ],
    parents: [
      {
        name: 'Vito von Haus Texas',
        role: 'Sire',
        title: 'Champion Import, IPO2 Working Title'
      },
      {
        name: 'Sasha Lone Star Guard',
        role: 'Dam',
        title: 'Elite Guardian & Family Protector'
      }
    ],
    image: 'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'shep-luna',
    name: 'Luna',
    breed: 'German Shepherd',
    gender: 'Female',
    birthDate: '2026-04-01',
    ageReadable: '10 weeks old',
    status: 'Reserved',
    description: 'Luna is a gorgeous, light-stepping female puppy with an incredible drive and highly playful attitude. She is active and loves playing with children. She already has found her forever home, but she represents our breeding standards of elite socialization.',
    characteristics: ['High social drive', 'Excellent hip pedigree', 'Very affectionate', 'Highly vocal and communicative'],
    color: 'Sable Black & Gold',
    weightEst: '70 - 80 lbs',
    healthRecords: [
      'All vaccinations current for 10-weeks',
      'Microchip injected and active',
      'Pedigree health certification cleared'
    ],
    parents: [
      {
        name: 'Kaiser vom Texas Wald',
        role: 'Sire',
        title: 'SV Certified Pink-Papered Import, SchH3'
      },
      {
        name: 'Freya Black Gold Texas',
        role: 'Dam',
        title: 'Fully Trained Family Schutzhund Companion'
      }
    ],
    image: 'https://images.unsplash.com/photo-1505628346881-b72b27e84530?auto=format&fit=crop&q=80&w=600'
  }
];

export const FAQS: FAQItem[] = [
  {
    category: 'Adoption',
    question: 'Lorem ipsum dolor sit amet?',
    answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.'
  },
  {
    category: 'Health',
    question: 'Duis aute irure dolor in reprehenderit?',
    answer: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.'
  },
  {
    category: 'Delivery',
    question: 'Curabitur pretium tincidunt lacus?',
    answer: 'Curabitur pretium tincidunt lacus, ac imperdiet leo varius ac. Phasellus vel augue sed urna tristique imperdiet. In eleifend porta erat, ac pellentesque eros tincidunt a. Proin gravida finibus convallis.'
  },
  {
    category: 'Breeds',
    question: 'Proin sollicitudin sodales sem?',
    answer: 'Proin sollicitudin sodales sem, vel congue dui luctus ac. Integer non pretium elit. Cras scelerisque feugiat mauris, eu porttitor nisl accumsan vitae. Fusce condimentum nibh quis erat hendrerit sodales.'
  }
];
