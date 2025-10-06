// Select DOM elements
const btnWithHeader = document.getElementById("with-header");
const btnWithoutHeader = document.getElementById("without-header");
const output = document.getElementById("output");

function setMessage(message) {
  output.textContent = message;
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Fetch users function
async function fetchUsers(includeHeader) {
  console.log("Fetching users...");
  setMessage("Loading...");

  try {
    // Prepare options for fetch
    const options = {
      method: "GET",
      headers: includeHeader
        ? { "x-api-key": "reqres-free-v1" } // include header only if requested
        : {},
    };

    // Fetch from API
    const response = await fetch(
      "https://reqres.in/api/users?delay=1",
      options
    );

    // Handle possible bad responses (like 401, 403, 500)
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    // Parse JSON
    const data = await response.json();

    // Validate data structure
    if (!data.data || data.data.length === 0) {
      throw new Error("No users found");
    }

    // Simulate extra delay (1 second)
    await delay(1000);

    // Map first_name + last_name into full names
    const fullNames = data.data.map(
      (user) => `${user.first_name} ${user.last_name}`
    );

    // Clear output
    output.textContent = "";

    // Display each name (one per line)
    fullNames.forEach((name) => {
      const p = document.createElement("p");
      p.textContent = name;
      output.appendChild(p);
    });

    console.log(data);
    console.log("Done.");
  } catch (error) {
    console.error("Error:", error.message);
    setMessage("No users");
  }
}

// Add event listeners to buttons
btnWithHeader.addEventListener("click", () => fetchUsers(true));
btnWithoutHeader.addEventListener("click", () => fetchUsers(false));
