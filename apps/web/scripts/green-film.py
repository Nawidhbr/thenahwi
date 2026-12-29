"""The home page's film with the logo's tile in the bar's green (decisions 2026-12-29): the film was made in Google Flow with a
navy tile; every frame's tile is found by the white letter on it and its blue turned into the green of --bar, the vault and the
letter untouched. Run once, from the repository root, on the original from Flow (not in the repository), and commit the four files:
    python3 apps/web/scripts/green-film.py <original.mp4>
(needs opencv-python-headless, numpy and ffmpeg)."""
import subprocess, sys
import cv2, numpy as np

OUT = "apps/web/public/video/"
W, H = 1920, 1080
# The tile around the letter's bowl, whose top left is (860, y): from x 759 to 1161, from y - 151 to y + 251, corners of 60.
X0, X1, UP, DOWN, R = 759, 1161, 151, 251, 60

cap = cv2.VideoCapture(sys.argv[1]); frames = []
while True:
    ok, f = cap.read()
    if not ok: break
    frames.append(f)

def bowl(f):
    """The top of the letter's bowl; None while the tile is not in the picture."""
    white = (f.min(axis=2) > 205).astype(np.uint8); white[:, :900] = 0; white[:, 1020:] = 0
    n, _, st, _ = cv2.connectedComponentsWithStats(white)
    for k in range(1, n):
        x, y, w, h, a = st[k]
        if abs(x - 935) < 6 and abs(w - 50) < 6 and a > 200 and h <= 54: return y + 75  # the dot, 75 above the bowl
    # Only the tile's upper edge so far: the first even, blue row.
    row = f[:, 830:1090].astype(int); blue = (row[:, :, 0] - row[:, :, 2]); even = (np.median(blue, axis=1) > 12) & (row.std(axis=1).max(axis=1) < 9)
    at = [y for y in range(H - 6, H // 2, -1) if even[y:y + 5].all()]
    return min(at) + UP if at and even[H - 6:].all() else None

ys = [bowl(f) for f in frames]
first = next(i for i, y in enumerate(ys) if y is not None)
print("tile from frame", first, [int(y) for y in ys[first:first + 14]], "…", int(ys[-1]))

enc = [["-c:v", "libx264", "-preset", "slow", "-crf", "31", "-pix_fmt", "yuv420p", "-movflags", "+faststart", OUT + "home-intro.mp4"],
       ["-c:v", "libvpx-vp9", "-b:v", "0", "-crf", "48", "-row-mt", "1", "-pix_fmt", "yuv420p", OUT + "home-intro.webm"]]
done = []
for i, f in enumerate(frames):
    if ys[i] is not None:
        y = int(ys[i]); m = np.zeros((H, W), np.uint8); a, b = y - UP, y + DOWN
        big = np.zeros((H + 900, W), np.uint8)
        cv2.rectangle(big, (X0 + R, a), (X1 - R, b), 255, -1); cv2.rectangle(big, (X0, a + R), (X1, b - R), 255, -1)
        for cx in (X0 + R, X1 - R):
            for cy in (a + R, b - R): cv2.circle(big, (cx, cy), R, 255, -1, cv2.LINE_AA)
        m = cv2.GaussianBlur(big[:H], (0, 0), 1.0).astype(np.float32)[:, :, None] / 255
        p = f.astype(np.float32); B, G, r = p[:, :, 0], p[:, :, 1], p[:, :, 2]; d = np.maximum(B - r, 0)
        green = np.stack([G + 0.33 * d, B + 0.25 * d, r - 0.27 * d], axis=2)
        f = np.clip(p * (1 - m) + green * m, 0, 255).astype(np.uint8)
    done.append(f)
for args in enc:
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", f"{W}x{H}", "-r", "24", "-i", "-", "-an", *args], stdin=subprocess.PIPE)
    for f in done: p.stdin.write(f.tobytes())
    p.stdin.close(); assert p.wait() == 0
cv2.imwrite("/tmp/film-end.png", done[-1])
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "/tmp/film-end.png", "-quality", "82", OUT + "home-intro-end.webp"], check=True)
