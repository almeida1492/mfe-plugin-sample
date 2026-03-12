export type SlotRegistry = Record<string, React.FC<unknown>[]>;
export type MenuRegistry = Array<{
  id: string;
  label: string;
  route: string;
  component: React.FC<unknown>;
}>;
