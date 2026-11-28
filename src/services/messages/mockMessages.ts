import type { ChatMessage } from '../../types/message';

type Line = [fromMe: boolean, text: string, time: string];

const THREADS: Record<string, Line[]> = {
  '1': [
    [true, 'Hi Ramesh, the kitchen sink is leaking badly.', '09:40'],
    [false, 'Hello! Is it leaking from the tap or the pipe below?', '09:52'],
    [
      true,
      'From the pipe below. There is water all over the cabinet.',
      '09:55',
    ],
    [false, 'Okay, probably the trap joint. I will bring a new one.', '10:20'],
    [false, "I'll reach your place by 4 PM with the parts.", '10:24'],
  ],
  '2': [
    [true, 'Hi Anita, are you free this weekend for a deep clean?', '08:30'],
    [false, 'Hi! How many rooms is it?', '08:45'],
    [true, '2BHK, kitchen and both bathrooms.', '08:50'],
    [false, 'Sure, Saturday morning works for me.', '09:10'],
  ],
  '3': [
    [true, 'The switches in my living room keep sparking.', '18:05'],
    [false, 'Please switch off the main for that room until I come.', '18:20'],
    [false, 'Can you send a photo of the switchboard?', '18:21'],
  ],
  '4': [
    [false, 'I can cook lunch and dinner, North and South Indian.', '12:10'],
    [true, 'Great, can you start tomorrow at 11?', '12:30'],
    [false, 'Yes, I will be there.', '12:41'],
    [true, 'Thank you! See you tomorrow.', '12:45'],
  ],
  '5': [
    [true, 'How is the wardrobe coming along?', '15:00'],
    [false, 'The wardrobe frame is ready for polishing.', '16:30'],
  ],
  '6': [
    [true, 'Hi Lakshmi, I need two rooms painted next week.', '11:00'],
    [false, 'What colour do you want for the bedroom?', '11:15'],
  ],
};

export function getMockMessages(conversationId: string): ChatMessage[] {
  return (THREADS[conversationId] ?? []).map(([fromMe, text, time], i) => ({
    id: `${conversationId}-${i}`,
    text,
    fromMe,
    time,
  }));
}
