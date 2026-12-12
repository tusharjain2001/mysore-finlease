// Client details. Replace the placeholders once the client shares them:
// every call button, WhatsApp link and the contact section read from here.
export const SITE = {
  name: 'Mysore Finlease Private Limited',
  shortName: 'Mysore Finlease',
  director: 'CA Deepak Agarwal',

  phone: '+91XXXXXXXXXX', // for tel: links, e.g. '+919876543210'
  phoneDisplay: '+91 XXXXX XXXXX', // shown on the page, e.g. '+91 98765 43210'
  whatsapp: '91XXXXXXXXXX', // country code + number, digits only, e.g. '919876543210'
  email: 'info@mysorefinlease.com',
  address: '[Registered office address]',
  hours: 'Monday to Saturday, 10:00 AM to 6:00 PM',
  hoursShort: 'Mon to Sat, 10 AM to 6 PM',

  // Google Maps > Share > Embed a map > copy only the src="..." URL here to show the map.
  mapEmbedUrl: '',
}

export const telHref = `tel:${SITE.phone}`

export const whatsappHref = (text = 'Hello Mysore Finlease, I would like to know more about your loans.') =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`

export const loanWhatsappHref = (loanTitle) =>
  whatsappHref(`Hello Mysore Finlease, I would like to know more about your ${loanTitle.toLowerCase()}.`)
