from predict import predict_disease

image_path = "test_leaf.jpg"

result = predict_disease(image_path)

print("\n===== KRISHI VISION AI =====")
print("Prediction:", result["disease"])
print("Confidence:", result["confidence"], "%")