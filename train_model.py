import os
import json
import numpy as np
import pandas as pd
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt

def model_logistik(V, t, r, K):
    return r * V * (1.0 - (V / K))

def euler_method(func, y0, t0, t_end, h, params):
    t_points = [t0]
    y_points = [y0]
    t, y = t0, y0
    while t < t_end - 1e-9:
        step = min(h, t_end - t)
        slope = func(y, t, *params)
        y = y + step * slope
        t = t + step
        t_points.append(round(t, 4))
        y_points.append(y)
    return np.array(t_points), np.array(y_points)

if __name__ == '__main__':
    base = os.path.dirname(__file__)
    df = pd.read_csv(os.path.join(base, 'data', 'dataset.csv'))
    t_actual = df['day'].values
    v_actual = df['views_million'].values
    r, K, V0, h = 0.28, 15.0, float(v_actual[0]), 1.0

    t_e, v_e = euler_method(model_logistik, V0, 0.0, float(t_actual[-1]), h, (r, K))
    v_interp = np.interp(t_actual, t_e, v_e)
    mse = float(np.mean((v_actual - v_interp) ** 2))
    mae = float(np.mean(np.abs(v_actual - v_interp)))

    os.makedirs(os.path.join(base, 'model'), exist_ok=True)
    with open(os.path.join(base, 'model', 'euler_model.json'), 'w', encoding='utf-8') as f:
        json.dump({
            'model_name': 'Logistic Growth ODE - Pure Euler Method',
            'optimal_params': {'r': r, 'K': K, 'V0': V0, 'h_default': h},
            'metrics': {'mse': round(mse, 5), 'mae': round(mae, 5)}
        }, f, indent=2)
    print(f'Done! MSE={mse:.5f}, MAE={mae:.5f}')
