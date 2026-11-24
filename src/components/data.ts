import adventures from '../assets/icons/adventures.svg';
import allquests from '../assets/icons/all-quests.svg';
import detective from '../assets/icons/detective.svg';
import horrors from '../assets/icons/horrors.svg';
import mystic from '../assets/icons/mysticism.svg';
import scifi from '../assets/icons/sciFi.svg';

import type { IconType } from 'react-icons';
import { FaInstagram, FaFacebookF } from 'react-icons/fa';

export type Quest = {
  id: number;
  slug: string;
  title: string;
  image: string;
  imageBig: string;
  minPlayers: number;
  maxPlayers: number
  difficulty: string;
  category: string;
  duration: number;
  description: string;
};

export type QuestCardProps = {
  quest: Quest;
};

export type HeaderMenuItem = {
  name: string;
  path: string;
};

export type HeaderContact = {
  phone: {
    number: string;
    link: string;
  };
};

export type SocialLinks = {
  name: string;
  href: string;
  icon: IconType;
};

export const socialLinks: SocialLinks[] = [
    {
        name: 'Instagram',
        href: 'https://instagram.com/your_account',
        icon: FaInstagram
    },
    {
        name: 'Facebook',
        href: 'https://facebook.com/your_page',
        icon: FaFacebookF
    }
]

export const headerContact: HeaderContact = {
  phone:{
    number: '+44 20 7946 0123',
    link: 'tel:+442079460123',
  }
};

export const headerMenu: HeaderMenuItem[] = [
    {
        name: 'Quests',
        path: '/',
    },
    {
        name: 'For Beginners',
        path: '/beginners',
    },
    {
        name: 'Reviews',
        path: '/reviews',
    },
    {
        name: 'Promotions',
        path: '/promotions',
    },
    {
        name: 'Contacts',
        path: '/contacts',
    },
];

export const categories = [
    {
        name: 'All Quests',
        icon: allquests,
    },
    {   name: 'Adventures',
        icon: adventures,
    },
    {   name: 'Horrors',
        icon: horrors,
    },
    {   name: 'Mysticism',  
        icon: mystic,   
    },
    {   name: 'Detective',
        icon: detective,    
    },
    {   name: 'Sci-fi',
        icon: scifi,    
    },
];