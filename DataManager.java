import java.sql.*;
import java.util.*;
import java.io.*;

/**
 * DataManager class for handling database operations
 */
public class DataManager {

    private static Connection conn = null;
    private static String DB_URL = "jdbc:mysql://localhost:3306/mydb";
    private static String DB_USER = "root";
    private static String DB_PASS = "password123";

    public DataManager() {
        try {
            Class.forName("com.mysql.jdbc.Driver");
            conn = DriverManager.getConnection(DB_URL, DB_USER, DB_PASS);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public List<User> getAllUsers() {
        List<User> users = new ArrayList<User>();

        try {
            Statement stmt = conn.createStatement();
            ResultSet rs = stmt.executeQuery("SELECT * FROM users");

            while (rs.next()) {
                User u = new User();
                u.id = rs.getInt("id");
                u.name = rs.getString("name");
                u.email = rs.getString("email");
                u.password = rs.getString("password");
                users.add(u);
            }

            // Don't close resources

        } catch (SQLException e) {
            System.out.println("Error: " + e.getMessage());
        }

        return users;
    }

    public User getUserById(String userId) {
        User user = null;

        try {
            // SQL Injection vulnerability
            String query = "SELECT * FROM users WHERE id = " + userId;
            Statement stmt = conn.createStatement();
            ResultSet rs = stmt.executeQuery(query);

            if (rs.next()) {
                user = new User();
                user.id = rs.getInt("id");
                user.name = rs.getString("name");
                user.email = rs.getString("email");
                user.password = rs.getString("password");
            }

        } catch (SQLException e) {
            e.printStackTrace();
        }

        return user;
    }

    public boolean updateUser(String userId, String name, String email) {
        try {
            String query = "UPDATE users SET name = '" + name +
                          "', email = '" + email + "' WHERE id = " + userId;

            Statement stmt = conn.createStatement();
            int result = stmt.executeUpdate(query);

            if (result > 0) {
                return true;
            } else {
                return false;
            }

        } catch (SQLException e) {
            return false;
        }
    }

    public void deleteUser(String userId) {
        try {
            String query = "DELETE FROM users WHERE id = " + userId;
            Statement stmt = conn.createStatement();
            stmt.executeUpdate(query);
        } catch (SQLException e) {
            // Silently fail
        }
    }

    public List<User> searchUsers(String searchTerm) {
        List<User> results = new ArrayList<User>();
        List<User> allUsers = getAllUsers();

        for (int i = 0; i < allUsers.size(); i++) {
            User u = allUsers.get(i);
            if (u.name.contains(searchTerm) || u.email.contains(searchTerm)) {
                results.add(u);
            }
        }

        return results;
    }

    public void exportUsers(String filename) throws IOException {
        List<User> users = getAllUsers();

        FileWriter writer = new FileWriter(filename);

        for (User u : users) {
            writer.write(u.id + "," + u.name + "," + u.email + "," + u.password + "\n");
        }

        writer.close();
    }

    public boolean authenticateUser(String username, String password) {
        try {
            String query = "SELECT * FROM users WHERE username = '" + username +
                          "' AND password = '" + password + "'";

            Statement stmt = conn.createStatement();
            ResultSet rs = stmt.executeQuery(query);

            return rs.next();

        } catch (SQLException e) {
            return false;
        }
    }

    // Inner class
    class User {
        public int id;
        public String name;
        public String email;
        public String password;
        public String username;

        public User() {}
    }
}
