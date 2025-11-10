import { useState } from "react";
import { Button } from "@/components/ui/button";

type TripDurationUIProps = {
  onSelectedOption: (v: string) => void;
};

export default function TripDurationUI({ onSelectedOption }: TripDurationUIProps) {
  const [days, setDays] = useState(3);

  const decrease = () => {
    if (days > 1) setDays(days - 1);
  };

  const increase = () => {
    setDays(days + 1);
  };

  const handleConfirm = () => {
    onSelectedOption(days.toString());
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-3">
        <Button onClick={decrease}>-</Button>
        <span className="text-xl font-semibold">{days} ngày</span>
        <Button onClick={increase}>+</Button>
      </div>
      <Button onClick={handleConfirm}>Xác nhận</Button>
    </div>
  );
}
