# EKRAM CHATBOT - VERTEX AI CONFIGURATION REFERENCE

## 🔑 Essential Configuration Values

### Google Cloud Project
```
Project ID: ekram-bot
Region: global (for API endpoint)
```

### Vertex AI Model
```
Model Name: gemini-2.5-flash-lite
Model String: gemini-2.5-flash-lite
Temperature: 0.7
Max Tokens: 2048
```

### RAG Engine Corpus
```
Corpus Name: website-data-corpus
Corpus Location: asia-south1
Full Resource Path: projects/ekram-bot/locations/asia-south1/ragCorpora/website-data-corpus
```

### API Endpoint
```
https://global-aiplatform.googleapis.com/v1/projects/ekram-bot/locations/global/publishers/google/models/gemini-2.5-flash-lite:generateContent
```

### API Authentication
```
Header: x-goog-api-key
Value: [GET FROM GOOGLE CLOUD CONSOLE → "Get API key"]
```

---

## 📋 Complete API Request Example

```javascript
const apiRequest = {
  method: 'POST',
  url: 'https://global-aiplatform.googleapis.com/v1/projects/ekram-bot/locations/global/publishers/google/models/gemini-2.5-flash-lite:generateContent',
  headers: {
    'Content-Type': 'application/json',
    'x-goog-api-key': 'YOUR_API_KEY'
  },
  body: {
    contents: [
      {
        role: 'user',
        parts: [{ text: 'Your question here' }]
      }
    ],
    tools: [
      {
        retrieval: {
          vertexRagStore: {
            ragResources: [
              {
                ragCorpus: 'projects/ekram-bot/locations/asia-south1/ragCorpora/website-data-corpus'
              }
            ]
          }
        }
      }
    ],
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 2048
    }
  }
};
```

---

## 🎯 Response Processing (Hide Grounding Sources)

```javascript
// Extract ONLY the text response
function extractTextOnly(apiResponse) {
  if (apiResponse.candidates && apiResponse.candidates[0]?.content?.parts) {
    return apiResponse.candidates[0].content.parts
      .filter(part => part.text)  // Only text parts
      .map(part => part.text)
      .join('');
  }
  return 'No response generated';
}
```

---

## ⚡ Quick Integration Checklist

- [ ] Get API key from Google Cloud Console
- [ ] Copy the API request structure above
- [ ] Replace WhatsApp API call with Vertex AI call
- [ ] Use the extractTextOnly function to hide sources
- [ ] Add error handling for API failures
- [ ] Test with sample questions about EKRAM brand

---

## 🔒 Security Best Practices

### Option 1: Environment Variable (Recommended)
```javascript
// .env file
VERTEX_AI_API_KEY=your-key-here

// In code
const apiKey = process.env.VERTEX_AI_API_KEY;
```

### Option 2: Backend Proxy (Most Secure)
```javascript
// Frontend calls your backend
fetch('/api/chat', {
  method: 'POST',
  body: JSON.stringify({ message: userMessage })
});

// Backend handles API key
// (see server.js for implementation)
```

### Option 3: Direct in Code (Quick Testing Only)
```javascript
const apiKey = 'your-key-here'; // NOT recommended for production
```

---

## 🧪 Test Your Integration

Try these test questions:
1. "What is EKRAM Original?"
2. "Tell me about your brand mission"
3. "What products do you offer?"
4. "What is your return policy?"

Expected: Clean text responses without "Grounding sources" or citations

---

## 📞 Need Help?

Common Issues:
1. **403 Forbidden**: Check API key is correct
2. **404 Not Found**: Verify corpus path and project ID
3. **Sources showing**: Use the extractTextOnly function
4. **Slow responses**: Normal for first RAG query (indexing)

---
