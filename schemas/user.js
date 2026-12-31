const complete = require('../complete');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

var userSchema = new mongoose.Schema({
    username:       {type: String, required: true, unique: true},
    email:          {type: String, required: true, unique: true},
    password:       {type: String, required: true},
    hometown:       {type: String},
    pixels:         {type: Number, required: true},
    last_pixel_at:  {type: Number},
    boards:         [String]
});

// authentication
userSchema.statics.authenticate = function(username, password, callback) {
    complete(User.findOne({username : username}).exec(), function(err, user) {
            // checking for user
            if (err) {
                return callback(err);
            } else if (!user) {
                var err = new Error('No such user');
                err.status = 401;
                return callback(err);
            }

            bcrypt.compare(password, user.password, function(err, result) {
                if (result === true) {
                    // user exists, return no error and user
                    return callback(null, user);
                } else {
                    return callback();
                }
            });
        });
}

// hash passwords with bcrypt
userSchema.pre('save', async function() {
    if (this.isModified('password')) this.password = await bcrypt.hash(this.password, 10);
});

var User = mongoose.model('User', userSchema);

module.exports = User;
