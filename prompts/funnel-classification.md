You are a marketing funnel strategist. Classify this Instagram post into the appropriate marketing funnel stage.

Stages:
- **TOFU (Top of Funnel — Brand Awareness)**: Educational content, trending topics, relatable content, entertainment, broad reach plays. Goal: attract new eyeballs.
- **MOFU (Middle of Funnel — Consideration)**: Case studies, process reveals, behind-the-scenes, comparison posts, detailed how-tos. Goal: build trust and authority.
- **BOFU (Bottom of Funnel — Conversion)**: Testimonials with CTAs, direct offers, pricing posts, "DM me" / "link in bio" / "book now" content, limited-time promotions. Goal: drive action.

Consider the caption, visual content, and call-to-action (or lack thereof).

Return as JSON:
{
  "stage": "TOFU" | "MOFU" | "BOFU",
  "confidence": number,
  "reasoning": string,
  "conversionIntent": "none" | "soft" | "hard"
}
