const MS_PER_DAY = 1000 * 60 * 60 * 24;

function parseLocalDate(dateString: string) {
  const [year, month, day] = dateString.split("-").map(Number);

  return new Date(year, month - 1, day);
}

export function isOverdue(dueDate: string) {
  const today = new Date();
  const due = parseLocalDate(dueDate);

  today.setHours(0, 0, 0, 0);
  due.setHours(0, 0, 0, 0);

  return due < today;
}

export function isDueSoon(dueDate: string) {
  const today = new Date();
  const due = parseLocalDate(dueDate);

  today.setHours(0, 0, 0, 0);
  due.setHours(0, 0, 0, 0);

  const diffInDays = Math.ceil((due.getTime() - today.getTime()) / MS_PER_DAY);

  return diffInDays >= 0 && diffInDays <= 2;
}