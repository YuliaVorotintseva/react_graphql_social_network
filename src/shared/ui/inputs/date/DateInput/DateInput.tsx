import { type FC, useState, useRef, useEffect } from "react";
import { format } from "date-fns";
import { ru } from "date-fns/locale";
import { DayPicker } from "react-day-picker";
import { type InputProps } from "../../InputProps";
import commonStyles from "../../Input.module.scss";
import dateStyles from "./DateInput.module.scss";
import "react-day-picker/style.css";

export const DateInput: FC<InputProps> = ({
  placeholder,
  description,
  value,
  ...field
}) => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    value ? new Date(value.toString()) : undefined,
  );
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const calendarRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        calendarRef.current &&
        !calendarRef.current.contains(event.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(event.target as Node)
      ) {
        setIsCalendarOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleInputClick = () => {
    setIsCalendarOpen(!isCalendarOpen);
  };

  const formatDisplayDate = (date: Date | undefined): string => {
    if (!date) {
      return "";
    }
    return format(date, "dd.MM.yyyy", { locale: ru });
  };

  return (
    <label className={commonStyles.form__label}>
      {description}
      <div className={dateStyles.dateInputContainer}>
        <input
          {...field}
          ref={inputRef}
          type="text"
          value={formatDisplayDate(selectedDate)}
          placeholder={placeholder}
          onClick={handleInputClick}
          className={`${commonStyles.input} ${dateStyles.dateInput}`}
          readOnly
        />
        {isCalendarOpen && (
          <DayPicker
            animate
            mode="single"
            selected={selectedDate}
            onSelect={setSelectedDate}
            captionLayout="dropdown-years"
            navLayout="after"
            showOutsideDays={true}
            modifiersClassNames={{
              selected: dateStyles.selected,
              today: dateStyles.today,
              outside: dateStyles.dayOutside,
              disabled: dateStyles.dayDisabled,
            }}
          />
        )}
      </div>
    </label>
  );
};
