import { describe, expect, it } from 'vitest';
import { createTranslationKey, createTranslationEnum } from '../CreateTranslateEnum';

describe('Translation Utils', () => {
  describe('createTranslationKey', () => {
    it('deve retornar a mesma string de chave que foi passada como argumento', () => {
      const inputKey = 'common.header.project';

      const result = createTranslationKey(inputKey);

      expect(result).toBe(inputKey);
    });
  });

  describe('createTranslationEnum', () => {
    it('deve retornar o mesmo objeto que foi passado como argumento', () => {
      enum inputEnum {
        CONFIRM_BUTTON = 'common.buttons.confirm',
        DENY_BUTTON = 'common.buttons.deny',
      };

      const result = createTranslationEnum(inputEnum);

      expect(result).toEqual(inputEnum);
      expect(result.CONFIRM_BUTTON).toBe('common.buttons.confirm');
    });
  });
});
