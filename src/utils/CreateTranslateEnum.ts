import resources from '@/locales/locales';

type DeepKeys<T, Prefix extends string = ''> = T extends object
  ? {
      [K in keyof T]: K extends string
        ? `${Prefix}${K}` | DeepKeys<T[K], `${Prefix}${K}.`>
        : never;
    }[keyof T]
  : never;

type ResourceStructure = typeof resources.en;
export type TranslationPath = DeepKeys<ResourceStructure>;

export function createTranslationKey<K extends TranslationPath>(key: K): K {
  return key;
}

export function createTranslationEnum<
  T extends Record<string, TranslationPath>,
>(obj: T): T {
  return obj;
}
