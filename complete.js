// Bridge Mongoose queries and promises to the routes' error-first handlers.
module.exports = function complete(operation, callback) {
  return Promise.resolve(operation).then(
    result => callback(null, result),
    error => callback(error)
  );
};
