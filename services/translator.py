# services/translator.py
from deep_translator import GoogleTranslator
import langdetect

class TranslatorService:
    """Handles automatic language detection and translation."""
    @staticmethod
    def to_english(text):
        # Detect language (e.g. 'ur' for Urdu, 'hi' for Hindi, 'sd' for Sindhi)
        src_lang = langdetect.detect(text)
        if src_lang == 'en':
            return text
        return GoogleTranslator(source=src_lang, target='en').translate(text)

    @staticmethod
    def from_english(text, target_lang):
        # Wapas user ki language mein convert karna
        if target_lang == 'en':
            return text
        return GoogleTranslator(source='en', target=target_lang).translate(text)

    @staticmethod
    def detect_language(text):
        return langdetect.detect(text)