import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { Badge } from './index';
import { SelectPostEnum } from '@/features/AvNav/enums/steps';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

describe('Badge Component', () => {
  it.each([
    { type: 'draft' as const, expectedText: SelectPostEnum.BadgeDraft },
    { type: 'amplitude' as const, expectedText: SelectPostEnum.BadgeAmplitude },
    { type: 'bottleneck' as const, expectedText: SelectPostEnum.BadgeBottleneck },
  ])('deve renderizar o texto correto para o tipo "$type"', ({ type, expectedText }) => {
    const mockBgColor = 'rgb(255, 0, 0)';
    const mockTextColor = 'rgb(255, 255, 255)';

    render(<Badge bg={mockBgColor} textColor={mockTextColor} type={type} />);

    const badgeElement = screen.getByText(expectedText);
    expect(badgeElement).toBeInTheDocument();

    expect(badgeElement).toHaveStyle({
      background: mockBgColor,
      color: mockTextColor,
    });
  });
});
