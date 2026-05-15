import { useFormContext } from 'react-hook-form';

const mockUseFormContext = useFormContext as jest.Mock;

export function resetFormMocks(): void {
  const mock = mockUseFormContext();

  if (mock) {
    mock.trigger?.mockClear();
    mock.getValues?.mockClear();
    mock.getValues?.mockReturnValue({});
    mock.setValue?.mockClear();
  }
}

export function setMockFormValues(values: Record<string, any>): void {
  const mock = mockUseFormContext();

  if (mock && mock.getValues) {
    mock.getValues.mockReturnValue(values);
  }
}
