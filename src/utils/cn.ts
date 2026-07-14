import { ClassNameValue, twMerge } from 'tailwind-merge';

const cn = (...args: ClassNameValue[]) => {
  return twMerge(...args);
};

export { cn };
