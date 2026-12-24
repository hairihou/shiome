export type Unstyled<Attributes> = Omit<Attributes, 'class' | 'style'> & {
  class?: never;
  style?: never;
};
