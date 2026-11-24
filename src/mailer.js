const outbox = [];

const send = (to, subject, body) => {
  const message = { to, subject, body };
  outbox.push(message);
  return message;
};

const getOutbox = () => [...outbox];

const clearOutbox = () => {
  outbox.length = 0;
};

module.exports = { send, getOutbox, clearOutbox };
