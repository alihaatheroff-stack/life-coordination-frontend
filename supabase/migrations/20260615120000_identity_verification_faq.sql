-- Identity verification FAQ entry (I section) + registration tooltips
INSERT INTO public.faq_items (slug, question, answer, sort_order) VALUES
(
  'identity-verification',
  'Identity Verification — Why do you need my government ID?',
  'U.S. federal law requires identity verification for platforms offering communication features — similar to requirements faced by services like Omegle. We want to obey the law, protect the church community from fraud, and ensure one verified person per account. Your documents are encrypted, stored securely, and used only for verification purposes.',
  23
)
ON CONFLICT (slug) DO UPDATE SET
  question = EXCLUDED.question,
  answer = EXCLUDED.answer;

INSERT INTO public.field_tooltips (page_key, field_key, tooltip_text, faq_link) VALUES
(
  'registration',
  'identityVerification',
  'U.S. federal law requires identity verification for communication platforms. We obey the law to protect our church community.',
  'identity-verification'
),
(
  'registration',
  'primary_government_id',
  'Your primary government-issued photo ID is used to verify your identity and protect the community from fraud.',
  'identity-verification'
),
(
  'registration',
  'secondary_id',
  'A second form of ID strengthens verification and helps us comply with federal requirements.',
  'identity-verification'
)
ON CONFLICT (page_key, field_key) DO UPDATE SET
  tooltip_text = EXCLUDED.tooltip_text,
  faq_link = EXCLUDED.faq_link;
