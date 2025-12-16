import requests
def test_msg(msg):
    try:
        response = requests.post(
            "http://localhost:5000/api/v1/chat",
            json={"message": msg}
        )
        print(f"Input: {msg}")
        print(f"Reply: {response.json()['reply']}")
        print("-" * 20)
    except Exception as e:
        print(e)

test_msg("Hi there")
test_msg("I feel very sad today")
test_msg("I am anxious about work")
