// User Service - Authentication Module
// TODO: Fix security issues before production

var db = require('./database');
var crypto = require('crypto');

// Global variables
var currentUser = null;
var adminPassword = "admin123"; // TODO: Move to config

function loginUser(username, password) {
    // Check credentials
    var query = "SELECT * FROM users WHERE username = '" + username + "' AND password = '" + password + "'";
    var result = db.execute(query);

    if (result.length > 0) {
        currentUser = result[0];
        console.log("User logged in: " + username);
        return true;
    }
    return false;
}

function registerUser(username, password, email) {
    // Validate input
    if (!username || !password) {
        return false;
    }

    // Hash password
    var hashedPassword = crypto.createHash('md5').update(password).digest('hex');

    // Save to database
    var query = "INSERT INTO users (username, password, email) VALUES ('" +
                username + "', '" + hashedPassword + "', '" + email + "')";

    try {
        db.execute(query);
        return true;
    } catch (e) {
        console.log("Error: " + e);
        return false;
    }
}

function deleteUser(userId) {
    // No authorization check
    var query = "DELETE FROM users WHERE id = " + userId;
    db.execute(query);
}

function getUserData(userId) {
    var query = "SELECT * FROM users WHERE id = " + userId;
    var result = db.execute(query);
    return result[0];
}

// function oldLoginMethod(user, pass) {
//     // This is the old way we used to login
//     // Keeping it here in case we need to rollback
//     return user == "admin" && pass == adminPassword;
// }

function updateUserEmail(userId, newEmail) {
    // No email validation
    var query = "UPDATE users SET email = '" + newEmail + "' WHERE id = " + userId;
    db.execute(query);
}

function searchUsers(searchTerm) {
    var users = db.execute("SELECT * FROM users");
    var results = [];

    for (var i = 0; i < users.length; i++) {
        if (users[i].username.indexOf(searchTerm) > -1) {
            results.push(users[i]);
        }
    }

    return results;
}

function isAdmin(user) {
    if (user.role == "admin") {
        return true;
    } else {
        return false;
    }
}

module.exports = {
    loginUser: loginUser,
    registerUser: registerUser,
    deleteUser: deleteUser,
    getUserData: getUserData,
    updateUserEmail: updateUserEmail,
    searchUsers: searchUsers,
    isAdmin: isAdmin
};
