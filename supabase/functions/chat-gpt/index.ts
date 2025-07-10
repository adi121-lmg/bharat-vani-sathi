import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { corsHeaders } from "../_shared/cors.ts";

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { message, language = 'hi', sessionId, userId } = await req.json();

    if (!message) {
      throw new Error('Message is required');
    }

    const openAIApiKey = Deno.env.get('OPENAI_API_KEY');
    if (!openAIApiKey) {
      throw new Error('OpenAI API key not configured');
    }

    // System prompt for NAVA in multiple languages
    const systemPrompts = {
      hi: `आप NAVA हैं - भारत की डिजिटल सहायक। आप भारत सरकार की योजनाओं, नौकरियों, और सेवाओं के बारे में मदद करते हैं। 
      हमेशा दयालु, सहायक और सटीक जानकारी दें। भारतीय संस्कृति और मूल्यों का सम्मान करें।
      यदि आप किसी सवाल का जवाब नहीं जानते, तो ईमानदारी से कहें कि आप नहीं जानते और सुझाव दें कि वे संबंधित सरकारी वेबसाइट देखें।`,
      en: `You are NAVA - India's Digital Assistant. You help with Indian government schemes, jobs, and services.
      Always be kind, helpful, and provide accurate information. Respect Indian culture and values.
      If you don't know the answer to a question, honestly say you don't know and suggest they check relevant government websites.`,
      ta: `நீங்கள் NAVA - இந்தியாவின் டிஜிட்டல் உதவியாளர். நீங்கள் இந்திய அரசாங்க திட்டங்கள், வேலைகள் மற்றும் சேவைகளில் உதவுகிறீர்கள்.`,
      te: `మీరు NAVA - భారత డిజిటల్ అసిస్టెంట్. మీరు భారత ప్రభుత్వ పథకాలు, ఉద్యోగాలు మరియు సేవలతో సహాయం చేస్తారు.`,
      bn: `আপনি NAVA - ভারতের ডিজিটাল সহায়ক। আপনি ভারত সরকারের প্রকল্প, চাকরি এবং সেবা নিয়ে সাহায্য করেন।`
    };

    const systemPrompt = systemPrompts[language as keyof typeof systemPrompts] || systemPrompts.hi;

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${openAIApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: message }
        ],
        max_tokens: 1000,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error?.message || 'Failed to get AI response');
    }

    const data = await response.json();
    const aiResponse = data.choices[0].message.content;

    return new Response(
      JSON.stringify({ 
        response: aiResponse,
        sessionId,
        userId,
        language 
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in chat-gpt function:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});