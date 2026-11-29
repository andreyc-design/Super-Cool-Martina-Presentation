export const kissCodeExamples = {
    bad: `// Надмірно ускладнений підхід 
function getActiveUserEmails(users: { email: string; isActive: boolean }[]): string[] {
  const result: string[] = [];

  for (let i = 0; i < users.length; i++) {
    const currentUser = users[i];
    if (currentUser !== undefined && currentUser !== null) {
      if (currentUser.isActive === true) {
        result.push(currentUser.email);
      }
    }
  }

  return result;
}`,

    good: `// Просте та зрозуміле рішення за принципом KISS
function getActiveUserEmails(users: { email: string; isActive: boolean }[]): string[] {
  return users
    .filter((user) => user.isActive)
    .map((user) => user.email);
}`,
};