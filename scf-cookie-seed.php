<?php
// One-time seed for the Cookie banner (Header/Footer options page). Run once, then delete.
// Needs scf-cookie-import.json imported first. Visit /wp-admin/?seed_cookie=1
add_action('init', function () {
  if (!current_user_can('manage_options') || !isset($_GET['seed_cookie'])) return;
  $scalar = json_decode(<<<'JSON'
{"field_7f4b0d006":"We use cookies","field_7f4b0d007":"This site uses cookies. Clicking OK means you are agreeing to our use of cookies.","field_7f4b0d008":"OK","field_7f4b0d009":"Learn more","field_7f4b0d00b":"Cookie and Privacy Settings","field_7f4b0d00c":"Accept settings","field_7f4b0d00d":"Hide notification only"}
JSON, true);
  foreach ($scalar as $key => $value) { update_field($key, $value, 'option'); }
  $rows = json_decode(<<<'JSON'
[{"field_7f4b0d001":"How we use cookies","field_7f4b0d002":"<p>We may request cookies to be set on your device. We use cookies to let us know when you visit our websites, how you interact with us, to enrich your user experience, and to customize your relationship with our website.</p>\n<p>Click on the different category headings to find out more. You can also change some of your preferences. Note that blocking some types of cookies may impact your experience on our websites and the services we are able to offer.</p>"},{"field_7f4b0d001":"Essential Website Cookies","field_7f4b0d002":"<p>These cookies are strictly necessary to provide you with services available through our website and to use some of its features.</p>\n<p>Because these cookies are strictly necessary to deliver the website, you cannot refuse them without impacting how our site functions. You can block or delete them by changing your browser settings and force blocking all cookies on this website.</p>"},{"field_7f4b0d001":"Google Analytics Cookies","field_7f4b0d002":"<p>These cookies collect information that is used either in aggregate form to help us understand how our website is being used or how effective our marketing campaigns are, or to help us customize our website and application for you in order to enhance your experience.</p>\n<p>If you do not want that we track your visit to our site you can disable tracking in your browser settings.</p>"},{"field_7f4b0d001":"Other external services","field_7f4b0d002":"<p>We also use different external services like Google Webfonts, Google Maps and external Video providers. Since these providers may collect personal data like your IP address we allow you to block them here. Please be aware that this might heavily reduce the functionality and appearance of our site. Changes will take effect once you reload the page.</p>"},{"field_7f4b0d001":"Privacy Policy","field_7f4b0d002":"<p>You can read about our cookies and privacy settings in detail on our <a href=\"/privacy-policy/\">Privacy Policy Page</a>.</p>"}]
JSON, true);
  update_field('field_7f4b0d00f', $rows, 'option');
  wp_die('Cookie banner fields filled.');
});
