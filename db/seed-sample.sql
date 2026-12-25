-- Fake visits for the DEV database branch only. Never run on production.
insert into events (created_at, type, label, path, referrer_host, utm_source, country, city, latitude, longitude, device, browser, os, visitor_hash)
select now() - (v.ago)::interval, v.type, v.label, v.path, v.ref, v.utm, v.country, v.city, v.lat, v.lon, v.device, v.browser, v.os, 'sample-' || v.who
from (values
  ('1 hour',  'pageview', null, '/', 'www.linkedin.com', null, 'SG', 'Singapore', 1.3, 103.8, 'desktop', 'Chrome', 'macOS', 'a'),
  ('59 min',  'pageview', null, '/projects', null, null, 'SG', 'Singapore', 1.3, 103.8, 'desktop', 'Chrome', 'macOS', 'a'),
  ('58 min',  'resume_download', 'Résumé', '/projects', null, null, 'SG', 'Singapore', 1.3, 103.8, 'desktop', 'Chrome', 'macOS', 'a'),
  ('1 day',   'pageview', null, '/', null, null, 'PH', 'Manila', 14.6, 121.0, 'mobile', 'Safari', 'iOS', 'b'),
  ('1439 min','pageview', null, '/experience', null, null, 'PH', 'Manila', 14.6, 121.0, 'mobile', 'Safari', 'iOS', 'b'),
  ('1438 min','contact_click', 'Email', '/experience', null, null, 'PH', 'Manila', 14.6, 121.0, 'mobile', 'Safari', 'iOS', 'b'),
  ('3 days',  'pageview', null, '/', 'github.com', null, 'US', 'Provo', 40.2, -111.7, 'desktop', 'Firefox', 'Linux', 'c'),
  ('4319 min','project_click', 'PayrollMann', '/', null, null, 'US', 'Provo', 40.2, -111.7, 'desktop', 'Firefox', 'Linux', 'c'),
  ('5 days',  'pageview', null, '/', 'www.google.com', null, 'AU', 'Sydney', -33.9, 151.2, 'desktop', 'Edge', 'Windows', 'd'),
  ('6 days',  'pageview', null, '/stack', null, 'newsletter', 'GB', 'London', 51.5, -0.1, 'tablet', 'Safari', 'iOS', 'e'),
  ('9 days',  'pageview', null, '/', 'www.linkedin.com', null, 'IM', 'Douglas', 54.2, -4.5, 'desktop', 'Chrome', 'Windows', 'f'),
  ('12959 min','project_click', 'VBooks', '/', null, null, 'IM', 'Douglas', 54.2, -4.5, 'desktop', 'Chrome', 'Windows', 'f'),
  ('20 days', 'pageview', null, '/consulting', null, null, null, null, null, null, 'desktop', 'Chrome', 'Windows', 'g'),
  ('40 days', 'pageview', null, '/', null, null, 'PH', 'Davao City', 7.1, 125.6, 'mobile', 'Chrome', 'Android', 'h'),
  ('57599 min','resume_download', 'Résumé', '/', null, null, 'PH', 'Davao City', 7.1, 125.6, 'mobile', 'Chrome', 'Android', 'h')
) as v(ago, type, label, path, ref, utm, country, city, lat, lon, device, browser, os, who);
