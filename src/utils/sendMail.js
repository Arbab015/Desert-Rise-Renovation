export async function sendMail(contactFormData) {
  const response = await fetch('/send-mail.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(contactFormData),
  })

  let responseBody

  try {
    responseBody = await response.json()
  } catch {
    responseBody = null
  }

  if (!response.ok || !responseBody?.ok) {
    throw new Error(responseBody?.error || 'Mail send failed')
  }

  return responseBody
}
