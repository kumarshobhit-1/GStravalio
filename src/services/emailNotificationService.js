import emailjs from '@emailjs/browser'

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
const bookingRequestTemplateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const bookingConfirmTemplateId = import.meta.env.VITE_EMAILJS_BOOKING_CONFIRM_TEMPLATE_ID || bookingRequestTemplateId
const contactTemplateId = import.meta.env.VITE_EMAILJS_CONTACT_TEMPLATE_ID || bookingRequestTemplateId
const welcomeTemplateId = import.meta.env.VITE_EMAILJS_WELCOME_TEMPLATE_ID || bookingRequestTemplateId
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
const companyName = import.meta.env.VITE_COMPANY_NAME
const supportPhone = import.meta.env.VITE_SUPPORT_PHONE
const supportEmail = import.meta.env.VITE_SUPPORT_EMAIL
const configuredAppBaseUrl = (import.meta.env.VITE_APP_BASE_URL || '').trim().replace(/\/$/, '')
const appBaseUrl = configuredAppBaseUrl || window.location.origin

const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

const formatDate = (date) => {
  if (!date) return 'TBD'
  const parsed = new Date(date)
  if (Number.isNaN(parsed.getTime())) return String(date)
  return parsed.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

const formatAmount = (amount) => {
  const numeric = Number(amount)
  if (!Number.isFinite(numeric) || numeric <= 0) return 'Pay at pickup'
  return `INR ${numeric.toLocaleString('en-IN')}`
}

const canSend = (templateId) => Boolean(serviceId && templateId && publicKey)

const buildCommonParams = (payload) => {
  const rawVehicleId = payload?.vehicleId || payload?.vehicle_id || ''
  const bookingPath = rawVehicleId
    ? `/fleet/${encodeURIComponent(String(rawVehicleId))}`
    : '/contact'
  const bookingLink = `${appBaseUrl}${bookingPath}`
  const safeName = escapeHtml(payload?.name || 'Customer')
  const safeVehicle = escapeHtml(payload?.vehicle || payload?.vehicleName || 'Vehicle')
  const safeCity = escapeHtml(payload?.city || payload?.vehicleCity || 'Your City')

  return {
    brand_name: companyName,
    support_phone: supportPhone,
    support_email: supportEmail,
    customer_name: safeName,
    customer_phone: escapeHtml(payload?.phone || ''),
    customer_vehicle: safeVehicle,
    customer_email: escapeHtml(payload?.email || ''),
    booking_city: safeCity,
    booking_date: formatDate(payload?.pickupDate),
    booking_drop_date: formatDate(payload?.dropDate),
    pickup_time: escapeHtml(payload?.pickupTime || '10:00'),
    booking_id: escapeHtml(payload?.bookingId || payload?.id || ''),
    booking_status: escapeHtml(payload?.status || 'pending'),
    booking_total: formatAmount(payload?.grandTotal),
    cta_label: 'Manage Booking',
    cta_link: bookingLink,
  }
}

const sendTemplateEmail = async (templateId, payload, templateContent) => {
  if (!canSend(templateId)) {
    return { skipped: true }
  }

  await emailjs.send(
    serviceId,
    templateId,
    {
      ...buildCommonParams(payload),
      ...templateContent,
    },
    publicKey,
  )

  return { skipped: false }
}

export const sendBookingRequestEmailNotification = async (payload) => {
  const safeVehicle = escapeHtml(payload?.vehicle || payload?.vehicleName || 'vehicle')
  const safeCity = escapeHtml(payload?.city || payload?.vehicleCity || 'your city')

  return sendTemplateEmail(
    bookingRequestTemplateId,
    payload,
    {
      email_subject: `${companyName} Booking Request Received`,
      email_heading: 'Booking Request Received',
      email_subheading: `We have received your request for ${safeVehicle} in ${safeCity}.`,
      email_preheader: `Booking ID: ${escapeHtml(payload?.bookingId || payload?.id || '')}`,
      status_badge: 'Pending Confirmation',
      email_body_html: `
        <p>Hello ${escapeHtml(payload?.name || 'there')},</p>
        <p>Thank you for choosing <strong>${escapeHtml(companyName)}</strong>. Your booking request is in our verification queue and our operations team is checking availability with the vendor.</p>
        <p><strong>What happens next:</strong></p>
        <ul>
          <li>Availability check with vendor</li>
          <li>Ride confirmation by admin</li>
          <li>Confirmation email + pickup coordination</li>
        </ul>
      `,
    },
  )
}

export const sendBookingConfirmedEmailNotification = async (payload) => {
  const safeVehicle = escapeHtml(payload?.vehicle || payload?.vehicleName || 'vehicle')
  const safeCity = escapeHtml(payload?.city || payload?.vehicleCity || 'your city')

  return sendTemplateEmail(
    bookingConfirmTemplateId,
    payload,
    {
      email_subject: `${companyName} Ride Confirmed - ${escapeHtml(payload?.bookingId || payload?.id || '')}`,
      email_heading: 'Your Ride Is Confirmed',
      email_subheading: `Your ${safeVehicle} booking for ${safeCity} is now confirmed.`,
      email_preheader: `Pickup: ${formatDate(payload?.pickupDate)} | Drop: ${formatDate(payload?.dropDate)}`,
      status_badge: 'Confirmed',
      email_body_html: `
        <p>Hello ${escapeHtml(payload?.name || 'there')},</p>
        <p>Great news. Your booking with <strong>${escapeHtml(companyName)}</strong> has been confirmed by our admin team.</p>
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse; margin: 14px 0;">
          <tr><td style="padding:6px 0;"><strong>Booking ID:</strong> ${escapeHtml(payload?.bookingId || payload?.id || '')}</td></tr>
          <tr><td style="padding:6px 0;"><strong>Vehicle:</strong> ${safeVehicle}</td></tr>
          <tr><td style="padding:6px 0;"><strong>City:</strong> ${safeCity}</td></tr>
          <tr><td style="padding:6px 0;"><strong>Pickup:</strong> ${formatDate(payload?.pickupDate)} ${escapeHtml(payload?.pickupTime || '')}</td></tr>
          <tr><td style="padding:6px 0;"><strong>Drop:</strong> ${formatDate(payload?.dropDate)}</td></tr>
          <tr><td style="padding:6px 0;"><strong>Estimated Fare:</strong> ${formatAmount(payload?.grandTotal)}</td></tr>
        </table>
        <p>Please carry a valid ID proof at pickup. For any help, reply to this email or call us at <strong>${escapeHtml(supportPhone)}</strong>.</p>
      `,
    },
  )
}

export const sendBookingCancelledEmailNotification = async (payload) => {
  const safeVehicle = escapeHtml(payload?.vehicle || payload?.vehicleName || 'vehicle')
  const safeCity = escapeHtml(payload?.city || payload?.vehicleCity || 'your city')

  return sendTemplateEmail(
    bookingRequestTemplateId,
    { ...payload, vehicleId: null },
    {
      email_subject: `${companyName} Booking Cancelled - ${escapeHtml(payload?.bookingId || payload?.id || '')}`,
      email_heading: 'Booking Cancelled',
      email_subheading: `Your ${safeVehicle} booking request for ${safeCity} has been cancelled.`,
      email_preheader: `Booking ID: ${escapeHtml(payload?.bookingId || payload?.id || '')} has been cancelled.`,
      status_badge: 'Cancelled',
      cta_label: 'Browse Other Vehicles',
      cta_link: `${appBaseUrl}/car-rental`,
      email_body_html: `
        <p>Hello ${escapeHtml(payload?.name || 'there')},</p>
        <p>We regret to inform you that your booking with <strong>${escapeHtml(companyName)}</strong> has been cancelled by our team.</p>
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse; margin: 14px 0;">
          <tr><td style="padding:6px 0;"><strong>Booking ID:</strong> ${escapeHtml(payload?.bookingId || payload?.id || '')}</td></tr>
          <tr><td style="padding:6px 0;"><strong>Vehicle:</strong> ${safeVehicle}</td></tr>
          <tr><td style="padding:6px 0;"><strong>City:</strong> ${safeCity}</td></tr>
          <tr><td style="padding:6px 0;"><strong>Pickup Date:</strong> ${formatDate(payload?.pickupDate)}</td></tr>
        </table>
        <p>If you believe this is a mistake or need further assistance, please contact our support team at <strong>${escapeHtml(supportPhone)}</strong> or <a href="mailto:${escapeHtml(supportEmail)}">${escapeHtml(supportEmail)}</a>.</p>
        <p>We apologise for the inconvenience and hope to serve you again soon.</p>
      `,
    },
  )
}

export const sendContactLeadEmailNotification = async (payload) => {
  const safeName = escapeHtml(payload?.name || 'Customer')
  const safeSubject = escapeHtml(payload?.subject || 'General Inquiry')
  const safeMessage = escapeHtml(payload?.message || '').replace(/\r?\n/g, '<br/>')

  return sendTemplateEmail(
    contactTemplateId,
    { ...payload, vehicleId: null },
    {
      customer_name: safeName,
      customer_email: escapeHtml(payload?.email || ''),
      customer_phone: escapeHtml(payload?.phone || ''),
      company_email: escapeHtml(supportEmail || ''),
      email_subject: `${companyName} New Contact Enquiry - ${safeSubject}`,
      email_heading: 'New Contact Enquiry Received',
      email_subheading: `${safeName} submitted a new contact enquiry.`,
      email_preheader: `Subject: ${safeSubject}`,
      status_badge: 'New Enquiry',
      cta_label: 'Open Admin Leads',
      cta_link: `${appBaseUrl}/control-room/v1/admin-portal-x9k2/contactenquiry`,
      email_body_html: `
        <p><strong>Subject:</strong> ${safeSubject}</p>
        <p><strong>Message:</strong><br/>${safeMessage || 'No message provided.'}</p>
      `,
    },
  )
}

export const sendWelcomeEmailNotification = async (payload) => {
  const safeName = escapeHtml(payload?.name || 'there')

  return sendTemplateEmail(
    welcomeTemplateId,
    { ...payload, vehicleId: null },
    {
      customer_name: safeName,
      customer_email: escapeHtml(payload?.email || ''),
      email_subject: `Welcome to ${companyName}`,
      email_heading: `Welcome to ${companyName}`,
      email_subheading: 'Your account is now active and ready to explore.',
      email_preheader: `Hi ${safeName}, thanks for joining ${companyName}.`,
      status_badge: 'Welcome',
      cta_label: 'Explore Vehicles',
      cta_link: `${appBaseUrl}/car-rental`,
      email_body_html: `
        <p>Hello ${safeName},</p>
        <p>Thanks for signing in to <strong>${escapeHtml(companyName)}</strong>. Your account is ready, and you can now book rides, contact support, and post verified reviews.</p>
        <p>If you need any assistance, our support team is available at <strong>${escapeHtml(supportPhone)}</strong> or <a href="mailto:${escapeHtml(supportEmail)}">${escapeHtml(supportEmail)}</a>.</p>
        <p>Happy travels,<br/>Team ${escapeHtml(companyName)}</p>
      `,
    },
  )
}

// Backward-compatible export for older imports.
export const sendBookingEmailNotification = sendBookingRequestEmailNotification
