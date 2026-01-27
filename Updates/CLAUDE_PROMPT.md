# PROMPT FOR CLAUDE IN VS CODE

Copy and paste this prompt to Claude Sonnet in your VS Code:

---

I have an existing chatbot UI that currently redirects to WhatsApp API. I need you to modify it to use Google Vertex AI with RAG Engine instead. Here are the exact configuration details:

**Vertex AI Configuration:**
- Project ID: `ekram-bot`
- Model: `gemini-2.5-flash-lite`
- API Endpoint Location: `global`
- API Key: `[YOU NEED TO GET THIS FROM GOOGLE CLOUD CONSOLE]`

**RAG Engine Configuration:**
- Corpus Name: `website-data-corpus`
- Corpus Location: `asia-south1`
- Full Corpus Resource Path: `projects/ekram-bot/locations/asia-south1/ragCorpora/website-data-corpus`

**API Endpoint:**
```
https://global-aiplatform.googleapis.com/v1/projects/ekram-bot/locations/global/publishers/google/models/gemini-2.5-flash-lite:generateContent
```

**Request Payload Structure:**
The API call should include:
1. User message in the contents array
2. RAG retrieval tool configured with the corpus path above
3. Temperature: 0.7
4. Max tokens: 2048

**Important Requirements:**
1. Extract ONLY the text response from the API - ignore grounding sources/metadata
2. Do NOT display "Grounding sources" or reference links in the UI
3. Show a typing indicator while waiting for response
4. Handle errors gracefully
5. Keep the API key secure (use environment variable or backend)

**Response Processing:**
From the API response, extract only:
```javascript
data.candidates[0].content.parts
  .filter(part => part.text)
  .map(part => part.text)
  .join('')
```

Ignore any parts that contain grounding metadata or source citations.

Please modify my existing chatbot code to integrate this Vertex AI setup. If you need to see my current code first, let me know.

---

# HOW TO GET YOUR API KEY

Before running the prompt above, you need to get your API key:

1. In Google Cloud Console, click "Get API key" in the left sidebar (you can see it in your screenshots)
2. Either create a new API key or copy an existing one
3. Save it securely - you'll need to add it to your code

Option A: Add directly in code (quick but less secure):
```javascript
const API_KEY = 'your-actual-api-key-here';
```

Option B: Use environment variable (recommended):
Create a .env file:
```
VERTEX_AI_API_KEY=your-actual-api-key-here
```

---

# ALTERNATIVE: READY-TO-USE CODE SNIPPET

If you want to give Claude the actual implementation code, use this prompt instead:

---

Replace my WhatsApp API integration with this Vertex AI + RAG Engine implementation:

```javascript
// Configuration
const CONFIG = {
    projectId: 'ekram-bot',
    location: 'global',
    model: 'gemini-2.5-flash-lite',
    apiKey: 'YOUR_API_KEY_HERE', // Replace with actual key
    corpusPath: 'projects/ekram-bot/locations/asia-south1/ragCorpora/website-data-corpus'
};

// Function to call Vertex AI with RAG
async function sendMessageToAI(userMessage) {
    const endpoint = `https://${CONFIG.location}-aiplatform.googleapis.com/v1/projects/${CONFIG.projectId}/locations/${CONFIG.location}/publishers/google/models/${CONFIG.model}:generateContent`;

    const payload = {
        contents: [{
            role: 'user',
            parts: [{ text: userMessage }]
        }],
        tools: [{
            retrieval: {
                vertexRagStore: {
                    ragResources: [{
                        ragCorpus: CONFIG.corpusPath
                    }]
                }
            }
        }],
        generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 2048,
        }
    };

    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-goog-api-key': CONFIG.apiKey
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            throw new Error(`API Error: ${response.statusText}`);
        }

        const data = await response.json();
        
        // Extract ONLY text, ignore grounding sources
        if (data.candidates && data.candidates[0]?.content?.parts) {
            const textOnly = data.candidates[0].content.parts
                .filter(part => part.text)
                .map(part => part.text)
                .join('');
            
            return textOnly || 'Sorry, I could not generate a response.';
        }
        
        return 'Sorry, I could not generate a response.';
    } catch (error) {
        console.error('AI Error:', error);
        return `Error: ${error.message}`;
    }
}

// Replace your existing message handler with:
async function handleUserMessage(message) {
    // Show typing indicator
    showTypingIndicator();
    
    // Get AI response
    const aiResponse = await sendMessageToAI(message);
    
    // Hide typing indicator
    hideTypingIndicator();
    
    // Display response (without sources)
    displayMessage(aiResponse, 'bot');
}
```

Please integrate this into my existing chatbot UI code, replacing the WhatsApp redirect functionality.

---
