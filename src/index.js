const gettimestamp = () => {
  return Date.now();
};

const getlongtime = (locale = 'es') => {
  const options = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    timeZoneName: 'short',
  };
  return new Date().toLocaleDateString(locale, options);
};

module.exports = { gettimestamp, getlongtime };