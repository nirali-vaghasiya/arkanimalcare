<?php
// One-time seed for Our Team (page 1065). Run once, then delete. Needs scf-team-import.json imported first.
// Visit /wp-admin/?seed_team=1
add_action('init', function () {
  if (!current_user_can('manage_options') || !isset($_GET['seed_team'])) return;
  $hero = json_decode(<<<'JSON'
{"field_7d2f0b008":"Our Team","field_7d2f0b009":"Meet the people","field_7d2f0b00a":"Our","field_7d2f0b00b":"Team"}
JSON, true);
  foreach ($hero as $key => $value) { update_field($key, $value, 1065); }
  $rows = json_decode(<<<'JSON'
[{"name":"Mark O’Connor","role":"General Manager","photo":"https://arkanimalcare.getkgkrunch.com/wp-content/uploads/2024/08/Mark_headshot-low.jpg","intro":"Mark is General Manager of Ark Animal Care and works in the office in Newbridge, County Kildare. Mark has over 30 years of experience in the animal health industry, specialising in large animals.","more":"Mark lives locally and enjoys spending time in the garden with family and friends!"},{"name":"Miguel Rueda Lopez DVM CertPM","role":"Pig Specialist Veterinary Advisor","photo":"https://arkanimalcare.getkgkrunch.com/wp-content/uploads/2024/08/20231028_110439-Portrait-photo.jpg","intro":"Miguel qualified from UCM Veterinary School (Madrid) in October 1996, where he developed an interest in pig veterinary medicine. Over the next three years, he gained work experience in the Spanish pig industry and then moved to Ireland in 1999, undertaking extensive work for large pig producers and independent pig farmers throughout the country.","more":"Miguel has been with Ark Animal Care since 2015 and is responsible for the pig department. He is an experienced pig practitioner with a keen interest in pig pathology and farm herd investigations. He holds the RCVS Certificate in Pig Medicine.\n\nOutside of veterinary work, his main hobbies are running, mountain biking, and hiking."},{"name":"Rosemary Coy","role":"Office Administrator","photo":"https://arkanimalcare.getkgkrunch.com/wp-content/uploads/2025/02/RosemaryCoy_square_low.jpg","intro":"Rosemary joined Ark Animal Care in 2018 having previously worked in the Financial sector for over 20 years. Rosemary lives in Newbridge.","more":"Rosemary’s hobbies include walking and line dancing."},{"name":"Ann Nolan","role":"Office Administrator","photo":"https://arkanimalcare.getkgkrunch.com/wp-content/uploads/2025/02/heashot.png","intro":"Ann has 39 years of experience working for Ark Animal Care Ltd. in Newbridge. Ann works in the Accounts/Admin Department dealing with both the Veterinary and Ark Animal Care customers.","more":"Ann lives locally with her Husband and has two children. Ann enjoys cooking for family and friends, reading and has recently started a new hobby Pilates."},{"name":"Kit Dowling","role":"Warehouse Manager","photo":"https://arkanimalcare.getkgkrunch.com/wp-content/uploads/2025/02/Kit_Dowling_square_low.jpg","intro":"Kit is Warehouse Manager and works in the warehouse in Newbridge, Co. Kildare. Kit previously worked for 14 years in the pharmaceutical industry and has worked in the warehouse in Newbridge for 16 years.","more":"Outside of work Kit enjoys running, cycling and spending time with his family."}]
JSON, true);
  $out = []; $missing = 0;
  foreach ($rows as $r) {
    $id = attachment_url_to_postid($r['photo']);
    if (!$id) { $missing++; }
    $out[] = [
      'field_7d2f0b001' => $r['name'],
      'field_7d2f0b003' => $r['role'],
      'field_7d2f0b004' => $id ?: '',
      'field_7d2f0b005' => $r['intro'],
      'field_7d2f0b006' => $r['more'],
    ];
  }
  update_field('field_7d2f0b00d', $out, 1065);
  wp_die('Team filled. Photos not found: ' . $missing . ($missing ? ' (pick those by hand)' : ''));
});
