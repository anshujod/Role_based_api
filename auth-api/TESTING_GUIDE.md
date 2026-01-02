# specific testing instructions

## First Step: Start the Server
Before you do anything, acts make sure your backend is running.
1. Open your terminal.
2. Go to your project folder: `cd auth-api`
3. Tvpe `npm start` and hit Enter.
4. You should see: `Server running on port 5001`. Keep this window open!

---

## Method 1: The "Hacker" Way (Using Terminal)
We will use a tool called `curl` to talk to your server. It's like a web browser but for text.

### 1. Register a New User
Copy this whole block, paste it into a **new** terminal window, and hit Enter:
```bash
curl -X POST http://localhost:5001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Super Kid","email":"kid@test.com","password":"secretpassword"}' \
  -c cookies.txt -v
```
**What to look for:**
- You should see `< HTTP/1.1 201 Created`.
- This means "Success! User created."
- It also saved a secret "cookie" key in a file called `cookies.txt`.

### 2. Check "Who Am I?" (Profile)
Now let's see if the server knows who we are using that cookie.
Copy and paste this:
```bash
curl http://localhost:5001/api/auth/me \
  -b cookies.txt -v
```
**What to look for:**
- You should see `{"success":true,"user":{... "name":"Super Kid" ...}}`.
- This means "I know you! You are Super Kid."

### 3. Log Out
When you are done, log out.
```bash
curl http://localhost:5001/api/auth/logout \
  -b cookies.txt -v
```
**What to look for:**
- You should see `User logged out successfully`.

---

## Method 2: The "Visual" Way (Using Postman)
Postman is an app with buttons that makes this easier to see.

### Setup
1. Download and Open **Postman**.
2. Create a new **Collection** (Folder) and name it "My Auth Project".

### 1. Create the Register Request (Sign Up)
1. Click **+** (New Request).
2. Change the method from **GET** to **POST** (use the dropdown menu).
3. In the URL box, type: `http://localhost:5001/api/auth/register`
4. Click the **Body** tab below the URL.
5. Select **raw** and then choose **JSON** from the dropdown list.
6. Paste this into the big box:
   ```json
   {
     "name": "Postman User",
     "email": "postman@test.com",
     "password": "password123"
   }
   ```
7. Click the big blue **Send** button.
8. **Success?** You should see `201 Created` at the bottom and your user info. Postman automatically catches the "cookie" for you!

### 2. Create the "Get Profile" Request (Check Login)
1. Click **+** again to create a new tab.
2. Keep it as **GET**.
3. In the URL box, type: `http://localhost:5001/api/auth/me`
4. Click **Send**.
5. **Success?** Because you just registered, Postman remembers you. You should see your user details at the bottom!

### 3. Create the Login Request (If you come back later)
1. Click **+** (New Request).
2. Change **GET** to **POST**.
3. URL: `http://localhost:5001/api/auth/login`
4. Go to **Body** -> **raw** -> **JSON**.
5. Paste this:
   ```json
   {
     "email": "postman@test.com",
     "password": "password123"
   }
   ```
6. Click **Send**.
7. **Success?** You verify your email/password are correct, and Postman saves the login cookie again.

---

### Troubleshooting
- **Error: Connection Refused?** Check if your first terminal window is still running `npm start`.
- **403 Forbidden?** You might not be logged in. Try registering or logging in first.
