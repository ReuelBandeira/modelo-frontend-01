// __mocks__/react-hook-form.ts

// Mocks básicos
const mockTrigger = jest.fn();
const mockGetValues = jest.fn().mockReturnValue({});
const mockSetValue = jest.fn();

// Funções auxiliares
function mockReset() {
  mockTrigger.mockClear();
  mockGetValues.mockClear().mockReturnValue({});
  mockSetValue.mockClear();
}

function mockSetFormValues(values: Record<string, any>) {
  mockGetValues.mockReturnValue(values);
}

// Mocks exportados
module.exports = {
  useFormContext: jest.fn().mockReturnValue({
    trigger: mockTrigger,
    getValues: mockGetValues,
    setValue: mockSetValue,
    control: {},
    formState: { errors: {} },
    watch: jest.fn(),
    handleSubmit: jest.fn(),
    reset: jest.fn(),
    register: jest.fn(),
  }),
  useForm: jest.fn().mockReturnValue({
    control: {},
    handleSubmit: jest.fn(),
    register: jest.fn(),
    formState: { errors: {} },
    watch: jest.fn(),
    setValue: mockSetValue,
    getValues: mockGetValues,
    trigger: mockTrigger,
    reset: jest.fn(),
  }),
  // Funções auxiliares
  mockReset,
  mockSetFormValues,
};
