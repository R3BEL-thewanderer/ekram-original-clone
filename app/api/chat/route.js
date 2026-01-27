import { NextResponse } from 'next/server';
import { GoogleAuth } from 'google-auth-library';
import path from 'path';

// Discovery Engine Configuration
const CONFIG = {
    projectNumber: '888892512798',
    location: 'global',
    engineId: 'ekram-rag-app_1766999192401',
    // Path to service account key
    keyFilePath: process.env.GOOGLE_APPLICATION_CREDENTIALS ||
        path.join(process.cwd(), 'service-account-key.json')
};

// Get user-friendly error message based on status code
function getUserErrorMessage(status) {
    switch (status) {
        case 403:
            return "I'm having trouble connecting. Please try again.";
        case 404:
            return "Service temporarily unavailable. Please try again.";
        case 408:
        case 504:
            return "Response taking longer than expected. Please try again.";
        default:
            return "I apologize, but I encountered an error. Please try again.";
    }
}

// Clean the response text - remove citations and metadata
function cleanResponseText(text) {
    if (!text) return text;

    return text
        // Remove citation markers like [1], [2], etc.
        .replace(/\[\d+\]/g, '')
        // Remove info icons
        .replace(/ℹ️/g, '')
        // Remove bracketed source references
        .replace(/\[source:\s*[^\]]+\]/gi, '')
        // Remove "Sources:" sections
        .replace(/Sources?:[\s\S]*$/i, '')
        // Remove extra spaces
        .replace(/\s+/g, ' ')
        .trim();
}

// Get access token using service account
async function getAccessToken() {
    const auth = new GoogleAuth({
        keyFile: CONFIG.keyFilePath,
        scopes: ['https://www.googleapis.com/auth/cloud-platform']
    });

    const client = await auth.getClient();
    const token = await client.getAccessToken();
    return token.token;
}

export async function POST(request) {
    try {
        const { message } = await request.json();

        if (!message || typeof message !== 'string') {
            return NextResponse.json(
                { error: "Please enter a valid message." },
                { status: 400 }
            );
        }

        // Get access token
        let accessToken;
        try {
            accessToken = await getAccessToken();
        } catch (authError) {
            console.error('Authentication Error:', authError);
            return NextResponse.json(
                { error: "I apologize, but I encountered an error. Please try again." },
                { status: 500 }
            );
        }

        // Discovery Engine Answer API endpoint
        const endpoint = `https://discoveryengine.googleapis.com/v1alpha/projects/${CONFIG.projectNumber}/locations/${CONFIG.location}/collections/default_collection/engines/${CONFIG.engineId}/servingConfigs/default_search:answer`;

        const payload = {
            query: {
                text: message
            },
            answerGenerationSpec: {
                ignoreAdversarialQuery: true,
                ignoreNonAnswerSeekingQuery: false,
                ignoreLowRelevantContent: true,
                promptSpec: {
                    preamble: "You are EKRAM's friendly customer service assistant. Be warm, helpful, and conversational. Never mention sources or citations. Keep answers concise (2-4 sentences) unless more detail is needed."
                },
                includeCitations: false
            },
            queryUnderstandingSpec: {
                queryRephraserSpec: {
                    disable: false
                }
            }
        };

        // Make the API call with timeout
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 30000);

        const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload),
            signal: controller.signal
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            console.error('Discovery Engine API Error:', {
                status: response.status,
                statusText: response.statusText,
                error: errorData
            });

            return NextResponse.json(
                { error: getUserErrorMessage(response.status) },
                { status: response.status }
            );
        }

        const data = await response.json();

        // Extract the answer from the response
        let answerText = '';

        if (data.answer?.answerText) {
            answerText = data.answer.answerText;
        } else if (data.answer?.answer) {
            answerText = data.answer.answer;
        } else if (typeof data.answer === 'string') {
            answerText = data.answer;
        }

        // Check for fallback/no-answer scenarios
        const noAnswerPhrases = [
            'summary could not be generated',
            'could not generate',
            'no relevant information',
            'unable to find',
            'here are some search results',
            'i don\'t have information'
        ];

        const isNoAnswer = !answerText ||
            noAnswerPhrases.some(phrase =>
                answerText.toLowerCase().includes(phrase)
            );

        if (isNoAnswer) {
            console.log('No specific answer found for query:', data);
            return NextResponse.json({
                answer: "I don't have specific information about that right now. Feel free to message us on WhatsApp for the latest updates and personalized assistance! 💬"
            });
        }

        // Clean the response
        const cleanText = cleanResponseText(answerText);

        return NextResponse.json({ answer: cleanText });

    } catch (error) {
        if (error.name === 'AbortError') {
            console.error('Discovery Engine request timed out');
            return NextResponse.json(
                { error: "Response taking longer than expected. Please try again." },
                { status: 504 }
            );
        }

        console.error('Chat API Error:', error);
        return NextResponse.json(
            { error: "I apologize, but I encountered an error. Please try again." },
            { status: 500 }
        );
    }
}
