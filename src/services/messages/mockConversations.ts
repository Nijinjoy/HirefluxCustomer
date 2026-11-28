import { WORKER_PHOTOS } from '../../assets/images';
import type { Conversation } from '../../types/conversation';

const CONVERSATIONS: (Omit<Conversation, 'photo'> & { workerId: string })[] = [
  {
    id: '1',
    workerId: 'w1',
    name: 'Ramesh Kumar',
    trade: 'Plumber',
    lastMessage: "I'll reach your place by 4 PM with the parts.",
    time: '10:24',
    unread: 2,
    online: true,
    fromMe: false,
  },
  {
    id: '2',
    workerId: 'w3',
    name: 'Anita Sharma',
    trade: 'House cleaner',
    lastMessage: 'Sure, Saturday morning works for me.',
    time: '09:10',
    unread: 0,
    online: true,
    fromMe: false,
  },
  {
    id: '3',
    workerId: 'w2',
    name: 'Suresh Electricals',
    trade: 'Electrician',
    lastMessage: 'Can you send a photo of the switchboard?',
    time: 'Yesterday',
    unread: 1,
    online: false,
    fromMe: false,
  },
  {
    id: '4',
    workerId: 'w6',
    name: 'Priya Nair',
    trade: 'Cook',
    lastMessage: 'Thank you! See you tomorrow.',
    time: 'Yesterday',
    unread: 0,
    online: false,
    fromMe: true,
  },
  {
    id: '5',
    workerId: 'w5',
    name: 'Mohammed Irfan',
    trade: 'Carpenter',
    lastMessage: 'The wardrobe frame is ready for polishing.',
    time: 'Mon',
    unread: 0,
    online: false,
    fromMe: false,
  },
  {
    id: '6',
    workerId: 'w4',
    name: 'Lakshmi Devi',
    trade: 'Painter',
    lastMessage: 'What colour do you want for the bedroom?',
    time: 'Sun',
    unread: 0,
    online: true,
    fromMe: false,
  },
];

export const MOCK_CONVERSATIONS: Conversation[] = CONVERSATIONS.map(
  ({ workerId, ...conversation }) => ({
    ...conversation,
    photo: WORKER_PHOTOS[workerId],
  }),
);
