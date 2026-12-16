import urllib.request
import urllib.parse
import json
import time

queries = [
    'Paneer Butter Masala', 'Dal Makhani', 'Chana Masala', 'Malai Kofta', 'Palak Paneer', 'Kadai Paneer', 'Aloo Gobi', 'Mix Veg Curry', 'Bhindi Masala', 'Rajma Masala',
    'Masala Dosa', 'Idli', 'Vada', 'Rava Dosa', 'Uttapam', 'Mysore Dosa', 'Paper Dosa', 'Pongal food', 'Lemon Rice', 'Curd Rice',
    'Naan bread', 'Butter Naan', 'Garlic Naan', 'Tandoori Roti', 'Roti', 'Missi Roti', 'Lachha Paratha', 'Aloo Paratha', 'Paneer Paratha', 'Roomali Roti',
    'Gulab Jamun', 'Rasgulla', 'Rasmalai', 'Gajar Ka Halwa', 'Halwa', 'Kheer', 'Vanilla Ice Cream', 'Chocolate Brownie', 'Kulfi', 'Jalebi',
    'Lassi drink', 'Salted Lassi', 'Mango Lassi', 'Lime Soda', 'Masala Chai', 'Filter Coffee', 'Cold Coffee', 'Virgin Mojito', 'Jaljeera', 'Buttermilk',
    'Veg Manchurian', 'Chilli Paneer', 'Hakka Noodles', 'Fried Rice', 'Schezwan Noodles', 'Gobi Manchurian', 'Spring Rolls', 'Mushroom dish', 'Sweet Corn Soup', 'Hot and Sour Soup'
]

results = []
for q in queries:
    try:
        url = f"https://unsplash.com/napi/search/photos?query={urllib.parse.quote(q)}&per_page=1"
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        response = urllib.request.urlopen(req)
        data = json.loads(response.read().decode('utf-8'))
        if data['results']:
            results.append(data['results'][0]['urls']['small'])
        else:
            # Fallback generic image
            results.append("https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400")
    except Exception as e:
        results.append("https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400")
    time.sleep(0.2)

with open('frontend/image_urls.json', 'w') as f:
    json.dump(results, f)
