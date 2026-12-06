const API_URL = "http://localhost:3001/students";

async function sendRequest(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error("Request failed with status " + response.status);
  }
  if (response.status === 204) return null;
  return response.json();
}

export function getStudents() {
  return sendRequest(API_URL);
}

export function createStudent(student) {
  return sendRequest(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student)
  });
}

export function updateStudent(id, student) {
  return sendRequest(API_URL + "/" + encodeURIComponent(id), {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student)
  });
}

export function removeStudent(id) {
  return sendRequest(API_URL + "/" + encodeURIComponent(id), { method: "DELETE" });
}
