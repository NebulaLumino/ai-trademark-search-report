import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY || process.env.OPENAI_API_KEY || '',
  baseURL: process.env.DEEPSEEK_BASE_URL || undefined,
});

export async function POST(req: NextRequest) {
  try {
    const { markName, markType, goodsServices, jurisdictions, priorMarks } = await req.json();

    const prompt = `You are an expert trademark attorney specializing in intellectual property clearance and registration. Generate a comprehensive trademark search and clearance report.

## INPUT
- **Proposed Mark:** ${markName || 'Not specified'}
- **Mark Type:** ${markType}
- **Goods & Services:** ${goodsServices || 'Not specified'}
- **Target Jurisdictions:** ${jurisdictions || 'United States (USPTO)'}
- **Prior/Conflicting Marks to Analyze:** ${priorMarks || 'Not specified — generate analysis based on common conflicts'}

## OUTPUT FORMAT
Produce a comprehensive trademark clearance report in markdown:

### 📋 SEARCH METHODOLOGY
- Databases searched (USPTO TESS, EUIPO, Google, common law sources)
- Search strategy (exact, phonetic, semantic variants)
- Relevant Nice Classes identified
- Jurisdictions covered

### 🔍 CLEARANCE ANALYSIS
Detailed analysis of the proposed mark "${markName || 'proposed mark'}" (${markType}):

#### Likelihood of Confusion (LOC) Analysis
Using the DuPont factors (USPTO) or equivalent multi-factor test:

| Factor | Analysis | Weight |
|--------|----------|--------|
| Similarity of marks | | |
| Similarity of goods/services | | |
| Channels of trade | | |
| Sophistication of purchasers | | |
| Evidence of actual confusion | | |
| Intent to adopt | | |
| Number and nature of concurrent uses | | |

#### Similar Mark Comparison
| Cited Mark | Jurisdiction | Class | Similarity Score | LOC Risk |
|-----------|-------------|-------|-----------------|---------|
| | | | /10 | High/Med/Low |

### 📊 OVERALL RISK ASSESSMENT
| Risk Level | Description |
|-----------|-------------|
| 🔴 HIGH RISK | Likelihood of refusal — significant similarity to registered mark |
| 🟡 MEDIUM RISK | Office action likely — descriptive similarity or class overlap |
| 🟢 LOW RISK | Registrable with proper distinction |

### 🏛️ OFFICE ACTION RISK ASSESSMENT
Per jurisdiction (${jurisdictions || 'USPTO'}):
- Likelihood of refusal
- Most probable ground for rejection
- Responses/amendments typically available
- Deadlines and response requirements

### 🔄 REBRANDING / MODIFICATION SUGGESTIONS
If risk is elevated, suggest:
- Slogans or design modifications
- Product line narrowing to avoid conflict
- Disclaimers that may resolve likelihood of confusion
- Consent agreements (if prior mark owner willing)
- Alternative name suggestions

### 📝 FILING STRATEGY
Recommended approach for ${jurisdictions || 'USPTO'}:
1. **Filing Basis:** Use-based vs. Intent-to-Use
2. **Specimen Strategy:** How to demonstrate use in commerce
3. **Prosecution Timeline:** Expected examination timeline
4. **Post-Registration:** Maintenance requirements and renewal strategy
5. **International:** Madrid Protocol considerations for multi-jurisdiction filing

### ⚖️ LEGAL DISCLAIMER
Notice that this is an informational analysis, not a legal opinion. Trademark clearance requires a comprehensive professional search. Consult a licensed trademark attorney in the relevant jurisdiction.

---

IMPORTANT: Use general trademark law principles. Do not fabricate specific prior marks. Analyze the proposed mark's registrability using standard legal frameworks.`;

    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.4,
      max_tokens: 4000,
    });

    const output = completion.choices[0]?.message?.content || 'No output generated.';
    return NextResponse.json({ output });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Generation failed' }, { status: 500 });
  }
}
