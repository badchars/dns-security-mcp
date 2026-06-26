// Common DKIM selectors to brute-force during email security checks
export const DKIM_SELECTORS: string[] = [
  // Generic
  "default", "dkim", "mail", "email", "smtp", "dk", "sig1",

  // Google Workspace
  "google", "google2048",

  // Microsoft 365
  "selector1", "selector2",

  // Amazon SES
  "ses", "amazonses",

  // Mandrill / Mailchimp
  "mandrill", "k1", "k2", "k3",

  // Mailjet
  "mailjet",

  // SendGrid
  "s1", "s2", "smtpapi", "sgrid",

  // Postmark
  "pm", "postmark",

  // SparkPost
  "sparkpost",

  // Protonmail
  "protonmail", "protonmail2", "protonmail3",

  // Zoho
  "zoho", "zmail",

  // Turbo-SMTP
  "turbo-smtp",

  // Brevo (Sendinblue)
  "brevo", "sendinblue",

  // Fastmail
  "fm1", "fm2", "fm3",

  // MailerLite
  "ml",

  // Campaign Monitor
  "cm",

  // Constant Contact
  "ctct1", "ctct2",

  // ActiveCampaign
  "dk1", "dk2",

  // Klaviyo
  "kl", "kl2",

  // HubSpot
  "hs1", "hs2", "hubspot",

  // Salesforce
  "sf", "salesforce", "sf1", "sf2",

  // Zendesk
  "zendesk1", "zendesk2",

  // Intercom
  "intercom",

  // Everlytic
  "everlytickey1", "everlytickey2",

  // MXRoute
  "mxroute",

  // Rackspace
  "rackspace",

  // Generic numbered
  "dkim1", "dkim2", "dkim3",
  "key1", "key2",
  "mx", "mx1", "mx2",
];
