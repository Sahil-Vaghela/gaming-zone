
import { Game, Equipment } from './types';

export const GAMES_DATA: Game[] = [
  {
    id: 'gta5',
    title: 'Grand Theft Auto V',
    genre: 'Action-Adventure',
    image: 'https://images.unsplash.com/photo-1544652478-6653e09f18a2?auto=format&fit=crop&q=80&w=800',
    description: 'Experience the acclaimed open-world game with stunning visuals and deep storytelling on PS5.'
  },
  {
    id: 'cod',
    title: 'Call of Duty: Modern Warfare III',
    genre: 'First-Person Shooter',
    image: 'https://images.unsplash.com/photo-1614850523296-e8c041de4398?auto=format&fit=crop&q=80&w=800',
    description: 'Intense tactical combat and fast-paced multiplayer action at 120 FPS.'
  },
  {
    id: 'wwe2k24',
    title: 'WWE 2K24',
    genre: 'Sports/Wrestling',
    image: 'https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&q=80&w=800',
    description: 'Celebrate 40 years of WrestleMania with the most realistic wrestling simulation to date.'
  },
  {
    id: 'spiderman2',
    title: 'Marvel\'s Spider-Man 2',
    genre: 'Action-Adventure',
    image: 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?auto=format&fit=crop&q=80&w=800',
    description: 'Swing through New York as both Peter Parker and Miles Morales.'
  }
];

export const EQUIPMENT_DATA: Equipment[] = [
  {
    id: 'ps5',
    name: 'PlayStation 5 Consoles',
    count: 5,
    icon: 'fa-gamepad',
    details: 'Next-gen performance with 4K resolution, HDR, and lightning-fast SSD loading.',
    image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'vr',
    name: 'PS VR2 Headset',
    count: 1,
    icon: 'fa-vr-cardboard',
    details: 'Immersive virtual reality with eye tracking, haptic feedback, and 4K HDR visuals.',
    image: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'pool',
    name: 'Professional Pool Table',
    count: 1,
    icon: 'fa-bowling-ball',
    details: 'Full-size slate pool table for classic competitive breaks between gaming sessions.',
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=800'
  }
];
