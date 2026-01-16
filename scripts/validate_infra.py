import requests

url = "http://localhost:8080"

try:
    r = requests.get(url, timeout=3)
    if r.status_code == 200:
        print("Infrastructure is UP and UI is accessible")
    else:
        print("Service reachable but unhealthy")
except Exception as e:
    print("Infrastructure validation failed:", e)
