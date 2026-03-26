import { apiConfig } from "./api-config.js";

export async function scheduleNew({ id, name, namePet, phone, description, when }) {
  try {
    await fetch(`${apiConfig.baseURL}/schedules`, {
      method: "POST",
      headers: {
      "Content-type": "application/json"
    },
      body: JSON.stringify({ id, name, namePet, phone, description, when})
    })


  } catch (error) {
    console.log(error)
    alert("Não foi possível agendar, tente novamente mais tarde.")
  }
}