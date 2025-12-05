const findMissingStudent = (yesterday, today) => {
  for (let i = 0; i < yesterday.length; i++) {
    if (today.indexOf(yesterday[i]) === -1) {
      return yesterday[i];
    }
  }
  return "";
};
