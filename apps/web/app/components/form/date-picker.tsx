import DatePicker from 'react-datepicker';
import { Controller, useFormContext } from 'react-hook-form';

import { cn, FormInputProps } from '@/app/utils';

import { DateIcon } from '../icons/date-icon';

interface CustomFormDateProps extends FormInputProps {
  minDate?: Date;
  maxDate?: Date;
  format?: string;
  showYear?: boolean;
}

export function CustomFormDate({
  name,
  label,
  className,
  format,
  showYear,
  disabled,
  minDate,
  maxDate,
  placeholder,
}: CustomFormDateProps) {
  const form = useFormContext();

  return (
    <div className={cn('flex flex-col gap-1', className)}>
      {label && <label className="text-black text-sm">{label}</label>}
      <div className="flex flex-col gap-1 relative">
        <Controller
          control={form.control}
          name={name}
          render={({ field: { onChange, onBlur, value, ref } }) => (
            <DatePicker
              onChange={onChange}
              onBlur={onBlur}
              selected={value}
              ref={ref}
              dateFormat={format ?? 'dd/MM/yyyy'}
              showMonthYearPicker={showYear}
              showYearPicker={showYear}
              showIcon
              icon={<DateIcon />}
              toggleCalendarOnIconClick
              disabled={disabled}
              minDate={minDate}
              maxDate={maxDate}
              peekNextMonth
              showMonthDropdown
              showYearDropdown
              placeholderText={placeholder ?? 'Select Date'}
              dropdownMode="select"
              className="border border-grey rounded-xl disabled:bg-grey disabled:cursor-not-allowed test-base focus:border-button text-black outline-0 w-full bg-transparent"
            />
          )}
        />

        {form.formState.errors[name] && (
          <p className="text-xs text-red-600 font-medium">
            {form.formState.errors[name]?.message as string}
          </p>
        )}
      </div>
    </div>
  );
}
