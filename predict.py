
import os
import json
import numpy as np
import tensorflow as tf
from PIL import Image

# Project paths
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

MODEL_PATH = os.path.join(
    BASE_DIR, "models", "krishi_vision.tflite"
)

CLASS_PATH = os.path.join(
    BASE_DIR, "models", "class_names.json"
)

# Load disease classes
with open(CLASS_PATH, "r") as file:
    CLASS_NAMES = json.load(file)

# Load TensorFlow Lite model
interpreter = tf.lite.Interpreter(
    model_path=MODEL_PATH
)

interpreter.allocate_tensors()

input_details = interpreter.get_input_details()
output_details = interpreter.get_output_details()


def predict_disease(image_path):

    # Open and resize image
    image = Image.open(image_path).convert("RGB")
    image = image.resize((224, 224))

    # Convert image to NumPy array
    image_array = np.array(image, dtype=np.float32)

    # MobileNetV2 preprocessing: scale pixels to -1 to +1
    image_array = tf.keras.applications.mobilenet_v2.preprocess_input(
        image_array
    )

    # Add batch dimension
    image_array = np.expand_dims(image_array, axis=0)

    # Run prediction
    interpreter.set_tensor(
        input_details[0]["index"],
        image_array.astype(input_details[0]["dtype"])
    )

    interpreter.invoke()

    predictions = interpreter.get_tensor(
        output_details[0]["index"]
    )[0]

    # Find highest probability
    predicted_index = int(np.argmax(predictions))

    disease_name = CLASS_NAMES[predicted_index]
    confidence = float(predictions[predicted_index])

    return {
        "success": True,
        "disease": disease_name,
        "confidence": round(confidence * 100, 2)
    }
