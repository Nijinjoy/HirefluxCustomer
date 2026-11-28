import type { ImageSourcePropType } from 'react-native';

export type Worker = {
  id: string;
  name: string;
  service: string;
  category: string;
  price: number;
  priceUnit?: 'visit' | 'day' | 'hour' | 'session';
  rating: number;
  reviews: number;
  verified: boolean;
  location: string;
  about: string;
  photo?: ImageSourcePropType;
};
