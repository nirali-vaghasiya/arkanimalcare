<?php
// STEP 1 (find the keys): paste this in WP (functions.php or a snippet plugin), then open
//   https://arkanimalcare.getkgkrunch.com/wp-json/ark-headless/v1/cookie-settings
// It is public and only returns Enfold options whose key looks cookie/privacy related (no other settings).
// Send me that JSON, I then map the exact keys and finish the Next.js side.
add_action('rest_api_init', function () {
  register_rest_route('ark-headless/v1', '/cookie-settings', [
    'methods'             => 'GET',
    'permission_callback' => '__return_true',
    'callback'            => function () {
      global $wpdb;
      $names = $wpdb->get_col("SELECT option_name FROM {$wpdb->options} WHERE option_name LIKE 'avia_options%'");
      $found = [];
      $walk = function ($value, $path) use (&$walk, &$found) {
        if (is_array($value)) {
          foreach ($value as $k => $v) $walk($v, $path === '' ? (string) $k : $path . '.' . $k);
          return;
        }
        if (preg_match('/cookie|privacy|consent|msg_bar|message_bar/i', $path)) $found[$path] = $value;
      };
      foreach ($names as $name) $walk(get_option($name), $name);
      return ['option_names' => $names, 'matches' => $found];
    },
  ]);
});
