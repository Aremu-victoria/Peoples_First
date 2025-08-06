const mongoose = require('mongoose');
const memberSchema = require('../schemas/UsersSchemas');

const Member = mongoose.model('Member', memberSchema);
module.exports = Member;