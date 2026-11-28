import type { ImageSourcePropType } from 'react-native';

export type Conversation = {
  id: string;
  name: string;
  trade: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
  fromMe: boolean;
  photo?: ImageSourcePropType;
};
