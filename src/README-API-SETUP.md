# BioQuest ChatGPT API Setup Guide

BioQuest uses the OpenAI ChatGPT API to provide intelligent grading and feedback for Free Response Questions (FRQs). This guide will help you set up API access.

## Environment Variable Setup

The ChatGPT service automatically detects your build environment and looks for API keys in the appropriate format:

### For Vite (Recommended)
1. Get your OpenAI API key from [OpenAI Platform](https://platform.openai.com/api-keys)
2. Create a `.env.local` file in your project root:
   ```
   VITE_OPENAI_API_KEY=your_openai_api_key_here
   ```

### For Create React App
1. Get your OpenAI API key from [OpenAI Platform](https://platform.openai.com/api-keys)
2. Create a `.env.local` file in your project root:
   ```
   REACT_APP_OPENAI_API_KEY=your_openai_api_key_here
   ```

### For Other Build Systems
1. Set the environment variable during build:
   ```
   OPENAI_API_KEY=your_openai_api_key_here
   ```

### Important Security Notes
- **Never commit API keys** to version control
- Add `.env.local` to your `.gitignore` file
- Environment variables with these prefixes are exposed to the browser:
  - `VITE_` (for Vite)
  - `REACT_APP_` (for Create React App)

## Fallback Behavior

If no API key is configured, BioQuest automatically uses intelligent mock responses that:
- Analyze response length and biological terminology
- Provide realistic scoring based on content quality
- Generate appropriate feedback and suggestions
- Maintain full functionality without interruption

## Features

### AI-Powered FRQ Grading
- **Automatic scoring** (0-100 scale)
- **Understanding levels**: insufficient, sufficient, good, excellent
- **Detailed feedback** with specific suggestions
- **Subject-specific evaluation** tailored to biology concepts

### Grading Criteria
The AI evaluates responses based on:
1. **Accuracy of biological concepts** (30%)
2. **Depth of understanding** (25%)
3. **Use of proper terminology** (20%)
4. **Clarity and organization** (15%)
5. **Critical thinking demonstrated** (10%)

### Understanding Thresholds
- **Insufficient (0-59%)**: Major gaps in understanding, incorrect concepts
- **Sufficient (60-74%)**: Basic understanding with some gaps
- **Good (75-89%)**: Solid understanding with minor gaps
- **Excellent (90-100%)**: Comprehensive understanding, excellent application

## Testing Different Modes

### Mock Mode (No API Key)
```bash
# Remove or don't set any API key environment variables
# The app will automatically use intelligent mock responses
```

### API Mode (With API Key)
```bash
# Set your API key using the appropriate format for your build system
VITE_OPENAI_API_KEY="sk-your-real-api-key-here"
```

## API Usage and Costs

### Typical Usage
- **Per FRQ response**: ~300-500 tokens
- **Model used**: GPT-4 (for highest quality grading)
- **Average cost per response**: ~$0.01-0.02

### Cost Management
- Responses are only sent when user clicks "Submit for AI Grading"
- No automatic or background API calls
- Fallback system prevents functionality loss during API issues

## Privacy and Data

### Data Sent to OpenAI
- Student responses to FRQ questions
- Question context and grading criteria
- No personally identifiable information

### Data Not Sent
- User names, emails, or other personal data
- Login credentials or authentication tokens
- Progress data or grades (only current response)

## Troubleshooting

### Common Issues

1. **"API request failed" errors**
   - Check API key validity and format
   - Verify OpenAI account has credits
   - Check network connectivity
   - App will automatically fall back to mock responses

2. **Environment variables not working**
   - Ensure proper prefix (`VITE_` or `REACT_APP_`)
   - Restart development server after adding env vars
   - Check that `.env.local` is in project root

3. **Slow response times**
   - Normal for GPT-4 (5-15 seconds)
   - Loading indicators show progress
   - Consider using GPT-3.5-turbo for faster responses (modify service)

### Debug Mode
The service automatically logs errors to console. Check browser dev tools for:
```javascript
// Look for these in console:
"ChatGPT API Error: [error details]"
"Falling back to mock response"
```

## Production Deployment

### Vercel
```bash
# Set environment variable in Vercel dashboard or CLI
vercel env add VITE_OPENAI_API_KEY
```

### Netlify
```bash
# Set environment variable in Netlify dashboard
# Site settings > Environment variables
VITE_OPENAI_API_KEY=your_key_here
```

### Other Platforms
Set the environment variable using your platform's method, ensuring the correct prefix.

## Security Best Practices

1. **Use environment variables** - Never hardcode API keys
2. **Monitor usage** - Check OpenAI dashboard regularly
3. **Set usage limits** - Prevent unexpected charges
4. **Rotate keys** - Change API keys periodically
5. **Restrict domains** - Use API key restrictions when available

## Mock Response Quality

Even without an API key, BioQuest provides high-quality mock responses:

- **Intelligent analysis** of response content
- **Biological terminology detection**
- **Word count and complexity assessment**
- **Realistic scoring patterns**
- **Contextual feedback generation**

---

The app works perfectly in both modes - with or without API access!