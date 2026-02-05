import api from "./api";

const BUSES_URL = "/buses";

export const getBuses = async () => {
  try {
    const response = await api.get(BUSES_URL);
    return response.data;
  } catch (error) {
    console.error("Error fetching buses:", error);
    return [];
  }
};

export const addBus = async (bus) => {
  try {
    const response = await api.post(BUSES_URL, bus);
    return response.data;
  } catch (error) {
    console.error("Error adding bus:", error.response || error.message);
  }
};

export const updateBus = async (id, bus) => {
  try {
    const response = await api.put(`${BUSES_URL}/${id}`, bus);
    return response.data;
  } catch (error) {
    console.error("Error updating bus:", error.response || error.message);
  }
};

export const deleteBus = async (id) => {
  try {
    await api.delete(`${BUSES_URL}/${id}`);
  } catch (error) {
    console.error("Error deleting bus:", error.response || error.message);
  }
};
