import { describe, it, expect } from 'vitest';
import {parseCount} from './utils';

describe('parseCount', () => {
    it('만 단위를 숫자로 바꾼다', () => {
      expect(parseCount('14.1만')).toBe(141000);
    });
  
    it('천·억 단위를 숫자로 바꾼다', () => {
      expect(parseCount('1.2천')).toBe(1200);
      expect(parseCount('3억')).toBe(300000000);
    });
  
    it('쉼표와 띄어쓰기를 무시한다', () => {
      expect(parseCount('141,000')).toBe(141000);
      expect(parseCount(' 14.1 만 ')).toBe(141000);
    });
  
    it('빈 값은 0으로 바꾼다', () => {
      expect(parseCount('')).toBe(0);
    });
  
    it('숫자로 바꿀 수 없으면 NaN을 돌려준다', () => {
      expect(parseCount('abc')).toBeNaN();
    });
  });