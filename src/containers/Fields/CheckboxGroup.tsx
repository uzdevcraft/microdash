import { Checkbox as MantineCheckbox, type CheckboxGroupProps } from '@mantine/core';
import { useController, useFormContext, type FieldValues } from 'react-hook-form';

type FixedCheckboxGroupProps = Omit<CheckboxGroupProps, 'value' | 'onChange' | 'error' | 'name' | 'defaultValue'> & {
  defaultValue?: string[] | null;
};

interface IProps<T extends FieldValues> extends FixedCheckboxGroupProps {
  name: string;
  rules?: any;
}

export function CheckboxGroup<T extends FieldValues>({ name, rules, defaultValue = [], children, ...rest }: IProps<T>) {
  const { control } = useFormContext<T>();

  const {
    field: { value, onChange, ...field },
    fieldState: { error }
  } = useController<T, any>({
    name,
    control,
    rules,

    defaultValue: defaultValue as any
  });

  return (
    <MantineCheckbox.Group
      {...rest}
      {...field}
      value={(value ?? []) as string[]}
      onChange={onChange}
      error={error?.message}
    >
      {children}
    </MantineCheckbox.Group>
  );
}

export default CheckboxGroup;
