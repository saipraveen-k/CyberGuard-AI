import urllib.request
import json

url = 'http://localhost:8000/predict'
data = {
    "src_ip": "192.168.1.1",
    "dst_ip": "10.0.0.1",
    "packet_size": 100,
    "protocol": "TCP"
}
req = urllib.request.Request(url, data=json.dumps(data).encode('utf-8'), headers={'Content-Type': 'application/json'})
with urllib.request.urlopen(req) as response:
    print(response.read().decode('utf-8'))
