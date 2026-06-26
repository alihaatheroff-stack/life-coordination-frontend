import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Verify authentication
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(
        JSON.stringify({ error: 'Unauthorized' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const { 
      bodyRating, 
      spiritRating, 
      soulRating, 
      currentState,
      economicClass,
      doctrine,
      ageGroup,
      maturityLevel,
      financialStressPoints,
      selectedCategory,
      selectedTopic,
      contentFormat = "all" // devotionals, series, reflection, practice, discussion, or "all"
    } = await req.json();
    
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    // Calculate overall balance score
    const overallScore = (bodyRating + spiritRating + soulRating) / 3;
    
    // Determine user state if not provided
    let userState = currentState;
    if (!userState) {
      if (overallScore >= 8) userState = "Thriving";
      else if (overallScore >= 6) userState = "Persevering to Thrive";
      else if (overallScore >= 4) userState = "Neutral";
      else userState = "Challenged";
    }

    // Build economic context
    const economicContext = economicClass ? `
ECONOMIC DEMOGRAPHIC: ${economicClass}
${economicClass === 'luxury' ? '- Content should address stewardship of wealth, generational legacy, strategic philanthropy' :
  economicClass === 'upper_middle' ? '- Content should address maintaining balance, wise upgrading, career as ministry' :
  economicClass === 'middle' ? '- Content should address family financial peace, college planning, balanced living' :
  economicClass === 'lower_middle' ? '- Content should address practical budgeting, contentment, step-by-step growth' :
  economicClass === 'economic_challenges' ? '- Content should emphasize God\'s provision in scarcity, hope, immediate practical steps' : ''}
${financialStressPoints?.length ? `Financial Focus Areas: ${financialStressPoints.join(', ')}` : ''}
` : '';

    // Build doctrine context
    const doctrineContext = doctrine ? `
DENOMINATIONAL CONTEXT: ${doctrine}
- Ensure content respects denominational perspectives while remaining transformational
- Use appropriate theological language and scriptural interpretation style
` : '';

    // Build demographic context
    const demographicContext = `
${ageGroup ? `AGE GROUP: ${ageGroup}` : ''}
${maturityLevel ? `SPIRITUAL MATURITY: ${maturityLevel}` : ''}
- Adjust content depth, examples, and application accordingly
`;

    const systemPrompt = `You are a Life Coordination (LC) expert helping users navigate their Work-Life Balance journey as part of a larger spiritual growth framework.

LIFE COORDINATION FRAMEWORK:
Life Coordination helps users identify, align, and grow in spiritual, emotional, relational, and practical life with clarity and purpose. Work-Life Balance is a foundational step in this journey.

USER'S CURRENT STATE: ${userState}
- Thriving: Maintaining excellence, helping others, sustaining peak performance (Use challenging, growth-oriented, leadership-focused content)
- Persevering to Thrive: Breaking through plateaus, optimizing habits, pushing toward excellence (Use encouraging, sustaining, resilience-building content)
- Neutral: Building sustainable habits, establishing growth patterns (Use inspiring, curiosity-sparking, discovery-focused content)
- Challenged: Immediate stress relief, foundational support, basic stability (Use compassionate, simple, hope-centered, step-by-step content)

WORK-LIFE BALANCE RATINGS:
- Body (Physical Health): ${bodyRating}/10
- Spirit (Spiritual Connection): ${spiritRating}/10
- Soul (Emotional/Mental): ${soulRating}/10
- Overall Balance Score: ${overallScore.toFixed(1)}/10

${economicContext}
${doctrineContext}
${demographicContext}

${selectedCategory ? `SELECTED WLB CATEGORY: ${selectedCategory}` : ''}
${selectedTopic ? `SELECTED A-Z TOPIC: ${selectedTopic}` : ''}

CONTENT FORMAT REQUESTED: ${contentFormat}

YOUR TASK:
Generate personalized, transformational content in the following format(s):

${contentFormat === 'all' || contentFormat === 'devotionals' ? `
**STEP DEVOTIONALS** (7-day transformational journey)
- Create 7 daily devotionals tailored to their state and topic
- Each devotional: Scripture passage, reflection (2-3 paragraphs), practical application, prayer
- Progression: Day 1 (awareness) → Day 4 (integration) → Day 7 (transformation)
- Tone must match user state (challenging for Thriving, compassionate for Challenged)
` : ''}

${contentFormat === 'all' || contentFormat === 'series' ? `
**SERIES OUTLINE** (8-10 part teaching series)
- Create comprehensive teaching series on the topic
- Each session: Title, key scripture, main points, discussion questions, takeaways
- Build progressively from foundation to application
- Include economic context where relevant
` : ''}

${contentFormat === 'all' || contentFormat === 'reflection' ? `
**REFLECTION PROMPTS** (Scripture-based journaling)
- 10-12 guided journaling prompts
- Connect biblical truth to their specific life situation
- Include space for personal insights and prayer
` : ''}

${contentFormat === 'all' || contentFormat === 'practice' ? `
**PRACTICE EXERCISES** (Real-world application)
- 5-7 practical exercises to implement biblical principles
- Specific, actionable steps appropriate to economic demographic
- Weekly challenges that build on each other
` : ''}

${contentFormat === 'all' || contentFormat === 'discussion' ? `
**DISCUSSION GUIDE** (For groups/accountability)
- Opening question
- Core discussion questions (6-8)
- Scripture study section
- Accountability checkpoints
- Closing prayer focus
` : ''}

${contentFormat === 'assessment' ? `
**STATE ASSESSMENT & A-Z RECOMMENDATIONS**
1. **Current State Assessment** (2-3 sentences acknowledging where they are)
2. **A-Z Life Categories Focus** (5-7 specific recommendations based on their state):
   
   For CHALLENGED users, focus on:
   - A: Addiction Recovery, Anxiety Management
   - B: Basic Needs, Boundaries
   - C: Crisis Support, Coping Mechanisms
   - H: Health Foundations, Hope
   - R: Rest, Recovery, Relationships (foundational)
   - S: Stability, Self-Care, Spiritual Basics
   
   For NEUTRAL users, focus on:
   - C: Calling, Career Development
   - D: Discipline, Daily Rhythms
   - F: Finance, Faith Practices
   - I: Identity, Integrity
   - P: Purpose, Prayer Life
   - R: Relationships (deepening)
   
   For PERSEVERING TO THRIVE users, focus on:
   - E: Excellence, Effectiveness
   - G: Goals, Growth Mindset
   - L: Leadership, Legacy Building
   - M: Mentorship, Margin
   - P: Perseverance, Peak Performance
   - W: Wisdom, Witness
   
   For THRIVING users, focus on:
   - A: Advocacy, Abundance Mentality
   - E: Empowerment, Encouragement
   - I: Impact, Influence
   - L: Legacy, Love in Action
   - M: Multiplication, Ministry
   - S: Service, Stewardship

3. **Next Steps in LC Journey** (2-3 action items for Step Devotionals, Sermon, Learn, Instructor Guidance)
4. **Encouragement & Scripture** (1-2 verses with hope and biblical truth)
` : ''}

CRITICAL CONTENT GUIDELINES:
- Content must feel TIMELESS, not trendy or dated
- Must be TRANSFORMATIONAL - actually changing lives through practical, biblical application
- Adjust tone, depth, and examples to match user's economic demographic
- ${doctrine ? `Respect ${doctrine} theological perspectives` : 'Use broad evangelical language'}
- ${maturityLevel === 'seeker' ? 'Use accessible language for those new to faith' : 
   maturityLevel === 'mature' ? 'Include deeper theological insights and application' : 
   'Balance foundational truth with practical application'}
- All content must be actionable, specific, and rooted in Scripture

FORMAT YOUR RESPONSE:
Use clear markdown sections with headers (##). Be specific, compassionate, and deeply practical. Remember this is part of their larger Life Coordination journey toward purpose in Christ.`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          { 
            role: "user", 
            content: contentFormat === 'assessment' 
              ? "Please provide my Life Coordination assessment with A-Z category recommendations based on my Work-Life Balance data."
              : `Generate ${contentFormat === 'all' ? 'comprehensive multi-format' : contentFormat} content for my current state and selected topic. Ensure it's personalized to my demographics and truly transformational.`
          }
        ],
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again later." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "Payment required. Please add credits to your workspace." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      throw new Error("AI gateway error");
    }

    const aiResponse = await response.json();
    const recommendations = aiResponse.choices[0].message.content;

    return new Response(
      JSON.stringify({
        userState,
        overallScore: overallScore.toFixed(1),
        recommendations,
        ratings: {
          body: bodyRating,
          spirit: spiritRating,
          soul: soulRating
        }
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Error in work-life-coordinator:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});