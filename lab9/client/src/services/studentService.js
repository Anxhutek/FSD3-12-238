const URL = "/api/students";

const request = async (url, method = "GET", body) => {
  let res;
  try {
    res = await fetch(url, {
      method,
      headers: body && { "Content-Type": "application/json" },
      body: body && JSON.stringify(body),
    });
  } catch {
    throw new Error("Server is not reachable. Check your internet and try again.");
  }

  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    const error = new Error(json.msg || "Server is not responding. Try again in a minute.");
    error.fields = json.errors || {}; // message for each wrong field
    throw error;
  }
  return json.data;
};

export const getStudents = () => request(URL);
export const addStudent = (student) => request(URL, "POST", student);
export const updateStudent = (id, student) => request(`${URL}/${id}`, "PUT", student);
export const deleteStudent = (id) => request(`${URL}/${id}`, "DELETE");
