import { TabPlaceholder } from '../components';

type Props = {
  name?: string;
};

export function HomeScreen({ name }: Props) {
  return (
    <TabPlaceholder
      title={name ? `Hello, ${name}` : 'Hello'}
      subtitle="Workers near you will show up here."
    />
  );
}
