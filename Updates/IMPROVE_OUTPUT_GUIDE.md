# HOW TO REMOVE GROUNDING SOURCES & IMPROVE OUTPUT QUALITY

## 🎯 Problem
Your AI shows "Grounding sources" with links like in your screenshot. You want clean, conversational responses.

## ✅ Solution: Filter Response + Add System Instructions

---

## METHOD 1: Filter Out Grounding Metadata (Essential)

### JavaScript Implementation:

```javascript
async function sendMessageToAI(userMessage) {
    const endpoint = 'https://global-aiplatform.googleapis.com/v1/projects/ekram-bot/locations/global/publishers/google/models/gemini-2.5-flash-lite:generateContent';

    const payload = {
        contents: [{
            role: 'user',
            parts: [{ text: userMessage }]
        }],
        tools: [{
            retrieval: {
                vertexRagStore: {
                    ragResources: [{
                        ragCorpus: 'projects/ekram-bot/locations/asia-south1/ragCorpora/website-data-corpus'
                    }]
                }
            }
        }],
        generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 2048,
        }
    };

    const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': 'YOUR_API_KEY'
        },
        body: JSON.stringify(payload)
    });

    const data = await response.json();
    
    // 🔥 KEY PART: Extract ONLY text, ignore everything else
    return extractCleanText(data);
}

// 🎯 This function removes ALL grounding metadata
function extractCleanText(apiResponse) {
    if (!apiResponse.candidates || !apiResponse.candidates[0]) {
        return 'Sorry, I could not generate a response.';
    }

    const parts = apiResponse.candidates[0].content?.parts || [];
    
    // Filter to get ONLY text parts, ignore grounding_metadata and other types
    const textParts = parts
        .filter(part => part.text && !part.groundingMetadata)  // Remove grounding data
        .map(part => part.text)
        .join('');

    return textParts.trim() || 'Sorry, I could not generate a response.';
}
```

---

## METHOD 2: Add System Instructions for Better Responses

Add a `systemInstruction` to make responses more natural and conversational:

```javascript
const payload = {
    // 🔥 ADD THIS: System instructions for better output
    systemInstruction: {
        parts: [{
            text: `You are a helpful customer service assistant for EKRAM ORIGINAL, a clothing brand. 
            
Your role:
- Answer questions about EKRAM products, policies, and brand information
- Be friendly, concise, and conversational
- Never mention or cite sources - just provide the information naturally
- Keep responses under 3-4 sentences unless more detail is requested
- If you don't know something, politely say so without mentioning data sources

Style:
- Warm and welcoming tone
- Direct and helpful
- No bullet points unless specifically asked
- Write like a human, not a documentation bot`
        }]
    },
    
    contents: [{
        role: 'user',
        parts: [{ text: userMessage }]
    }],
    
    tools: [{
        retrieval: {
            vertexRagStore: {
                ragResources: [{
                    ragCorpus: 'projects/ekram-bot/locations/asia-south1/ragCorpora/website-data-corpus'
                }]
            }
        }
    }],
    
    generationConfig: {
        temperature: 0.8,  // Slightly higher for more natural responses
        maxOutputTokens: 2048,
        topP: 0.95,
        topK: 40
    }
};
```

---

## METHOD 3: Complete Implementation with Both Improvements

```javascript
async function getCleanAIResponse(userMessage) {
    const endpoint = 'https://global-aiplatform.googleapis.com/v1/projects/ekram-bot/locations/global/publishers/google/models/gemini-2.5-flash-lite:generateContent';

    const payload = {
        // System instructions for natural responses
        systemInstruction: {
            parts: [{
                text: `You are EKRAM's customer service assistant. Provide helpful, friendly answers about the brand, products, and policies. Be conversational and concise. Never mention sources or documentation - just answer naturally as if you're a knowledgeable team member.`
            }]
        },
        
        contents: [{
            role: 'user',
            parts: [{ text: userMessage }]
        }],
        
        tools: [{
            retrieval: {
                vertexRagStore: {
                    ragResources: [{
                        ragCorpus: 'projects/ekram-bot/locations/asia-south1/ragCorpora/website-data-corpus'
                    }]
                }
            }
        }],
        
        generationConfig: {
            temperature: 0.8,
            maxOutputTokens: 2048,
            topP: 0.95
        }
    };

    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-goog-api-key': 'YOUR_API_KEY'
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            throw new Error(`API Error: ${response.statusText}`);
        }

        const data = await response.json();
        return extractCleanText(data);
        
    } catch (error) {
        console.error('AI Error:', error);
        return 'I apologize, but I encountered an error. Please try again.';
    }
}

// Extract ONLY the text response
function extractCleanText(apiResponse) {
    if (!apiResponse.candidates || !apiResponse.candidates[0]) {
        return 'Sorry, I could not generate a response.';
    }

    const parts = apiResponse.candidates[0].content?.parts || [];
    
    // Get only text parts, filter out grounding metadata
    const textOnly = parts
        .filter(part => {
            // Only include if it has text AND no grounding metadata
            return part.text && 
                   !part.groundingMetadata && 
                   !part.fileData &&
                   !part.executableCode;
        })
        .map(part => part.text)
        .join('');

    return textOnly.trim() || 'Sorry, I could not generate a response.';
}
```

---

## 📊 Before vs After Comparison

### ❌ BEFORE (With Sources):
```
EKRAM ORIGINAL is a clothing brand that is a legacy woven by three 
generations of women. [ℹ️][ℹ️][ℹ️] Its mission is to offer good-quality, 
affordable clothing...

Grounding sources:
1. ekram_codebase.md
```

### ✅ AFTER (Clean):
```
EKRAM ORIGINAL is a clothing brand that's been a family legacy for three 
generations of women. We focus on offering good-quality, affordable clothing 
that's unique and stylish, allowing women to express themselves confidently.
```

---

## 🎨 Additional Tips for User-Friendly Responses

### 1. Post-Process Text for Better Formatting
```javascript
function makeResponseUserFriendly(text) {
    return text
        // Remove citation markers like [1], [2], etc.
        .replace(/\[\d+\]/g, '')
        // Remove info icons
        .replace(/ℹ️/g, '')
        // Remove extra spaces
        .replace(/\s+/g, ' ')
        // Trim
        .trim();
}

// Use it:
const cleanText = extractCleanText(data);
const friendlyText = makeResponseUserFriendly(cleanText);
```

### 2. Add Personality to Responses
```javascript
function addPersonality(response) {
    // Add greeting for first message
    if (isFirstMessage) {
        return `Hi there! 👋 ${response}`;
    }
    return response;
}
```

### 3. Handle Different Response Types
```javascript
function formatResponse(text, userQuestion) {
    // If asking about products, add helpful closing
    if (userQuestion.toLowerCase().includes('product')) {
        return `${text}\n\nWould you like to know more about any specific product?`;
    }
    
    // If asking about policy, be reassuring
    if (userQuestion.toLowerCase().includes('return') || 
        userQuestion.toLowerCase().includes('policy')) {
        return `${text}\n\nLet me know if you have any other questions!`;
    }
    
    return text;
}
```

---

## 🔧 Testing Your Implementation

Test with these questions to ensure clean output:

1. ✅ "What is EKRAM Original?"
   Expected: Clean brand description, no sources

2. ✅ "Tell me about your return policy"
   Expected: Policy info without citation links

3. ✅ "What products do you sell?"
   Expected: Natural product description

4. ✅ "Who are you?"
   Expected: Friendly introduction as EKRAM assistant

---

## 🚨 Common Mistakes to Avoid

1. ❌ **Don't just hide sources in UI** - Filter them in the API response
2. ❌ **Don't use all parts** - Some contain metadata
3. ❌ **Don't ignore system instructions** - They guide response style
4. ❌ **Don't set temperature too low** - Use 0.7-0.8 for natural conversation

---

## 📝 Complete Example for Your VS Code Prompt

```
Please modify my chatbot to use this Vertex AI implementation:

1. API Endpoint: https://global-aiplatform.googleapis.com/v1/projects/ekram-bot/locations/global/publishers/google/models/gemini-2.5-flash-lite:generateContent

2. Add systemInstruction to make responses conversational and hide sources

3. Use this filter to extract ONLY text:
   parts.filter(part => part.text && !part.groundingMetadata)

4. Configuration:
   - Project: ekram-bot
   - Model: gemini-2.5-flash-lite
   - RAG Corpus: projects/ekram-bot/locations/asia-south1/ragCorpora/website-data-corpus
   - Temperature: 0.8
   - Max tokens: 2048

5. Remove all grounding metadata from responses - users should only see clean, natural text.
```

---
