<?php
// One-time seed for Christmas Opening Hours (page 899). Run once, then delete. Needs scf-christmas-import.json imported first.
add_action('init', function () {
  if (!current_user_can('manage_options') || !isset($_GET['seed_christmas'])) return;
  $data = json_decode(<<<'JSON'
{"field_7a4d0ef4f3":"Ark Animal Care","field_7a4d0ef4f4":"Ark Animal Care","field_7a4d0ef4f5":"Christmas","field_7a4d0ef4f6":"Opening Hours"}
JSON, true);
  foreach ($data as $key => $value) { update_field($key, $value, 899); }
  // image: find the existing media item by its url
  $id = attachment_url_to_postid('https://arkanimalcare.getkgkrunch.com/wp-content/uploads/2021/12/ARK-animal.jpg');
  if ($id) { update_field('field_7a4d0ef4f1', $id, 899); }
  wp_die($id ? 'Christmas hours fields filled (image set).' : 'Fields filled, but image not found: pick Notice Image by hand.');
});
