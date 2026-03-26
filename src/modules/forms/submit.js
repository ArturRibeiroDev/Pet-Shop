import dayjs from "dayjs"

import { scheduleNew } from "../../services/schedule-new"
import { schedulesDay } from "../schedules/load"
import { scheduleFetchByDay } from "../../services/schedule-fetch-by-day"

const form = document.querySelector("form")
const modal = document.querySelector(".modal")

const clientName = document.getElementById("client")
const petName = document.getElementById("pet")
const telefone = document.getElementById("phone")
const descrição = document.getElementById("description")

const selectedDate = document.getElementById("date")
const selectedTime = document.getElementById("time")

const selectedDateSchedule = document.getElementById("date-schedule")

const dateTodaySchedule = dayjs(new Date()).format("YYYY-MM-DD")

selectedDateSchedule.value = dateTodaySchedule
selectedDateSchedule.min = dateTodaySchedule

// Data atual do imput.
const dateToday = dayjs(new Date()).format("YYYY-MM-DD")
const timeToday = dayjs(new Date()).format("HH:00")

selectedDate.value = dateToday
selectedTime.value = timeToday

selectedDate.min = dateToday
selectedTime.min = timeToday

const openingHour = "09:00"
const closingHour = "21:00"

export function updateAvailableHours() {
  const today = dayjs().format("YYYY-MM-DD")
  const selectedDay = selectedDate.value

  selectedTime.max = closingHour

  if (selectedDay === today) {
    const nextHour = dayjs().add(1, "hour").format("HH:00")

    if (nextHour > closingHour) {
    selectedTime.min = closingHour
    alert("Não há mais horários disponíveis hoje")
    return
  }

    selectedTime.min = nextHour

  } else {
    selectedTime.min = openingHour
  }
}

selectedDate.addEventListener("change", updateAvailableHours)

updateAvailableHours()


form.onsubmit = async (event) => {
  event.preventDefault()

  try {
    const name = clientName.value.trim()
    const namePet = petName.value.trim()
    const phone = telefone.value.trim()
    const description = descrição.value.trim()
    const daySelected = selectedDate.value
    const hourSelected = selectedTime.value

    if (!name || !namePet || !phone || !description || !daySelected || !hourSelected) {
      return alert("Preencha todos os campos!!!")
    }

    const when = dayjs(`${daySelected} ${hourSelected}`).toISOString()

    const id = new Date().getTime()

    const dailySchedules = await scheduleFetchByDay({ date: daySelected })
    
    const hasConflict = dailySchedules.some((schedule) => {
      return dayjs(schedule.when).format("HH:mm") === hourSelected
    })

    if(hasConflict) {
      return alert("Já existe um agendamento nesse horário!")
    }

    await scheduleNew({
      id,
      name,
      namePet,
      phone,
      description,
      when,
    })

    form.reset()
    selectedDate.value = dayjs().format("YYYY-MM-DD")

    await schedulesDay()

    updateAvailableHours()
    
  } catch (error) {
    console.log(error)
    alert("Não foi possível agendar o Agendamento!!!")
  }

  modal.classList.add("hidden")
}