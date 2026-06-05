
export function validateDueDate(rawDate: string): 
  { valid: true; date: Date } | { valid: false; error: string } {

  const dueDate = new Date(rawDate);

  if (isNaN(dueDate.getTime())) {
    return { valid: false, error: "Invalid due date" };
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  dueDate.setHours(0, 0, 0, 0);

  if (dueDate < today) {
    return { valid: false, error: "Due date cannot be in the past" };
  }

  return { valid: true, date: dueDate };
}