# app.py (Original code mein changes)
from flask import Flask, request, jsonify
from services.translator import TranslatorService   # <-- Import from naye folder se

app = Flask(__name__)

@app.route('/chat', methods=['POST'])
def chat():
    user_input = request.json.get('message', '')
    original_lang = TranslatorService.detect_language(user_input)

    # Step 1: Translate user input to English
    english_text = TranslatorService.to_english(user_input)

    # Step 2: Process with your AI or logic (English mein response generate karo)
    ai_response = your_chatbot_logic(english_text)   # Replace with your function

    # Step 3: Translate back to user's language
    final_response = TranslatorService.from_english(ai_response, target_lang=original_lang)

    return jsonify({'reply': final_response, 'detected_lang': original_lang})