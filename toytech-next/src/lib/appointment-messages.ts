const messages = {
  ru: {
    required: "Укажите имя и номер телефона.",
    name: "Имя должно содержать от 2 до 80 символов.",
    phone: "Укажите номер телефона длиной от 6 до 30 символов.",
    rateLimit: "Слишком много попыток. Подождите немного или позвоните нам.",
    failed: "Не удалось отправить заявку. Попробуйте ещё раз или позвоните нам.",
  },
  ro: {
    required: "Introduceți numele și numărul de telefon.",
    name: "Numele trebuie să conțină între 2 și 80 de caractere.",
    phone: "Introduceți un număr de telefon între 6 și 30 de caractere.",
    rateLimit: "Prea multe încercări. Așteptați puțin sau sunați-ne.",
    failed: "Cererea nu a putut fi trimisă. Încercați din nou sau sunați-ne.",
  },
  en: {
    required: "Enter your name and phone number.",
    name: "Your name must contain between 2 and 80 characters.",
    phone: "Enter a phone number between 6 and 30 characters long.",
    rateLimit: "Too many attempts. Please wait a little or call us.",
    failed: "We could not send your request. Please try again or call us.",
  },
};

export function getAppointmentMessages(locale: string) {
  return messages[locale as keyof typeof messages] ?? messages.ro;
}

export function getAppointmentError(locale: string, status: number, error?: string) {
  const copy = getAppointmentMessages(locale);
  if (status === 429) return copy.rateLimit;
  switch (error) {
    case "Missing required fields: name and phone": return copy.required;
    case "Invalid name length": return copy.name;
    case "Invalid phone number": return copy.phone;
    default: return copy.failed;
  }
}
