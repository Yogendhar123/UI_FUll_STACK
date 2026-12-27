/**
 * Returns the completed tenure from the TCS joining date.
 * Uses local date parts to avoid UTC parsing/time-zone off-by-one issues.
 */
export const getExperienceYears = (): string => {
  const joinDate = new Date(2022, 1, 17); // 17 February 2022
  const now = new Date();

  let years = now.getFullYear() - joinDate.getFullYear();
  let months = now.getMonth() - joinDate.getMonth();

  // Count only fully completed months.
  if (now.getDate() < joinDate.getDate()) {
    months -= 1;
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  return `${years} years ${months} months`;
};
