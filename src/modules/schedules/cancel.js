import { scheduleCancel } from "../../services/schedule-cancel";
import { schedulesDay } from "./load.js";

const periods = document.querySelectorAll(".period")

periods.forEach((period) => {
  period.addEventListener("click", async (event) => {
    if (event.target.classList.contains("cancel")) {
      const item = event.target.closest("li")

      const {id} = item.dataset

      if (id) {
        console.log("ID capturado:", id)

        await scheduleCancel({ id })

        schedulesDay()
      }
    }
  })
})