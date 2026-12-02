import random
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from io import BytesIO

def generate_captcha_image(text):
    width, height = 160, 60
    image = Image.new('RGB', (width, height), color=(245, 235, 220))
    draw = ImageDraw.Draw(image)
    try:
        font = ImageFont.truetype("arial.ttf", 36)
    except IOError:
        font = ImageFont.load_default()
    for i, char in enumerate(text):
        color = (random.randint(50, 150), random.randint(20, 80), random.randint(0, 50))
        draw.text((20 + i * 30, 10), char, font=font, fill=color)
    for _ in range(5):
        x1, y1 = random.randint(0, width), random.randint(0, height)
        x2, y2 = random.randint(0, width), random.randint(0, height)
        draw.line([(x1, y1), (x2, y2)], fill=(200, 100, 50), width=2)
    for _ in range(100):
        draw.point((random.randint(0, width), random.randint(0, height)), fill=(100, 50, 20))
    image = image.filter(ImageFilter.SMOOTH)
    buffer = BytesIO()
    image.save(buffer, format="PNG")
    return buffer.getvalue()