import { render, screen } from '@testing-library/react';
import { SimpleCard } from '.';

describe('SimpleCard Component', () => {
  const defaultProps = {
    title: 'Card Title',
    value: '42',
    bgColor: '#f0f0f0',
    color: '#333',
  };

  it('should render without errors', () => {
    render(<SimpleCard {...defaultProps} />);

    expect(screen.getByText(defaultProps.title)).toBeInTheDocument();
    expect(screen.getByText(defaultProps.value)).toBeInTheDocument();
  });

  it('should apply the correct styles', () => {
    const { container } = render(<SimpleCard {...defaultProps} />);

    expect(container.firstChild).toHaveStyle(`background-color: ${defaultProps.bgColor}`);
    expect(screen.getByText(defaultProps.title)).toHaveStyle(`color: ${defaultProps.color}`);
    expect(screen.getByText(defaultProps.value)).toHaveStyle(`color: ${defaultProps.color}`);
  });
});
