'use client';

import { Checkbox, Radio } from '@/components/atoms';

export interface GroupOption {
  value: string;
  label: string;
}

export interface CheckboxGroupProps {
  /** 그룹 상단 제목 */
  title?: string;
  options: GroupOption[];
  values: string[];
  onChange?: (values: string[]) => void;
  className?: string;
}

export function CheckboxGroup({ title, options, values, onChange, className = '' }: CheckboxGroupProps) {
  function toggle(value: string) {
    onChange?.(values.includes(value) ? values.filter((v) => v !== value) : [...values, value]);
  }

  return (
    <fieldset className={`flex flex-col gap-5xs ${className}`}>
      {title && <legend className='mb-5xs text-label4-semibold text-label-strong'>{title}</legend>}
      {options.map((option) => (
        <Checkbox key={option.value} label={option.label} checked={values.includes(option.value)} onChange={() => toggle(option.value)} />
      ))}
    </fieldset>
  );
}

export interface RadioGroupProps {
  /** 그룹 상단 제목 */
  title?: string;
  /** 라디오 input의 name (그룹핑용) */
  name: string;
  options: GroupOption[];
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
}

export function RadioGroup({ title, name, options, value, onChange, className = '' }: RadioGroupProps) {
  return (
    <fieldset className={`flex flex-col gap-5xs ${className}`}>
      {title && <legend className='mb-5xs text-label4-semibold text-label-strong'>{title}</legend>}
      {options.map((option) => (
        <Radio key={option.value} name={name} label={option.label} checked={value === option.value} onChange={() => onChange?.(option.value)} />
      ))}
    </fieldset>
  );
}
