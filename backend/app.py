from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np
import pandas as pd

app = Flask(__name__)
CORS(app) # Allows React to talk to Flask

# 1. Load Artifacts
model = joblib.load('car_price_model.pkl')
ohe = joblib.load('ohe_encoder.pkl')
feature_names = joblib.load('feature_names.pkl')
target_maps = joblib.load('target_encode_maps.pkl')

def get_tier(b):
    luxury = {'Audi', 'Bmw', 'Mercedes-Benz', 'Volvo', 'Jaguar', 'Land Rover'}
    premium = {'Toyota', 'Skoda', 'Mahindra', 'Jeep'}
    mid = {'Hyundai', 'Honda', 'Kia', 'Volkswagen'}
    if b in luxury: return 'Luxury'
    if b in premium: return 'Premium'
    if b in mid: return 'Mid'
    return 'Budget'

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.json
        # Extract and Clean
        brand = data['brand']
        model_nm = data['model'].strip().title()
        condition = data.get('condition', 'Good')
        
        # Encoding Logic
        tier = get_tier(brand)
        city_enc = target_maps['city'].get(data['city'], target_maps['global_mean'])
        brand_enc = target_maps['brand'].get(brand, target_maps['global_mean'])
        model_enc = target_maps['model'].get(model_nm, target_maps['model'].get('Other', target_maps['global_mean']))
        bm_enc = target_maps['brand_model'].get(f"{brand}_{model_nm}", target_maps['global_mean'])

        # Prepare DataFrame
        ohe_in = pd.DataFrame([[data['fuel'], data['transmission'], data['insurance'], tier]], 
                               columns=['fuel_type','transmission','insurance_validity','brand_tier'])
        ohe_df = pd.DataFrame(ohe.transform(ohe_in), columns=ohe.get_feature_names_out())
        
        num_df = pd.DataFrame([[
            data['km'], data['mileage'], data['owners'], data['age'], data['age']**2, data['km']**2,
            city_enc, brand_enc, model_enc, bm_enc
        ]], columns=['km_driven','mileage_kmpl','previous_owners','car_age','car_age_sq','km_driven_sq',
                     'city_encoded','brand_encoded','model_encoded','brand_model_encoded'])

        final = pd.concat([num_df, ohe_df], axis=1).reindex(columns=feature_names, fill_value=0)
        
        # Predict & Adjust
        raw_val = np.expm1(model.predict(final)[0])
        mult = {"Fair": 0.85, "Good": 1.0, "Excellent": 1.10}[condition]
        val = raw_val * mult

        return jsonify({
            "price": round(val, 2),
            "range": [round(val * 0.93, 2), round(val * 1.07, 2)]
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 400

if __name__ == '__main__':
    app.run(debug=True, port=5000)