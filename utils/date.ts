import { format, parseISO, startOfMonth, endOfMonth, isWithinInterval, subMonths } from 'date-fns';

export const formatDate = (dateString: string, formatStr: string = 'MMM dd, yyyy'): string => {
  try {
    return format(parseISO(dateString), formatStr);
  } catch (error) {
    return dateString;
  }
};

export const formatDateForInput = (date: Date): string => {
  return format(date, 'yyyy-MM-dd');
};

export const getCurrentMonthRange = () => {
  const now = new Date();
  return {
    start: formatDateForInput(startOfMonth(now)),
    end: formatDateForInput(endOfMonth(now)),
  };
};

export const isDateInRange = (
  dateString: string,
  startDate: string,
  endDate: string
): boolean => {
  try {
    const date = parseISO(dateString);
    const start = parseISO(startDate);
    const end = parseISO(endDate);

    return isWithinInterval(date, { start, end });
  } catch (error) {
    return false;
  }
};

export const getLastMonthRange = () => {
  const now = new Date();
  const lastMonth = subMonths(now, 1);
  return {
    start: formatDateForInput(startOfMonth(lastMonth)),
    end: formatDateForInput(endOfMonth(lastMonth)),
  };
};
