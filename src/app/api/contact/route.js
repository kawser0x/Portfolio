function failure(message, status) {
  return Response.json({ success: false, message }, { status });
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return failure("Invalid request body.", 400);
  }

  const fields = ["name", "email", "subject", "message"];
  if (
    fields.some(
      (field) => typeof body?.[field] !== "string" || !body[field].trim(),
    )
  ) {
    return failure("Please fill in all required fields.", 400);
  }

  const [name, email, subject, message] = fields.map((field) =>
    body[field].trim(),
  );
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return failure("Please enter a valid email address.", 400);
  }
  if (
    name.length > 100 ||
    email.length > 254 ||
    subject.length > 200 ||
    message.length > 5000 ||
    /[\r\n]/.test(name + subject)
  ) {
    return failure("Please check the length and format of your entries.", 400);
  }

  const accessKey =
    process.env.WEB3FORMS_ACCESS_KEY?.trim() ||
    process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
  if (!accessKey || accessKey === "YOUR_WEB3FORMS_KEY") {
    return failure("The contact form is temporarily unavailable.", 503);
  }

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      signal: AbortSignal.timeout(10000),
      body: JSON.stringify({
        access_key: accessKey,
        name,
        email,
        subject,
        message,
        from_name: "Kawser Portfolio",
      }),
    });

    if (!response.ok || (await response.json())?.success !== true) {
      return failure(
        "Your message could not be sent. Please try again later.",
        502,
      );
    }
    return Response.json({
      success: true,
      message: "Thank you! Your message was submitted.",
    });
  } catch {
    return failure(
      "We couldn't confirm submission. Please check before retrying.",
      502,
    );
  }
}
