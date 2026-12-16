import axios from "axios";

export const MenuList = async () => {
  try {
    const response = await axios.get("http://localhost:5277/pizza/getPizzas");
    return response.data;
  } catch (error) {
    console.error("Error fetching menu:", error);
    return [];
  }
};