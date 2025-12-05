const maskEmail = (email) => {
  const trimmed = email.trim();
  const atIndex = trimmed.indexOf("@");

  const before = trimmed.slice(0, atIndex);
  const after = trimmed.slice(atIndex + 1);

  if (before.length <= 2) {
    return trimmed;
  }

  const firstChar = before[0];
  return firstChar + "***@" + after;
};
