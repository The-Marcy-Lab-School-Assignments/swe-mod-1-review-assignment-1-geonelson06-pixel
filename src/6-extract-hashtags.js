const extractHashtags = (post) => {
  const words = post.split(" ");
  const result = [];

  for (let i = 0; i < words.length; i++) {
    if (words[i][0] === "#") {
      result.push(words[i]);
    }
  }

  return result;
};
