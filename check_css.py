import sys

def find_hidden_chars(filename):
    try:
        with open(filename, 'rb') as f:
            content = f.read()
            for i, byte in enumerate(content):
                if byte > 127:
                    print(f"Non-ASCII byte {byte} at position {i}")
            
            # Check for specific invalid code points if decoded
            # But "Invalid code point" from Vite/Tailwind usually refers to a Unicode character.
            # 10565150 is 0xA1361E which is quite high.
            
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    find_hidden_chars(sys.argv[1])
