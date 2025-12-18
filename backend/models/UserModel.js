const mongoose = require('mongoose'); // Erase if already required

// Declare the Schema of the Mongo model
var userSchema = new mongoose.Schema({
    name: {
        type: String,



    },
    mobile: {
        type: Number,


    },
    address: {
        type: String,



    },
    email: {
        type: String,


    },
    password: {
        type: String,

    },
    role: {
        type: String,
        required: true,
        default: 'user' // Default value for the role property

    },
    cart: {
        type: Array,
        default: []
    },
    wishlist: {
        type: Array,
        default: []
    }

});

//Export the model
const UserModel = mongoose.model('userdetails', userSchema);

module.exports = UserModel