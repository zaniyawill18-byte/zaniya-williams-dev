const form = document.querySelector("#booking-form");
const bookingButton = document.querySelector("#booking-button");
const bookingTitle = document.querySelector("#booking-title");
const appointmentCard = document.querySelector("#appointment-card");
const appointmentDate = document.querySelector("#appointment-date");
const appointmentTime = document.querySelector("#appointment-time");
const appointmentCount = document.querySelector("#appointment-count");
const emptyState = document.querySelector("#empty-state");
const message = document.querySelector("#message");
const rescheduleButton = document.querySelector("#reschedule-button");
const cancelButton = document.querySelector("#cancel-button");
const resetButton = document.querySelector("#reset-demo");
const slotOptions = [...document.querySelectorAll(".slot-option")];

let appointment = null;
let isRescheduling = false;

function selectedTime() {
  return form.querySelector('input[name="slot"]:checked')?.value;
}

function showMessage(text) {
  message.textContent = text;
}

function updateAppointmentCard() {
  const hasAppointment = appointment !== null;

  appointmentCard.hidden = !hasAppointment;
  emptyState.hidden = hasAppointment;
  appointmentCount.textContent = hasAppointment ? "1" : "0";

  if (hasAppointment) {
    const [date, time] = appointment.split("|");
    appointmentDate.textContent = date;
    appointmentTime.textContent = time;
  }
}

function updateAvailableTimes() {
  slotOptions.forEach((option) => {
    const input = option.querySelector("input");
    const isBookedTime = appointment === option.dataset.slot;

    option.hidden = isBookedTime && !isRescheduling;
    input.disabled = isBookedTime && !isRescheduling;
  });

  const firstAvailable = slotOptions.find((option) => !option.hidden);
  const checkedOption = form.querySelector('input[name="slot"]:checked');

  if ((!checkedOption || checkedOption.disabled) && firstAvailable) {
    firstAvailable.querySelector("input").checked = true;
  }
}

function setBookingMode() {
  bookingTitle.textContent = isRescheduling
    ? "Choose a new appointment time"
    : "Book an advising session";

  bookingButton.textContent = isRescheduling
    ? "Save new time"
    : "Confirm appointment";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const choice = selectedTime();
  if (!choice) {
    showMessage("Please choose an appointment time.");
    return;
  }

  appointment = choice;
  showMessage(isRescheduling
    ? "Your appointment has been updated."
    : "Your appointment has been booked.");

  isRescheduling = false;
  setBookingMode();
  updateAvailableTimes();
  updateAppointmentCard();
});

rescheduleButton.addEventListener("click", () => {
  isRescheduling = true;
  setBookingMode();
  updateAvailableTimes();
  showMessage("Choose a different available time.");
  document.querySelector(".card").scrollIntoView({ behavior: "smooth" });
});

cancelButton.addEventListener("click", () => {
  appointment = null;
  isRescheduling = false;
  setBookingMode();
  updateAvailableTimes();
  updateAppointmentCard();
  showMessage("Your appointment has been canceled.");
});

resetButton.addEventListener("click", () => {
  appointment = null;
  isRescheduling = false;
  form.reset();
  setBookingMode();
  updateAvailableTimes();
  updateAppointmentCard();
  showMessage("The demo has been reset.");
});

setBookingMode();
updateAvailableTimes();
updateAppointmentCard();
