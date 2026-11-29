// config.js — paste your Apps Script web-app URL here after deploying (see apps-script/SETUP.md).
window.HO_CONFIG = {
  endpoint: 'https://script.google.com/macros/s/AKfycbxmGkV5LxOebxboWUnZOTo86Kb5JioAvA_Pcj5TH6cSUgwh6vWhEymDGirbv9Ng1KnCzw/exec',            // Home Optometry Inquiries web app URL (appointments + reviews)
  odEndpoint: 'https://script.google.com/macros/s/AKfycbyc4dAGy2jiDtONDi00BRYXIck7c5EWwnBvCS50zKbn3hclcyFxdiNudcBX0UDy-8pZNw/exec',          // OD Inquiries web app URL (For ODs form)
  formKey: 'ho-2026-form', // must match FORM_KEY in Code.gs (light spam filter, not a password)
  fallbackEmail: 'info@homeoptometry.com' // used while endpoint is empty: forms open an email instead
};
