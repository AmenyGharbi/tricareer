import React from 'react';
import Select from 'react-select';

interface Select2CostumPropos {
  onChange: (data: any) => void;
  options?: any[];
  value?: any;
  className?: string;
  name: string;
}

const Select2Costum = ({ onChange, className, options, value }: Select2CostumPropos) => {
  const defaulValue = (options: any, value: any) => {
    return options ? options.find((option: any) => option.value === value) : '';
  };
  return (
    <div className={className}>
      <Select id="name" value={defaulValue(options, value)} onChange={(value: any) => onChange(value)} options={options} />
    </div>
  );
};

export default Select2Costum;
