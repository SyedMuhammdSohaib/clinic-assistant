"""Back up the clinic database and the prescription photos. Run by backup.bat. Safe to run often.

    python scripts/backup_db.py ../run-backend.bat [--dest E:\\clinic-backups] [--keep 30]

Each run makes one folder, for example E:\\clinic-backups\\clinic-2026-12-25_1430, with:
  clinic.dump   the whole database (pg_dump custom format; restore with pg_restore)
  uploads\\      a copy of the prescription photos (backend/uploads)
Only the newest --keep backup folders made by this script are kept. Nothing else in --dest is touched.

The database password is read from run-backend.bat and handed to pg_dump through the
environment, so it never appears on the command line or in the backup folder's name.
"""
import argparse
import datetime
import os
import pathlib
import re
import shutil
import subprocess
import sys

from psycopg.conninfo import conninfo_to_dict

BACKEND = pathlib.Path(__file__).resolve().parents[1]
ROOT = BACKEND.parent
sys.path.insert(0, str(BACKEND / "scripts"))
from setup_local import fail, read_bat  # noqa: E402

NAME = re.compile(r"^clinic-\d{4}-\d{2}-\d{2}_\d{4}(-\d+)?$")


def find_tool(name: str) -> str:
    """pg_dump / pg_restore: PGBIN first, then PATH, then the usual install folders."""
    exe = name + (".exe" if os.name == "nt" else "")
    candidates = []
    if os.environ.get("PGBIN"):
        candidates.append(pathlib.Path(os.environ["PGBIN"]) / exe)
    on_path = shutil.which(name)
    if on_path:
        candidates.append(pathlib.Path(on_path))
    for base in (pathlib.Path("C:/Program Files/PostgreSQL"), pathlib.Path("E:/PostgreSQL")):
        if base.is_dir():
            candidates += sorted(base.glob(f"*/bin/{exe}"), reverse=True)  # newest version first
    for c in candidates:
        if c.is_file():
            return str(c)
    fail(f"{name} nahi mila. PGBIN mein PostgreSQL ka bin folder likhein, jaise: setx PGBIN \"E:\\PostgreSQL\\17\\bin\"")


def pg_env(url: str) -> tuple[dict, list[str]]:
    """Connection settings as PG* variables, so the password stays off the command line."""
    try:
        info = conninfo_to_dict(url)
    except Exception:
        fail("run-backend.bat mein DATABASE_URL theek nahi likha.")
    env = dict(os.environ)
    for key, var in (("host", "PGHOST"), ("port", "PGPORT"), ("user", "PGUSER"), ("password", "PGPASSWORD")):
        if info.get(key):
            env[var] = str(info[key])
    return env, [info.get("dbname") or "clinic"]


def new_folder(dest: pathlib.Path) -> pathlib.Path:
    stamp = datetime.datetime.now().strftime("%Y-%m-%d_%H%M")
    folder, n = dest / f"clinic-{stamp}", 1
    while folder.exists():  # two backups in the same minute
        n += 1
        folder = dest / f"clinic-{stamp}-{n}"
    folder.mkdir(parents=True)
    return folder


def prune(dest: pathlib.Path, keep: int) -> list[str]:
    """Remove the oldest of this script's backup folders beyond `keep`. Never anything else."""
    ours = sorted(p for p in dest.iterdir() if p.is_dir() and NAME.match(p.name) and (p / "clinic.dump").is_file())
    gone = []
    for old in ours[:-keep] if keep > 0 else []:
        shutil.rmtree(old)
        gone.append(old.name)
    return gone


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("bat_file")
    parser.add_argument("--dest", default=os.environ.get("BACKUP_DIR") or str(ROOT.parent / "clinic-backups"))
    parser.add_argument("--keep", type=int, default=int(os.environ.get("BACKUP_KEEP") or 30))
    args = parser.parse_args()
    if args.keep < 1:
        fail("--keep kam az kam 1 ho.")

    settings = read_bat(pathlib.Path(args.bat_file))
    url = settings.get("DATABASE_URL", "")
    if not url:
        fail("run-backend.bat mein DATABASE_URL khaali hai.")
    dest = pathlib.Path(args.dest)
    if dest.resolve().is_relative_to(ROOT.resolve()):
        fail("Backup ko project folder ke andar na rakhein (yeh GitHub par ja sakta hai). --dest bahar ka folder dein.")

    env, dbname = pg_env(url)
    folder = new_folder(dest)
    dump = folder / "clinic.dump"
    print(f"Backup ban raha hai: {folder}")
    done = subprocess.run([find_tool("pg_dump"), "--format=custom", "--no-owner", "--file", str(dump), *dbname], env=env)
    if done.returncode != 0 or not dump.is_file() or dump.stat().st_size == 0:
        shutil.rmtree(folder, ignore_errors=True)
        fail("Database ka backup nahi ban saka. Kya PostgreSQL chal raha hai? (start.bat)")

    # Read the file back: a dump pg_restore cannot list is not a backup.
    check = subprocess.run([find_tool("pg_restore"), "--list", str(dump)], env=env, capture_output=True, text=True)
    tables = sum(1 for line in check.stdout.splitlines() if " TABLE DATA " in line)
    if check.returncode != 0 or tables == 0:
        shutil.rmtree(folder, ignore_errors=True)
        fail("Backup file parhi nahi ja saki, is liye hata di. Dobara chalayein.")

    uploads = pathlib.Path(settings.get("UPLOAD_DIR") or BACKEND / "uploads")
    photos = 0
    if uploads.is_dir():
        shutil.copytree(uploads, folder / "uploads")
        photos = sum(1 for p in (folder / "uploads").rglob("*") if p.is_file())

    size_mb = dump.stat().st_size / 1_048_576
    print(f"OK  Database: {tables} tables, {size_mb:.2f} MB")
    print(f"OK  Parchiyon ki tasveerein: {photos}")
    for name in prune(dest, args.keep):
        print(f"    Purana backup hataya: {name}")
    print(f"OK  Backup mukammal: {folder}")


if __name__ == "__main__":
    main()
