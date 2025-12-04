const uniqueNames = (names) => {
  const seen = [];
  const result = [];

  for (let i = 0; i < names.length; i++) {
    const lower = names[i].toLowerCase();

    if (seen.indexOf(lower) === -1) {
      seen.push(lower);
      result.push(names[i]);
    }
  }

  return result;
};
