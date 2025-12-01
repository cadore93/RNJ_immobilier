import { NextResponse } from "next/server"

interface ContactFormData {
  nom: string
  email: string
  telephone: string
  adresse: string
  message: string
}

export async function POST(request: Request) {
  try {
    const data: ContactFormData = await request.json()

    // Validate required fields
    if (!data.nom || !data.email || !data.telephone) {
      return NextResponse.json(
        { success: false, error: "Veuillez remplir tous les champs obligatoires." },
        { status: 400 },
      )
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(data.email)) {
      return NextResponse.json({ success: false, error: "Adresse courriel invalide." }, { status: 400 })
    }

    // Here you would typically send an email using a service like:
    // - Resend (resend.com)
    // - SendGrid
    // - Nodemailer with SMTP
    //
    // Example with Resend:
    // const resend = new Resend(process.env.RESEND_API_KEY)
    // await resend.emails.send({
    //   from: 'noreply@rnjimmobilier.ca',
    //   to: process.env.CONTACT_EMAIL || 'info@rnjimmobilier.ca',
    //   subject: `Nouvelle demande de soumission - ${data.nom}`,
    //   html: `...`
    // })

    // Log the contact submission (in production, this would be replaced with actual email sending)
    console.log("New contact form submission:", {
      nom: data.nom,
      email: data.email,
      telephone: data.telephone,
      adresse: data.adresse,
      message: data.message,
      timestamp: new Date().toISOString(),
    })

    // Simulate processing time
    await new Promise((resolve) => setTimeout(resolve, 1000))

    return NextResponse.json({
      success: true,
      message: "Votre demande a été envoyée avec succès. Nous vous contacterons sous peu.",
    })
  } catch (error) {
    console.error("Contact form error:", error)
    return NextResponse.json({ success: false, error: "Une erreur est survenue. Veuillez réessayer." }, { status: 500 })
  }
}
