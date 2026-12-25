"""Copy the clinic backups (made by backup.bat) to a USB drive. Run by usb-backup.bat and backup.bat.

    python scripts/copy_backups_to_usb.py                # copy to every USB set up for this
    python scripts/copy_backups_to_usb.py --setup F:     # set up the USB in F: once
    python scripts/copy_backups_to_usb.py --quiet        # from backup.bat: no USB is not an error

A USB is "set up" when it has the file clinic-usb-backup.txt in its top folder, so it is found
again whatever letter Windows gives it next time. Backups go to <USB>:\\clinic-backups\\.

Only backup folders the USB does not have yet are copied, through a temporary name that is
renamed only after the copy matches the original byte for byte. Nothing on the USB is ever
deleted or overwritten.
"""
import argparse
import ctypes
import hashlib
import os
import pathlib
import shutil
import string
import sys

BACKEND = pathlib.Path(__file__).resolve().parents[1]
ROOT = BACKEND.parent
sys.path.insert(0, str(BACKEND / "scripts"))
from backup_db import NAME  # noqa: E402  the backup folder names backup.bat makes
from setup_local import fail  # noqa: E402

MARKER = "clinic-usb-backup.txt"
FOLDER = "clinic-backups"
PARTIAL = ".partial"
REMOVABLE = 2  # GetDriveTypeW: DRIVE_REMOVABLE

MARKER_TEXT = """Is USB par clinic ke database ke backups hain (mareezon ka data).
This USB holds backups of the clinic database (patient data).

Yeh file na hatayein: isi se backup ka script is USB ko pehchanta hai.
Do not delete this file: the backup script finds this USB by it.

Keep this USB locked away. Anyone who has it can read the backups.
"""


def drive_type(root: str) -> int:
    if os.name != "nt":
        return 0
    return ctypes.windll.kernel32.GetDriveTypeW(ctypes.c_wchar_p(root))


def all_drives() -> list[str]:
    return [f"{d}:\\" for d in string.ascii_uppercase if os.path.exists(f"{d}:\\")]


def marked_drives() -> list[pathlib.Path]:
    return [pathlib.Path(d) for d in all_drives() if os.path.isfile(os.path.join(d, MARKER))]


def removable_drives() -> list[str]:
    return [d for d in all_drives() if drive_type(d) == REMOVABLE]


def source_backups(source: pathlib.Path) -> list[pathlib.Path]:
    if not source.is_dir():
        return []
    return sorted(p for p in source.iterdir() if p.is_dir() and NAME.match(p.name) and (p / "clinic.dump").is_file())


def sha256(path: pathlib.Path) -> str:
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for block in iter(lambda: f.read(1 << 20), b""):
            h.update(block)
    return h.hexdigest()


def same_tree(a: pathlib.Path, b: pathlib.Path) -> bool:
    files_a = sorted(p.relative_to(a) for p in a.rglob("*") if p.is_file())
    files_b = sorted(p.relative_to(b) for p in b.rglob("*") if p.is_file())
    return files_a == files_b and all(sha256(a / f) == sha256(b / f) for f in files_a)


def folder_size(path: pathlib.Path) -> int:
    return sum(p.stat().st_size for p in path.rglob("*") if p.is_file())


def copy_to(target: pathlib.Path, backups: list[pathlib.Path]) -> tuple[int, int]:
    """Copy the missing backups into target. Returns (copied, already there)."""
    target.mkdir(parents=True, exist_ok=True)
    copied = present = 0
    for src in backups:
        dst = target / src.name
        if dst.exists():
            present += 1
            continue
        need = folder_size(src)
        if shutil.disk_usage(target).free < need * 1.1:
            fail(f"USB par jagah kam hai ({src.name} ke liye {need / 1_048_576:.1f} MB chahiye). "
                 "USB ke purane backups khud kisi aur jagah rakh kar hatayein, ya bari USB lagayein.")
        tmp = target / (src.name + PARTIAL)
        if tmp.exists():  # left by a USB pulled out half way; it was never renamed, so it is not a backup
            shutil.rmtree(tmp)
        shutil.copytree(src, tmp)
        if not same_tree(src, tmp):
            shutil.rmtree(tmp, ignore_errors=True)
            fail(f"{src.name} ki copy original se nahi mili. USB theek se laga hai? Dobara chalayein.")
        tmp.rename(dst)
        copied += 1
        print(f"    Copy hua: {src.name}")
    return copied, present


def setup(letter: str, allow_fixed: bool) -> pathlib.Path:
    root = letter.strip().rstrip(":\\/").upper()
    if len(root) != 1 or root not in string.ascii_uppercase:
        fail("Drive ka letter is tarah likhein: F:")
    drive = f"{root}:\\"
    if not os.path.exists(drive):
        fail(f"{root}: drive nahi mili. USB lagayein aur File Explorer mein us ka letter dekhein.")
    system = os.environ.get("SystemDrive", "C:").rstrip("\\").upper()
    if f"{root}:" == system or ROOT.drive.upper() == f"{root}:":
        fail(f"{root}: is computer ki apni drive hai jis par project ya Windows hai. USB ka letter dein.")
    if drive_type(drive) != REMOVABLE and not allow_fixed:
        fail(f"{root}: USB jaisi (removable) drive nahi lagti. Bahar wali hard disk ho to --allow-fixed ke saath chalayein.")
    marker = pathlib.Path(drive) / MARKER
    if not marker.exists():
        marker.write_text(MARKER_TEXT, encoding="utf-8")
    print(f"OK  {root}: ab clinic backups ki USB hai")
    return pathlib.Path(drive)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--source", default=os.environ.get("BACKUP_DIR") or str(ROOT.parent / "clinic-backups"))
    parser.add_argument("--setup", metavar="DRIVE", help="set up this drive (e.g. F:) as the backup USB, then copy")
    parser.add_argument("--allow-fixed", action="store_true", help="with --setup: allow an external hard disk")
    parser.add_argument("--target", help=argparse.SUPPRESS)  # a plain folder instead of a USB (tests)
    parser.add_argument("--quiet", action="store_true", help="no USB found is not an error (for backup.bat)")
    args = parser.parse_args()

    source = pathlib.Path(args.source)
    backups = source_backups(source)
    if not backups:
        fail(f"{source} mein koi backup nahi mila. Pehle backup.bat chalayein.")

    if args.target:
        targets = [pathlib.Path(args.target)]
    elif args.setup:
        targets = [setup(args.setup, args.allow_fixed) / FOLDER]
    else:
        targets = [d / FOLDER for d in marked_drives()]
        if not targets:
            if args.quiet:
                print("    Backup USB nahi lagi, is dafa USB par copy nahi hua.")
                return
            found = ", ".join(d.rstrip("\\") for d in removable_drives()) or "koi nahi"
            fail(f"Backup ki USB nahi mili. Lagi hui USB drives: {found}. "
                 "Pehli dafa: usb-backup.bat chala kar USB ka letter dein (jaise F:).")

    for target in targets:
        copied, present = copy_to(target, backups)
        print(f"OK  {target}: {copied} naye backup copy hue, {present} pehle se the")
    if not args.target:
        print("    USB nikalne se pehle Windows mein 'Safely Remove / Eject' karein.")


if __name__ == "__main__":
    main()
