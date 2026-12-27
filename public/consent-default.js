// Runs before any other script. It only declares the denied default state in the
// page; it never contacts Google. The Google scripts are added after opt-in.
window.dataLayer = window.dataLayer || [];
window.gtag = window.gtag || function gtag(){ window.dataLayer.push(arguments); };
window.gtag('consent', 'default', {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  functionality_storage: 'granted',
  security_storage: 'granted'
});
window.gtag('set', 'ads_data_redaction', true);
