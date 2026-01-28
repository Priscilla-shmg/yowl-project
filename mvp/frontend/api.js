//TOKEN HANDDLER
function getToken() {
  return localStorage.getItem("token");
}

function saveToken(token) {
  localStorage.setItem("token", token);
}

function removeToken() {
  localStorage.removeItem("token");
}

//REGISTER
async function register(firstname, name, email, password) {
  try {
    const url = "http://localhost:5000/auth/register";
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ firstname, name, email, password }),
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Registration failed");
    }
    return data;
  } catch (error) {
    console.error("Register error:", error);
    throw error;
  }
}

//LOGIN

async function login(email, password) {
  try {
    const url = "http://localhost:5000/auth/login";
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Login failed");
    }
    if (data.token) {
      saveToken(data.token);
    }
    return data;
  } catch (error) {
    console.error("Login error:", error);
    throw error;
  }
}

//LOGOUT
function logout() {
  removeToken();
  window.location.href = "index.html";
}
//UPDATE PASSWORD

async function updatePassword(email) {
  try {
    const url = `http://localhost:5000/users/${email}`;

    const response = await fetch(url, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Operation failed");
    }
    return data.todo;
  } catch (error) {
    console.error("Update password user error:", error);
    throw error;
  }
}
//GET USER PROFILE
async function getUserProfile() {
  try {
    const token = getToken();
    if (!token) throw new Error("No token found. Please login.");

    const userId = decodeJWT(token).user_id;
    const url = `http://localhost:5000/users/${userId}`;

    const response = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Failed to get user ");
    }
    return data.user;
  } catch (error) {
    console.error("Get user profile error:", error);
    throw error;
  }
}

function decodeJWT(token) {
  return JSON.parse(atob(token.split(".")[1]));
}

//TEST USER CONNECTED

function isLogin() {
  return Boolean(getToken());
}
