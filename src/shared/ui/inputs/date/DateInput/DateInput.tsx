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
        <div className={dateStyles.calendarWrapper}>
          <DayPicker
            mode="single"
            selected={selectedDate}
            onSelect={(value) => {
              setSelectedDate(value);
              field.onChange(value as any); // eslint-disable-line @typescript-eslint/no-explicit-any
            }}
            captionLayout="dropdown-years"
            navLayout="around"
            showOutsideDays={true}
            classNames={{
              nav: dateStyles.nav,
              nav_button: dateStyles.navButton,
              nav_button_previous: dateStyles.navPrev,
              nav_button_next: dateStyles.navNext,
              caption: dateStyles.caption,
              caption_label: dateStyles.captionLabel,
            }}
            modifiersClassNames={{
              selected: dateStyles.selected,
              today: dateStyles.today,
              outside: dateStyles.outside,
              disabled: dateStyles.disabled,
            }}
          />
        </div>
      )}
    </label>
  );
};
