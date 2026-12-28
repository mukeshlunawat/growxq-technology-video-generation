# Builds the practice folder: 40 made-up client files with messy names, one duplicate bill, one car-seat receipt photo.
# Every vendor, person and number here is invented. Run: python scripts/make-files.py
import json, os, random, shutil
from PIL import Image, ImageDraw, ImageFont, ImageFilter

random.seed(7)
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "demo", "Client files")
shutil.rmtree(OUT, ignore_errors=True)
os.makedirs(OUT, exist_ok=True)

def font(size, bold=False):
    return ImageFont.truetype("C:/Windows/Fonts/" + ("arialbd.ttf" if bold else "arial.ttf"), size)

CLIENT = "Meridian Traders (sample client)"
NOTE = "Practice document. All names and figures are made up."

def money(v):
    return "Rs. {:,.2f}".format(v)

def page(vendor, kind, ref, date, lines, accent):
    im = Image.new("RGB", (1000, 1300), "white")
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, 1000, 26], fill=accent)
    d.text((70, 80), vendor, font=font(46, True), fill=(15, 15, 18))
    d.text((70, 150), kind.upper(), font=font(30, True), fill=accent)
    d.text((70, 215), "Number: " + ref, font=font(28), fill=(60, 60, 66))
    d.text((70, 258), "Date: " + date, font=font(28), fill=(60, 60, 66))
    d.text((70, 301), "To: " + CLIENT, font=font(28), fill=(60, 60, 66))
    d.line([70, 370, 930, 370], fill=(200, 200, 200), width=3)
    y = 410
    total = 0
    for label, amount in lines:
        d.text((70, y), label, font=font(30), fill=(30, 30, 34))
        d.text((930, y), money(amount), font=font(30), fill=(30, 30, 34), anchor="ra")
        total += amount
        y += 62
    d.line([70, y + 20, 930, y + 20], fill=(200, 200, 200), width=3)
    d.text((70, y + 55), "TOTAL", font=font(36, True), fill=(15, 15, 18))
    d.text((930, y + 55), money(total), font=font(36, True), fill=(15, 15, 18), anchor="ra")
    d.text((70, 1220), NOTE, font=font(22), fill=(130, 130, 136))
    return im, round(total, 2)

def statement(bank, month, rows):
    im = Image.new("RGB", (1000, 1300), "white")
    d = ImageDraw.Draw(im)
    d.text((70, 70), bank, font=font(44, True), fill=(20, 40, 90))
    d.text((70, 135), "Account statement, " + month, font=font(30), fill=(60, 60, 66))
    d.text((70, 178), "Account holder: " + CLIENT, font=font(28), fill=(60, 60, 66))
    y = 260
    for date, what, amt in rows:
        d.text((70, y), date, font=font(26), fill=(30, 30, 34))
        d.text((280, y), what, font=font(26), fill=(30, 30, 34))
        d.text((930, y), money(amt), font=font(26), fill=(30, 30, 34), anchor="ra")
        y += 52
    d.text((70, 1220), NOTE, font=font(22), fill=(130, 130, 136))
    return im

def letter(sender, date, subject, body):
    im = Image.new("RGB", (1000, 1300), "white")
    d = ImageDraw.Draw(im)
    d.text((70, 80), sender, font=font(40, True), fill=(15, 15, 18))
    d.text((70, 150), date, font=font(28), fill=(60, 60, 66))
    d.text((70, 230), "To: " + CLIENT, font=font(28), fill=(60, 60, 66))
    d.text((70, 300), "Subject: " + subject, font=font(30, True), fill=(15, 15, 18))
    y = 380
    for line in body:
        d.text((70, y), line, font=font(28), fill=(40, 40, 44))
        y += 48
    d.text((70, 1220), NOTE, font=font(22), fill=(130, 130, 136))
    return im

BILLS = [
    ("Northgate Power Supply", "Electricity charges", 6000, 14000), ("Bluewave Internet", "Office broadband", 1200, 3200),
    ("Kite Courier Services", "Courier charges", 400, 2600), ("Paperline Stationers", "Office stationery", 900, 5400),
    ("Sunrise Water Co.", "Drinking water cans", 500, 1500), ("Harbor Cleaning Co.", "Housekeeping", 3000, 7000),
    ("Quill Print House", "Printing and binding", 1500, 6500), ("Cedar Facility Rentals", "Office rent", 45000, 45000),
    ("Lumen Software Labs", "Software subscription", 2400, 9800), ("Trailhead Cabs", "Local travel", 300, 1900),
]
RECEIPTS = [
    ("Green Leaf Cafe", "Team lunch"), ("Metro Fuel Point", "Fuel"), ("Corner Tools Store", "Repairs material"),
    ("Saffron Tiffin House", "Client refreshments"), ("City Parking Bay", "Parking"), ("Pinewood Pharmacy", "First aid supplies"),
]
ACCENTS = [(0, 120, 95), (30, 70, 160), (170, 60, 40), (110, 60, 140), (40, 40, 48)]

def day(i):
    n = 1 + (i * 7) % 28
    return "%02d Dec 2026" % n, "2026-12-%02d" % n

MESSY = ["final.pdf", "final_new.pdf", "scan0007.pdf", "scan0008.pdf", "scan0009.pdf", "doc(1).pdf", "doc(2).pdf", "untitled.pdf",
         "IMG_4471.jpg", "IMG_4472.jpg", "IMG_4480.jpg", "IMG_4491.jpg", "WhatsApp Image 1.jpg", "WhatsApp Image 2.jpg",
         "new doc.pdf", "new doc 2.pdf", "bill.pdf", "bill copy.pdf", "scan0012.pdf", "scan0015.pdf", "scan0021.pdf",
         "attachment.pdf", "attachment (3).pdf", "0001.pdf", "0002.pdf", "misc.pdf", "please check.pdf", "Dec.pdf",
         "Dec (2).pdf", "receipt.jpg", "receipt new.jpg", "IMG_4502.jpg", "IMG_4503.jpg", "scan0033.pdf", "scan0034.pdf",
         "send this.pdf", "latest.pdf", "latest_1.pdf", "photo.jpg"]
# 39 names here; the car-seat photo is the 40th file.

pdfs = [n for n in MESSY if n.endswith(".pdf")]
jpgs = [n for n in MESSY if n.endswith(".jpg")]
truth = []

THUMBS = []
PUB = os.path.join(ROOT, 'public', 'docs')
os.makedirs(PUB, exist_ok=True)
def thumb(im, name):
    t = im.convert('RGB'); t.thumbnail((600, 750)); f = 'd%02d.jpg' % len(THUMBS); t.save(os.path.join(PUB, f), quality=88); THUMBS.append({'img': 'docs/' + f, 'name': name})

def save(im, name):
    thumb(im, name)
    path = os.path.join(OUT, name)
    if name.endswith(".jpg"):
        # a phone photo: slight tilt on a desk
        desk = Image.new("RGB", (1200, 1500), (150 + random.randint(-20, 20), 120, 92))
        r = im.rotate(random.uniform(-3, 3), expand=True, fillcolor=desk.getpixel((0, 0)))
        desk.paste(r, ((1200 - r.width) // 2, (1500 - r.height) // 2))
        desk.save(path, quality=88)
    else:
        im.save(path, "PDF", resolution=120)

# 22 bills (PDF)
k = 0
for i in range(22):
    vendor, what, lo, hi = BILLS[i % len(BILLS)]
    date, iso = day(i)
    amt = float(random.randrange(lo, hi + 1, 50))
    im, total = page(vendor, "Tax invoice", "INV-%04d" % (2100 + i * 13), date, [(what, amt)], ACCENTS[i % 5])
    name = pdfs[k]; k += 1
    save(im, name)
    truth.append({"file": name, "type": "Bill", "vendor": vendor, "date": iso, "amount": total})
    if i == 3:
        dup_im, dup = im, dict(truth[-1])
# the duplicate: the same bill again under another name
name = pdfs[k]; k += 1
save(dup_im, name)
truth.append(dict(dup, file=name, duplicate_of=dup["file"]))
# 11 receipts (photos)
for i in range(11):
    vendor, what = RECEIPTS[i % len(RECEIPTS)]
    date, iso = day(i + 22)
    amt = float(random.randrange(150, 2900, 10))
    im, total = page(vendor, "Cash receipt", "R-%05d" % (7300 + i * 41), date, [(what, amt)], ACCENTS[(i + 2) % 5])
    save(im, jpgs[i])
    truth.append({"file": jpgs[i], "type": "Receipt", "vendor": vendor, "date": iso, "amount": total})
# 3 bank statements
for i, month in enumerate(["October 2026", "November 2026", "December 2026"]):
    rows = [("%02d %s" % (2 + j * 2, month[:3]), random.choice([b[0] for b in BILLS]), float(random.randrange(500, 20000, 50))) for j in range(14)]
    name = pdfs[k]; k += 1
    save(statement("Lakeside Cooperative Bank", month, rows), name)
    truth.append({"file": name, "type": "Bank statement", "vendor": "Lakeside Cooperative Bank", "date": month, "amount": None})
# 2 letters
for sender, subject, body in [
    ("Cedar Facility Rentals", "Rent revision from January", ["Dear team,", "The monthly rent changes from 1 January 2027.", "Please update your records.", "", "Regards, Accounts desk"]),
    ("Lumen Software Labs", "Subscription renewal", ["Hello,", "Your subscription renews next month.", "No action is needed today.", "", "Regards, Billing team"]),
]:
    name = pdfs[k]; k += 1
    save(letter(sender, "18 Dec 2026", subject, body), name)
    truth.append({"file": name, "type": "Letter", "vendor": sender, "date": "2026-12-18", "amount": None})
# leftovers (if any) become further bills
for n in pdfs[k:]:
    im, total = page("Kite Courier Services", "Tax invoice", "INV-%04d" % random.randint(3000, 3999), "29 Dec 2026", [("Courier charges", float(random.randrange(400, 2600, 50)))], ACCENTS[0])
    save(im, n)
    truth.append({"file": n, "type": "Bill", "vendor": "Kite Courier Services", "date": "2026-12-29", "amount": total})

# the car-seat photo: a crumpled, slightly faded receipt on dark woven fabric
seat = Image.new("RGB", (1500, 1100), (34, 36, 42))
d = ImageDraw.Draw(seat)
for y in range(0, 1100, 6):
    for x in range(0, 1500, 6):
        c = 30 + random.randint(0, 26) + (8 if (x // 6 + y // 6) % 2 else 0)
        d.rectangle([x, y, x + 4, y + 4], fill=(c, c + 2, c + 8))
for x in (300, 1180):
    d.line([x, 0, x + 40, 1100], fill=(16, 17, 21), width=14)
    d.line([x + 22, 0, x + 62, 1100], fill=(92, 94, 104), width=3)
slip = Image.new("RGBA", (520, 860), (243, 239, 228, 255))
s = ImageDraw.Draw(slip)
ink = (72, 70, 66)
s.text((260, 60), "METRO FUEL POINT", font=font(36, True), fill=ink, anchor="ma")
s.text((260, 112), "Cash receipt  R-08812", font=font(26), fill=ink, anchor="ma")
s.text((60, 210), "Date: 21 Dec 2026", font=font(28), fill=ink)
s.text((60, 265), "Fuel", font=font(28), fill=ink)
s.line([60, 345, 460, 345], fill=ink, width=2)
s.text((60, 390), "TOTAL", font=font(40, True), fill=ink)
s.text((460, 450), "Rs. 2,180.00", font=font(46, True), fill=ink, anchor="ra")
s.text((260, 760), "Practice document, made up", font=font(22), fill=(140, 136, 128), anchor="ma")
for _ in range(14):
    y = random.randint(0, 860)
    s.line([0, y, 520, y + random.randint(-60, 60)], fill=(225, 220, 208), width=2)
slip = slip.rotate(-13, expand=True, resample=Image.BICUBIC)
shadow = Image.new("RGBA", slip.size, (0, 0, 0, 0))
shadow.paste((0, 0, 0, 150), mask=slip.split()[3])
shadow = shadow.filter(ImageFilter.GaussianBlur(18))
seat.paste(shadow, (500, 110), shadow)
seat.paste(slip, (470, 80), slip)
seat.save(os.path.join(OUT, "IMG_car.jpg"), quality=88)
thumb(seat, "IMG_car.jpg")
json.dump(THUMBS, open(os.path.join(ROOT, "src", "docs.json"), "w"))
truth.append({"file": "IMG_car.jpg", "type": "Receipt", "vendor": "Metro Fuel Point", "date": "2026-12-21", "amount": 2180.0})

json.dump(truth, open(os.path.join(ROOT, "demo", "answer-key.json"), "w"), indent=1)
spend = sum(t["amount"] for t in truth if t["amount"] and "duplicate_of" not in t)
print(len(os.listdir(OUT)), "files; total without the duplicate", spend, "; duplicate", dup["file"], dup["amount"])
