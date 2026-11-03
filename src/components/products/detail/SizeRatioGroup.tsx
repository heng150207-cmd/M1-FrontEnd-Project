
import { RadioGroup } from "@base-ui/react";
import { SizeOption } from "./SizeOption";
import { RadioGroupProps, StockInfo } from "./product-detail";

export const SizeRadioGroup = ({ options, field }: RadioGroupProps & {
  options?: { stockInfo: StockInfo; id: string; label: string; value: string }[];
  field: { value: unknown; onChange: (value: string) => void };
}) => {
  if (!options) return;

  return (
    <RadioGroup
      {...field}
      value={`${field.value}`}
      onValueChange={(value) => {
        if (value != field.value && value) {
          field.onChange(value);
        }
      }}
      className="flex flex-wrap gap-3"
    >
      {options &&
        options.map((item: { stockInfo: StockInfo; id: string; label: string; value: string; }, index: any) => (
          <SizeOption
            key={`product-detail-1-size-input-${index}`}
            stockInfo={item.stockInfo}
            id={item.id}
            label={item.label}
            value={item.value}
          />
        ))}
    </RadioGroup>
  );
};
