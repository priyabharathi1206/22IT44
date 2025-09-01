// logger.js

const URL = "https://your-test-server.com/logs"; // replace with the API endpoint they gave you

async function Log(stack, level, pkg, message) {
  const payload = { stack, level, package: pkg, message };

  try {
    const res = await fetch(URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    console.log("Log sent:", data);
  } catch (err) {
    console.error("Failed to send log:", err.message);
  }
}

export { Log };
