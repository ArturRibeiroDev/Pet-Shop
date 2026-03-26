import dayjs from "dayjs"

// Fazer aparecer o modal
const newSchedule = document.querySelector(".new-schedule")
const modal = document.querySelector(".modal")
const overlay = document.querySelector(".modal-overlay")

newSchedule.addEventListener("click", () => {
  modal.classList.remove("hidden")
})

overlay.addEventListener("click", (event) => {
  modal.classList.add("hidden")
})

const periodMorning = document.getElementById("period-morning")
const periodAfternoon = document.getElementById("period-afternoon")
const periodNight = document.getElementById("period-night")

export function scheduleShow({ dailySchedules }) {
  try {
    periodMorning.innerHTML = ""
    periodAfternoon.innerHTML = ""
    periodNight.innerHTML = ""

    dailySchedules.forEach((schedule) => {
      const item = document.createElement("li")

      const hora = document.createElement("strong")
      hora.classList.add("horario")

      const petName = document.createElement("strong")
      petName.classList.add("pet-name")
      
      const nome = document.createElement("span")

      const description = document.createElement("p")
      description.classList.add("description")

      const remover = document.createElement("a")
      remover.classList.add("cancel")

      item.setAttribute("data-id", schedule.id)

      hora.textContent = dayjs(schedule.when).format("HH:mm")
      nome.textContent = `/ ${schedule.name}`
      petName.textContent = schedule.namePet
      description.textContent = schedule.description
      remover.textContent = "Remover agendamento"


      item.append(hora, petName, nome, description, remover)

      const hour = dayjs(schedule.when).hour()

      if (hour <= 12) {
        periodMorning.appendChild(item)
      } else if (hour > 12 && hour <= 18) {
        periodAfternoon.appendChild(item)
      } else {
        periodNight.appendChild(item)
      }
    })


    
  } catch (error) {
    console.log(error)
    alert("Não foi possível exibir os agendamentos!")
  }
}