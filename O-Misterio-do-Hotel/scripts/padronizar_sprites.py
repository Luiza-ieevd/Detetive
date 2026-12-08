from pathlib import Path
from PIL import Image
import shutil

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "assets" / "personagens"
BACKUP = ROOT / "assets" / "personagens_backup"
HEIGHT = 1000
CANVAS = 1100

def main():
    files = sorted(p for p in SOURCE.rglob("*") if p.suffix.lower() == ".png")
    if not files:
        raise SystemExit("Nenhum PNG encontrado em assets/personagens.")

    for path in files:
        relative = path.relative_to(SOURCE)
        backup = BACKUP / relative
        backup.parent.mkdir(parents=True, exist_ok=True)
        if not backup.exists():
            shutil.copy2(path, backup)

        with Image.open(path) as source:
            image = source.convert("RGBA")
        bounds = image.getchannel("A").getbbox()
        if not bounds:
            print(f"PULADO (transparente): {relative}")
            continue

        character = image.crop(bounds)
        scale = HEIGHT / character.height
        width = max(1, round(character.width * scale))
        character = character.resize((width, HEIGHT), Image.Resampling.LANCZOS)

        canvas = Image.new("RGBA", (CANVAS, CANVAS), (0, 0, 0, 0))
        x = (CANVAS - width) // 2
        canvas.alpha_composite(character, (x, CANVAS - HEIGHT))
        canvas.save(path, format="PNG", optimize=True)
        print(f"OK {relative}: recorte {bounds}, resultado {CANVAS}x{CANVAS}")

    print("\nConcluído. Originais preservados em assets/personagens_backup/.")

if __name__ == "__main__":
    main()
